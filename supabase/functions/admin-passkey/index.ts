// @ts-nocheck: plain JavaScript in a .ts file, so it also runs under the tests
// Daftar admin console: open it with Face ID / fingerprint (a passkey), checked here on the server.
//  - "reg-options" / "reg-verify": add Face ID on this device. Only from an already-open console
//    (signed in with the password and the 6-digit code, or with Face ID).
//  - "auth-options" / "auth-verify": open the console with Face ID. When the passkey checks out, this makes a
//    one-time sign-in for that admin plus a one-time "grant"; the console turns the grant into an unlock
//    for its own session (admin_claim_unlock in v36-support-media.sql). Valid 8 hours, that session only.
// The passkeys never leave the device; only their public keys are kept (table admin_passkeys).
// SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
import { generateAuthenticationOptions, generateRegistrationOptions, verifyAuthenticationResponse, verifyRegistrationResponse } from "npm:@simplewebauthn/server@13.1.1";

const RP_ID = "daftarapp.co", RP_NAME = "Daftar admin";
const ORIGINS = ["https://daftarapp.co", "https://www.daftarapp.co"];

const b64u = {
  enc: (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  dec: (s) => { const p = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4); return Uint8Array.from(atob(p), (c) => c.charCodeAt(0)); },
};

// the database, through the server's own key (these tables are closed to everyone else)
export function makeDb(env) {
  const base = env("SUPABASE_URL"), svc = env("SUPABASE_SERVICE_ROLE_KEY"), anon = env("SUPABASE_ANON_KEY");
  const H = { apikey: svc, Authorization: `Bearer ${svc}`, "Content-Type": "application/json" };
  const rest = async (path, init = {}) => {
    const r = await fetch(`${base}/rest/v1/${path}`, { ...init, headers: { ...H, ...(init.headers || {}) } });
    if (!r.ok) throw new Error(`db ${r.status}`);
    const t = await r.text(); return t ? JSON.parse(t) : null;
  };
  const enc = encodeURIComponent;
  return {
    // who is calling (their own sign-in), and is their console open right now
    async caller(auth) {
      if (!/^Bearer .{20,}$/.test(auth || "")) return null;
      const u = await fetch(`${base}/auth/v1/user`, { headers: { apikey: anon, Authorization: auth } });
      if (!u.ok) return null; const user = await u.json();
      const w = await fetch(`${base}/rest/v1/rpc/admin_whoami`, { method: "POST", headers: { apikey: anon, Authorization: auth, "Content-Type": "application/json" }, body: "{}" });
      const who = w.ok ? await w.json() : null;
      return { id: user.id, email: user.email, open: !!(who && who.mfa) };
    },
    async isAdmin(uid) {
      const a = await rest(`platform_admins?user_id=eq.${enc(uid)}&select=user_id`);
      const m = await rest(`members?user_id=eq.${enc(uid)}&select=user_id&limit=1`);
      return a.length === 1 && m.length === 0;
    },
    async email(uid) { const r = await fetch(`${base}/auth/v1/admin/users/${enc(uid)}`, { headers: H }); return r.ok ? (await r.json()).email : null; },
    async saveChallenge(kind, uid, challenge) {
      const [row] = await rest("admin_pk_challenges", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ kind, user_id: uid, challenge }) });
      return row.id;
    },
    // a challenge works once, for 3 minutes
    async takeChallenge(id, kind, uid) {
      const q = `admin_pk_challenges?id=eq.${enc(id)}&kind=eq.${kind}` + (uid ? `&user_id=eq.${enc(uid)}` : "&user_id=is.null");
      const rows = await rest(q, { method: "DELETE", headers: { Prefer: "return=representation" } });
      const c = rows && rows[0];
      return c && Date.now() - new Date(c.created_at).getTime() < 3 * 60e3 ? c.challenge : null;
    },
    async recentAuthChallenges() {
      const since = new Date(Date.now() - 10 * 60e3).toISOString();
      await rest(`admin_pk_challenges?created_at=lt.${enc(new Date(Date.now() - 3600e3).toISOString())}`, { method: "DELETE" });
      return (await rest(`admin_pk_challenges?kind=eq.auth&created_at=gt.${enc(since)}&select=id&limit=60`)).length;
    },
    keysOf: (uid) => rest(`admin_passkeys?user_id=eq.${enc(uid)}&select=id,transports`),
    keyById: async (id) => (await rest(`admin_passkeys?id=eq.${enc(id)}&select=*`))[0] || null,
    addKey: (k) => rest("admin_passkeys", { method: "POST", body: JSON.stringify(k) }),
    usedKey: (id, counter) => rest(`admin_passkeys?id=eq.${enc(id)}`, { method: "PATCH", body: JSON.stringify({ counter, last_used_at: new Date().toISOString() }) }),
    async grant(uid) { const [g] = await rest("admin_pk_grants", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ user_id: uid }) }); return g.id; },
    // a one-time sign-in for this admin (nothing is emailed)
    async signInLink(email) {
      const r = await fetch(`${base}/auth/v1/admin/generate_link`, { method: "POST", headers: H, body: JSON.stringify({ type: "magiclink", email }) });
      if (!r.ok) throw new Error(`link ${r.status}`);
      const j = await r.json(); return j.hashed_token || (j.properties && j.properties.hashed_token) || null;
    },
    log: (uid, action, detail, req) => rest("admin_audit", { method: "POST", body: JSON.stringify({ user_id: uid, action, detail,
      ip: (req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || "").slice(0, 64) || null,
      ua: (req.headers.get("user-agent") || "").slice(0, 300) || null }) }).catch(() => {}),
  };
}

const cors = (req) => {
  const o = req.headers.get("origin") || "";
  return { "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", Vary: "Origin" };
};
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const deviceName = (ua) => /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Device";

export async function handle(req, db) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  let b; try { b = await req.json(); } catch (_) { return json(req, { error: "bad" }, 400); }
  const mode = b && b.mode;
  try {
    if (mode === "reg-options") {
      const me = await db.caller(req.headers.get("authorization"));
      if (!me || !me.open) return json(req, { error: "locked" }, 403);
      const keys = await db.keysOf(me.id);
      if (keys.length >= 5) return json(req, { error: "too many" }, 400);
      const opts = await generateRegistrationOptions({
        rpName: RP_NAME, rpID: RP_ID, userName: me.email || me.id, userDisplayName: "Daftar admin",
        userID: new TextEncoder().encode(me.id), attestationType: "none", timeout: 120000,
        excludeCredentials: keys.map((k) => ({ id: k.id, transports: k.transports })),
        authenticatorSelection: { residentKey: "required", userVerification: "required", authenticatorAttachment: "platform" },
      });
      const cid = await db.saveChallenge("reg", me.id, opts.challenge);
      return json(req, { cid, options: opts });
    }
    if (mode === "reg-verify") {
      const me = await db.caller(req.headers.get("authorization"));
      if (!me || !me.open) return json(req, { error: "locked" }, 403);
      const challenge = await db.takeChallenge(String(b.cid || ""), "reg", me.id);
      if (!challenge) return json(req, { error: "expired" }, 400);
      const v = await verifyRegistrationResponse({ response: b.response, expectedChallenge: challenge, expectedOrigin: ORIGINS, expectedRPID: RP_ID, requireUserVerification: true });
      if (!v.verified || !v.registrationInfo) return json(req, { error: "failed" }, 400);
      const c = v.registrationInfo.credential;
      await db.addKey({ id: c.id, user_id: me.id, public_key: b64u.enc(c.publicKey), counter: c.counter || 0,
        transports: (c.transports || []).slice(0, 6), device: deviceName(req.headers.get("user-agent") || "") });
      await db.log(me.id, "passkey_add", deviceName(req.headers.get("user-agent") || ""), req);
      return json(req, { ok: true });
    }
    if (mode === "auth-options") {
      if ((await db.recentAuthChallenges()) >= 50) return json(req, { error: "busy" }, 429);
      const opts = await generateAuthenticationOptions({ rpID: RP_ID, userVerification: "required", timeout: 120000, allowCredentials: [] });
      const cid = await db.saveChallenge("auth", null, opts.challenge);
      return json(req, { cid, options: opts });
    }
    if (mode === "auth-verify") {
      const r = b.response || {};
      const challenge = await db.takeChallenge(String(b.cid || ""), "auth", null);
      if (!challenge) return json(req, { error: "expired" }, 400);
      const key = typeof r.id === "string" ? await db.keyById(r.id) : null;
      if (!key) return json(req, { error: "unknown" }, 400);
      if (!(await db.isAdmin(key.user_id))) return json(req, { error: "unknown" }, 400);
      const v = await verifyAuthenticationResponse({ response: r, expectedChallenge: challenge, expectedOrigin: ORIGINS, expectedRPID: RP_ID, requireUserVerification: true,
        credential: { id: key.id, publicKey: b64u.dec(key.public_key), counter: Number(key.counter) || 0, transports: key.transports || [] } });
      if (!v.verified) { await db.log(key.user_id, "passkey_fail", null, req); return json(req, { error: "failed" }, 400); }
      await db.usedKey(key.id, v.authenticationInfo.newCounter || 0);
      const email = await db.email(key.user_id);
      const token_hash = email ? await db.signInLink(email) : null;
      if (!token_hash) return json(req, { error: "failed" }, 500);
      const grant = await db.grant(key.user_id);
      return json(req, { token_hash, grant });
    }
    return json(req, { error: "mode" }, 400);
  } catch (e) {
    return json(req, { error: "failed" }, /verif|challenge|origin|RP ID|signature|counter/i.test(String(e && e.message)) ? 400 : 500);
  }
}

const D = (globalThis as any).Deno;
if (D && D.serve) { const env = (k) => D.env.get(k) || ""; const db = makeDb(env); D.serve((req) => handle(req, db)); }
