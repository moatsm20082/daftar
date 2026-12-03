// Daftar push notifications (Supabase Edge Function "push") — v18 (WebCrypto sender, failure reasons, admin server test). v19: names on cheque reminders, Thursday week summary, spending alert.
//  - mode "ping"      : anyone (also pg_cron every 2 min) → sends what the database queued: support alerts to the admin,
//                       "the team replied" to the customer, and scheduled news. Each item is claimed once, so nothing repeats.
//  - mode "health"    : is the function set up (VAPID keys present)? no secrets in the answer
//  - mode "welcome"   : (v18) the database calls it the first time someone turns notifications on → a welcome on their phone
//  - evening digest   : (v18) when nothing was recorded today, a short friendly reminder instead of silence
//  - mode "digest"    : called by pg_cron with x-cron-secret → morning "due today" / evening "today's summary" per company
//  - mode "broadcast" : called from the admin console with the admin's session (must be a platform admin with 2-step sign-in)
//  - mode "test"      : called by a signed-in user → one test notification to their own devices
// Secrets (Edge Function env): VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT, CRON_SECRET.
// SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CRON_ENV = Deno.env.get("CRON_SECRET") || "";
let cronDb: string | null = null, cronCfg: string | null = null;
async function cronOk(given: string) {   // the secret from the Edge Function settings, or the one v15 generated inside the database
  if (CRON_ENV && safeEq(given, CRON_ENV)) return true;
  if (cronDb === null) { const { data } = await db.from("app_secrets").select("value").eq("name", "cron").maybeSingle(); cronDb = (data && data.value) || ""; }
  if (cronDb && safeEq(given, cronDb)) return true;
  if (cronCfg === null) { const { data } = await db.from("app_cfg").select("v").eq("k", "cron_secret").maybeSingle(); cronCfg = (data && (data as { v: string }).v) || ""; }
  return !!cronCfg && safeEq(given, cronCfg);
}
// ---------- Web Push, written on the platform's own WebCrypto (no npm push library) ----------
// RFC 8291 (message encryption, aes128gcm) + RFC 8292 (VAPID). Works the same in any Deno/edge runtime.
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s: string) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); };
const te = new TextEncoder();
const cat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
let V: { pub: string; key: CryptoKey; subject: string } | null = null;
async function vapidKey() {
  if (V) return V;
  const pub = Deno.env.get("VAPID_PUBLIC"), priv = Deno.env.get("VAPID_PRIVATE");
  if (!pub || !priv) return null;
  const P = unb64u(pub.trim());
  const key = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: priv.trim(), x: b64u(P.slice(1, 33)), y: b64u(P.slice(33, 65)), ext: true },
    { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  let subject = (Deno.env.get("VAPID_SUBJECT") || "").trim(); if (!/^(mailto:|https:)/.test(subject)) subject = "mailto:daftarapp.jo@gmail.com";
  return (V = { pub: pub.trim(), key, subject });
}
const jwtCache = new Map<string, { t: string; exp: number }>();
async function vapidAuth(endpoint: string) {
  const v = (await vapidKey())!; const aud = new URL(endpoint).origin; const now = Math.floor(Date.now() / 1000);
  const c = jwtCache.get(aud); if (c && c.exp - now > 3600) return `vapid t=${c.t}, k=${v.pub}`;
  const exp = now + 12 * 3600;
  const h = b64u(te.encode(JSON.stringify({ typ: "JWT", alg: "ES256" }))), p = b64u(te.encode(JSON.stringify({ aud, exp, sub: v.subject })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, v.key, te.encode(h + "." + p)));
  const t = `${h}.${p}.${b64u(sig)}`; jwtCache.set(aud, { t, exp }); return `vapid t=${t}, k=${v.pub}`;
}
async function hkdf(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, len: number) {
  const k = await crypto.subtle.importKey("raw", ikm as BufferSource, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: salt as BufferSource, info: info as BufferSource }, k, len * 8));
}
async function encrypt(p256dh: string, authSecret: string, payload: Uint8Array) {
  const ua = unb64u(p256dh), auth = unb64u(authSecret);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]) as CryptoKeyPair;
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(auth, shared, cat(te.encode("WebPush: info\0"), ua, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 12);
  const k = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, k, cat(payload, new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);   // record size 4096
  return cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
class PushError extends Error { constructor(public statusCode: number, public body: string) { super(`push ${statusCode} ${body}`); } }
async function pushOne(endpoint: string, p256dh: string, auth: string, payload: string, ttl: number) {
  const body = await encrypt(p256dh, auth, te.encode(payload));
  const r = await fetch(endpoint, { method: "POST", headers: { "Authorization": await vapidAuth(endpoint), "TTL": String(ttl), "Urgency": "normal",
    "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream" }, body });
  if (r.status >= 200 && r.status < 300) { await r.body?.cancel(); return; }
  throw new PushError(r.status, (await r.text().catch(() => "")).slice(0, 160));
}
async function vapid() { try { return !!(await vapidKey()); } catch (e) { console.error("vapid key", String(e)); return false; } }
const db = createClient(URL_, SERVICE, { auth: { persistSession: false } });

const ORIGIN = "https://daftarapp.co";
const cors = (req: Request) => {
  const o = req.headers.get("origin") || "";
  const ok = o === ORIGIN || o === "https://www.daftarapp.co";
  return { "Access-Control-Allow-Origin": ok ? o : ORIGIN, "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const safeEq = (a: string, b: string) => { if (!a || a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };

type Sub = { id: number; user_id: string; company_id: string | null; endpoint: string; p256dh: string; auth: string; lang: string; morning: boolean; evening: boolean; news: boolean; fails: number };
type Msg = { title: string; body: string; url?: string; tag?: string };

async function send(subs: Sub[], msg: (s: Sub) => Msg | null) {
  let sent = 0, failed = 0;
  const dead: number[] = [], ok: number[] = [], soft: Sub[] = []; const why = new Map<string, number>();
  const jobs = subs.map(async (s) => {
    const m = msg(s); if (!m) return;
    try {
      await pushOne(s.endpoint, s.p256dh, s.auth,
        JSON.stringify({ title: m.title.slice(0, 120), body: m.body.slice(0, 900), url: m.url || "/app/", tag: m.tag || "daftar", lang: s.lang }), 60 * 60 * 12);
      sent++; ok.push(s.id);
    } catch (e) {
      failed++; const code = (e as { statusCode?: number }).statusCode || 0;
      const host = (() => { try { return new URL(s.endpoint).host; } catch { return "?"; } })();
      const reason = `${host} ${code || ""} ${code ? (e as PushError).body : String(e)}`.trim().slice(0, 200); why.set(reason, (why.get(reason) || 0) + 1);
      console.error("push failed", reason);
      if (code === 404 || code === 410) dead.push(s.id); else soft.push(s);
    }
  });
  for (let i = 0; i < jobs.length; i += 50) await Promise.all(jobs.slice(i, i + 50));
  if (dead.length) await db.from("push_subs").delete().in("id", dead);
  if (ok.length) await db.from("push_subs").update({ last_ok: new Date().toISOString(), fails: 0 }).in("id", ok);
  for (const s of soft) { if (s.fails + 1 >= 5) await db.from("push_subs").delete().eq("id", s.id); else await db.from("push_subs").update({ fails: s.fails + 1 }).eq("id", s.id); }
  return { sent, failed, removed: dead.length, errors: [...why].map(([r, n]) => n > 1 ? `${r} (×${n})` : r).slice(0, 5) };
}

// ---------- the daily digest ----------
// nothing recorded today: a short, friendly reminder (a different one each day)
const NUDGE: [string, string, string, string][] = [
  ["سجّلت مصاريف اليوم؟", "احكي لدفتر شو صرفت اليوم، وهو بيسجّل عنك.", "Logged today's expenses?", "Tell Daftar what you spent today and it records it for you."],
  ["دقيقة وحدة لحساباتك", "اكبس المايك واحكي: «اشتريت بنزين بعشرين»، وخلصت.", "One minute for your books", "Tap the mic and say what you spent. Done."],
  ["مين داوم اليوم؟", "سجّل دوام الشباب قبل ما تنسى، بكبسة وحدة.", "Who worked today?", "Mark today's attendance before you forget. One tap."],
  ["قبضت إشي اليوم؟", "سجّله هلأ عشان تعرف ربحك الحقيقي آخر الشهر.", "Got paid today?", "Record it now so your month-end profit is real."],
  ["صوّر الفاتورة وخلص", "صوّر أي فاتورة أو وصل، ودفتر بيقرأه وبيسجّله.", "Snap the receipt", "Take a photo of any receipt and Daftar reads it for you."],
  ["حساباتك مرتّبة؟", "خمس دقايق هلأ بتوفّر عليك ساعات آخر الشهر.", "Books in order?", "Five minutes now saves hours at month end."],
  ["شو ضل عندك بالمخزن؟", "احكي لدفتر «ضل عندي ستين بلاطة» وهو بيحدّث المخزون.", "What's left in stock?", "Say \"60 tiles left\" and Daftar updates your stock."],
];
function nudge(en: boolean, today: string): Msg {
  const d = Number(today.slice(8, 10)) + Number(today.slice(5, 7)) * 31, n = NUDGE[d % NUDGE.length];
  return { title: en ? n[2] : n[0], body: en ? n[3] : n[1], url: "/app/?voice=1", tag: "digest-evening" };
}
const ammanToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Amman", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const addDays = (d: string, n: number) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const num = (v: unknown) => { const n = Number(v); return isFinite(n) ? n : 0; };
const r2 = (n: number) => Math.round(n * 100) / 100;
const CUR: Record<string, [string, string]> = { JOD: ["دينار", "JOD"], SAR: ["ريال", "SAR"], AED: ["درهم", "AED"], EGP: ["جنيه", "EGP"], USD: ["دولار", "USD"], KWD: ["دينار", "KWD"], QAR: ["ريال", "QAR"], BHD: ["دينار", "BHD"], OMR: ["ريال", "OMR"], IQD: ["دينار", "IQD"], LBP: ["ليرة", "LBP"], SYP: ["ليرة", "SYP"], ILS: ["شيكل", "ILS"], MAD: ["درهم", "MAD"], TND: ["دينار", "TND"], DZD: ["دينار", "DZD"], LYD: ["دينار", "LYD"], SDG: ["جنيه", "SDG"], YER: ["ريال", "YER"], TRY: ["ليرة", "TRY"], EUR: ["يورو", "EUR"], GBP: ["جنيه", "GBP"] };
const fmt = (n: number) => r2(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const isBank = (m: unknown) => m === "transfer" || m === "card";

type Rec = { col: string; id: string; data: Record<string, unknown> };
async function companyRecords(cid: string, cols: string[]) {
  const out: Rec[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from("records").select("col,id,data").eq("company_id", cid).in("col", cols).range(from, from + 999);
    if (error) throw error; out.push(...(data as Rec[])); if (!data || data.length < 1000) break;
  }
  return out;
}

function invTotal(x: Record<string, unknown>) {
  const inc = !!x.incTax; let net = 0, tax = 0;
  for (const l of (x.lines as Record<string, unknown>[]) || []) {
    const g = num(l.qty) * num(l.price) - num(l.disc), rt = num(l.tax) / 100; const n = inc ? g / (1 + rt) : g; net += n; tax += n * rt;
  }
  const d = Math.min(Math.max(0, num(x.discount)), net), k = net ? (net - d) / net : 1;
  return r2(net * k + tax * k);
}

// a kind of spending running well above its usual level this month (same idea as the app's home card)
function spike(exp: Record<string, unknown>[], today: string) {
  const ym = today.slice(0, 7), day = Number(today.slice(8, 10));
  if (day < 7) return null;
  const mStart = (k: number) => { const d = new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 - k, 1)); return d.toISOString().slice(0, 7); };
  const prev = [mStart(1), mStart(2), mStart(3)];
  const now: Record<string, number> = {}, base: Record<string, number> = {}, cnt: Record<string, number> = {};
  let monthAll = 0;
  for (const x of exp) {
    const d = String(x.date || ""), c = String(x.category || ""), a = num(x.amount); if (!c) continue;
    if (d.slice(0, 7) === ym && d <= today) { now[c] = (now[c] || 0) + a; cnt[c] = (cnt[c] || 0) + 1; }
    else if (prev.includes(d.slice(0, 7))) { base[c] = (base[c] || 0) + a / 3; monthAll += a / 3; }
  }
  const dim = new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 0)).getUTCDate(), part = day / dim;
  let best: { cat: string; pct: number } | null = null;
  for (const c of Object.keys(now)) {
    const usual = (base[c] || 0) * part; if (usual <= 0 || (cnt[c] || 0) < 2) continue;
    const pct = Math.round((now[c] / usual - 1) * 100);
    if (pct >= 40 && now[c] - usual >= monthAll * part * 0.05 && (!best || pct > best.pct)) best = { cat: c, pct: Math.min(pct, 500) };
  }
  return best;
}

function digest(slot: "morning" | "evening", co: { name: string; settings: Record<string, unknown> }, R: Rec[], lang: string, today: string): Msg | null {
  const en = lang === "en", c = CUR[String(co.settings?.currency || "JOD")] || CUR.JOD, cur = en ? c[1] : c[0];
  const m = (n: number) => `${fmt(n)} ${cur}`;
  const by = (col: string) => R.filter((r) => r.col === col).map((r) => ({ id: r.id, ...r.data }) as Record<string, unknown> & { id: string });
  const staff = by("staff").filter((s) => s.active !== false), att = by("attendance"), inc = by("income"), exp = by("expenses");
  const vou = by("vouchers").filter((v) => !v.void), pay = by("payments"), chq = by("cheques"), inv = by("invoices").filter((x) => !x.void && x.type !== "quote");
  const pn = (id: unknown) => String((by("parties").find((p) => p.id === id) || {}).name || "").slice(0, 24);
  const who = (qs: Record<string, unknown>[]) => { const n = qs.slice(0, 3).map((q) => `${pn(q.partyId) || (en ? "cheque" : "شيك")} ${fmt(num(q.amount))}`); return n.length ? ` (${n.join(en ? ", " : "، ")}${qs.length > 3 ? "…" : ""})` : ""; };
  const lines: string[] = [];
  if (slot === "evening") {
    // attendance
    if (staff.length) {
      const todays = att.filter((a) => a.date === today), came = todays.filter((a) => a.status === "present");
      const absent = staff.filter((s) => todays.some((a) => a.staffId === s.id && a.status === "absent")).map((s) => String(s.name || ""));
      if (todays.length) lines.push(en ? `Attendance: ${came.length} of ${staff.length}${absent.length ? ` · absent: ${absent.slice(0, 4).join(", ")}` : ""}` : `الدوام: ${came.length} من ${staff.length}${absent.length ? ` · غاب: ${absent.slice(0, 4).join("، ")}` : ""}`);
      else lines.push(en ? "Attendance wasn't recorded today" : "ما انسجّل دوام اليوم");
    }
    // money in / out today
    const inToday = inc.filter((x) => x.date === today).reduce((s, x) => s + num(x.amount), 0) + vou.filter((v) => v.date === today && v.type === "receipt").reduce((s, v) => s + num(v.amount), 0);
    const outToday = exp.filter((x) => x.date === today).reduce((s, x) => s + num(x.amount), 0) + vou.filter((v) => v.date === today && v.type === "payment").reduce((s, v) => s + num(v.amount), 0) + pay.filter((p) => p.date === today).reduce((s, p) => s + num(p.amount), 0);
    if (inToday || outToday) lines.push(en ? `In: ${m(inToday)} · Out: ${m(outToday)}` : `دخل: ${m(inToday)} · طلع: ${m(outToday)}`);
    // bank
    const bankOut = exp.filter((x) => x.date === today && isBank(x.payBy)).reduce((s, x) => s + num(x.amount), 0)
      + vou.filter((v) => v.date === today && v.type === "payment" && isBank(v.method)).reduce((s, v) => s + num(v.amount), 0)
      + pay.filter((p) => p.date === today && isBank(p.payBy)).reduce((s, p) => s + num(p.amount), 0)
      + chq.filter((q) => q.dir === "out" && q.status === "cleared" && q.statusAt === today).reduce((s, q) => s + num(q.amount), 0);
    const bankIn = inc.filter((x) => x.date === today && isBank(x.payBy)).reduce((s, x) => s + num(x.amount), 0)
      + vou.filter((v) => v.date === today && v.type === "receipt" && isBank(v.method)).reduce((s, v) => s + num(v.amount), 0)
      + chq.filter((q) => q.dir === "in" && q.status === "cleared" && q.statusAt === today).reduce((s, q) => s + num(q.amount), 0);
    if (bankOut || bankIn) lines.push(en ? `Bank: out ${m(bankOut)} · in ${m(bankIn)}` : `البنك: طلع ${m(bankOut)} · دخل ${m(bankIn)}`);
    // tomorrow's cheques
    const tm = addDays(today, 1), open = chq.filter((q) => q.dueDate === tm && ["pending", "deposited", "handed"].includes(String(q.status)));
    const tIn = open.filter((q) => q.dir === "in").reduce((s, q) => s + num(q.amount), 0), tOut = open.filter((q) => q.dir === "out").reduce((s, q) => s + num(q.amount), 0);
    if (tIn || tOut) lines.push((en ? "Cheques tomorrow: " : "شيكات بكرة: ") + [tIn ? (en ? `in ${m(tIn)}` : `إلك ${m(tIn)}`) : "", tOut ? (en ? `out ${m(tOut)}` : `عليك ${m(tOut)}`) : ""].filter(Boolean).join(" · ") + who(open));
    // Thursday: the week in one look, and Daftar reads it out when they tap
    if (new Date(today + "T12:00:00Z").getUTCDay() === 4) {
      const from = addDays(today, -6), wk = (d: unknown) => String(d || "") >= from && String(d || "") <= today;
      const wIn = inc.filter((x) => wk(x.date)).reduce((s, x) => s + num(x.amount), 0) + vou.filter((v) => wk(v.date) && v.type === "receipt").reduce((s, v) => s + num(v.amount), 0);
      const wOut = exp.filter((x) => wk(x.date)).reduce((s, x) => s + num(x.amount), 0) + vou.filter((v) => wk(v.date) && v.type === "payment").reduce((s, v) => s + num(v.amount), 0) + pay.filter((p) => wk(p.date)).reduce((s, p) => s + num(p.amount), 0);
      const sp = spike(exp, today);
      if (wIn || wOut) {
        const wl = [en ? `This week: in ${m(wIn)} · out ${m(wOut)}` : `هالأسبوع: دخل ${m(wIn)} · طلع ${m(wOut)}`];
        if (sp) wl.push(en ? `Heads up: ${sp.cat} is ${sp.pct}% above usual this month` : `انتبه: ${sp.cat} هالشهر أعلى من العادي بـ ${sp.pct}%`);
        return { title: en ? `Your week · ${co.name}` : `أسبوعك · ${co.name}`, body: [...wl, ...lines].slice(0, 5).join("\n") + (en ? "\nTap to hear it" : "\nاكبس وأنا بحكيلك ياه"), url: "/app/?week=1", tag: "digest-week" };
      }
    }
    if (!lines.length) return nudge(en, today);
    return { title: en ? `Today at ${co.name}` : `ملخص اليوم · ${co.name}`, body: lines.join("\n"), url: "/app/", tag: "digest-evening" };
  }
  // morning: what is due today
  const open = chq.filter((q) => ["pending", "deposited", "handed"].includes(String(q.status)) && String(q.dueDate || "") <= today);
  const cIn = open.filter((q) => q.dir === "in"), cOut = open.filter((q) => q.dir === "out");
  if (cIn.length) lines.push(en ? `Cheques to collect: ${cIn.length} · ${m(cIn.reduce((s, q) => s + num(q.amount), 0))}${who(cIn)}` : `شيكات إلك مستحقة: ${cIn.length} بقيمة ${m(cIn.reduce((s, q) => s + num(q.amount), 0))}${who(cIn)}`);
  if (cOut.length) lines.push(en ? `Cheques you owe today: ${cOut.length} · ${m(cOut.reduce((s, q) => s + num(q.amount), 0))}${who(cOut)}` : `شيكات عليك مستحقة: ${cOut.length} بقيمة ${m(cOut.reduce((s, q) => s + num(q.amount), 0))}${who(cOut)} — تأكد إنه رصيد البنك بيكفي`);
  const paid: Record<string, number> = {}; vou.forEach((v) => { if (v.invoiceId) paid[String(v.invoiceId)] = (paid[String(v.invoiceId)] || 0) + num(v.amount); });
  const dueSales = inv.filter((x) => x.type === "sale" && x.dueDate === today && invTotal(x) - (paid[x.id] || 0) > 0.005);
  const dueBills = inv.filter((x) => x.type === "purchase" && x.dueDate === today && invTotal(x) - (paid[x.id] || 0) > 0.005);
  if (dueSales.length) lines.push(en ? `Invoices due today: ${dueSales.length} · ${m(dueSales.reduce((s, x) => s + invTotal(x) - (paid[x.id] || 0), 0))}` : `فواتير بتستحق اليوم: ${dueSales.length} بقيمة ${m(dueSales.reduce((s, x) => s + invTotal(x) - (paid[x.id] || 0), 0))}`);
  if (dueBills.length) lines.push(en ? `Supplier bills due today: ${dueBills.length}` : `فواتير موردين بتستحق اليوم: ${dueBills.length}`);
  if (today.endsWith("-15") && staff.some((s) => s.ss)) lines.push(en ? "Social security contributions are due today" : "اليوم آخر موعد لاشتراكات الضمان");
  if (!lines.length) return null;
  return { title: en ? `Due today · ${co.name}` : `اليوم عليك · ${co.name}`, body: lines.join("\n"), url: "/app/", tag: "digest-morning" };
}

async function runDigest(slot: "morning" | "evening") {
  const today = ammanToday();
  const { data: subs } = await db.from("push_subs").select("*").not("company_id", "is", null).eq("admin", false).eq(slot, true);
  const all = (subs || []) as Sub[]; if (!all.length) return { companies: 0, sent: 0 };
  // only people who may see the money: owner, member, manager, accountant
  const { data: mem } = await db.from("members").select("user_id,company_id,role,perms,units").in("user_id", [...new Set(all.map((s) => s.user_id))]);
  type M = { user_id: string; company_id: string; role: string; perms?: Record<string, number> | null; units?: string[] | null };
  const memOf = new Map((mem || []).map((x: M) => [x.user_id + "|" + x.company_id, x]));
  // v32: a custom role gets the company totals only with «reports» and no project limit
  const mayDigest = (m?: M) => !!m && (["owner", "member", "manager", "accountant"].includes(m.role) ||
    (m.role === "custom" && Number((m.perms || {}).reports || 0) >= 1 && !(m.units && m.units.length)));
  const allowed = all.filter((s) => mayDigest(memOf.get(s.user_id + "|" + s.company_id)));
  const byCo = new Map<string, Sub[]>(); allowed.forEach((s) => { const k = s.company_id!; byCo.set(k, [...(byCo.get(k) || []), s]); });
  let sent = 0, failed = 0;
  for (const [cid, list] of byCo) {
    try {
      const { data: co } = await db.from("companies").select("name,settings").eq("id", cid).single();
      if (!co) continue;
      const R = await companyRecords(cid, ["staff", "attendance", "income", "expenses", "vouchers", "payments", "cheques", "invoices", "parties"]);
      const res = await send(list, (s) => digest(slot, co as { name: string; settings: Record<string, unknown> }, R, s.lang, today));
      sent += res.sent; failed += res.failed;
    } catch (e) { console.error("digest", cid, String(e)); }
  }
  return { companies: byCo.size, sent, failed };
}

// ---------- support alerts, replies and scheduled news ----------
const clip = (x: string, n: number) => { const t = String(x || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
let lastPing = 0;
async function runPing() {
  if (Date.now() - lastPing < 1500) return { skipped: true };   // a burst of pings from one instance does the work once
  lastPing = Date.now();
  const { data, error } = await db.rpc("_push_claim");
  if (error) { console.error("claim", error.message); return { error: "claim" }; }
  const job = data as { admin: { id: string; who: string; text: string; first: boolean; kind?: string }[]; user: { id: string; user_id: string; text: string }[]; broadcast: { id: number; title: string; body: string; url: string; target: string }[] };
  const out = { admin: 0, user: 0, broadcast: 0 };
  // 1) new message to support → the admin's phone(s)
  if (job.admin.length) {
    const { data: subs } = await db.from("push_subs").select("*").eq("admin", true);
    if (subs && subs.length) {
      const one = job.admin.length === 1 ? job.admin[0] : null;
      const signups = job.admin.filter((x) => x.kind === "signup"), tickets = job.admin.filter((x) => x.kind !== "signup");
      const msg: Msg = one && one.kind === "signup"
        ? { title: "شركة جديدة سجّلت ✨ · " + clip(one.who, 40), body: "وصلتهم رسالة ترحيب تلقائية. إذا بدك، ابعتلهم كلمة منك.", url: "/hq-g4ur9cslff/#t=" + one.id, tag: "signup-" + one.id }
        : one
        ? { title: (one.first ? "رسالة دعم جديدة · " : "رد من زبون · ") + clip(one.who, 40), body: clip(one.text, 180) || "…", url: "/hq-g4ur9cslff/#t=" + one.id, tag: "ticket-" + one.id }
        : { title: [tickets.length ? `${tickets.length} رسائل دعم` : "", signups.length ? `${signups.length} شركات جديدة` : ""].filter(Boolean).join(" · "),
            body: job.admin.slice(0, 3).map((x) => clip(x.who, 25) + ": " + (x.kind === "signup" ? "سجّلت جديد ✨" : clip(x.text, 50))).join("\n"), url: "/hq-g4ur9cslff/", tag: "tickets" };
      out.admin = (await send(subs as Sub[], () => msg)).sent;
    }
  }
  // 2) the team replied → that customer's phone(s)
  for (const u of job.user) {
    const { data: subs } = await db.from("push_subs").select("*").eq("user_id", u.user_id).eq("admin", false);
    if (!subs || !subs.length) continue;
    out.user += (await send(subs as Sub[], (s) => s.lang === "en"
      ? { title: "Daftar team replied", body: clip(u.text, 180), url: "/app/?support=1", tag: "reply-" + u.id }
      : { title: "رد فريق دفتر على رسالتك", body: clip(u.text, 180), url: "/app/?support=1", tag: "reply-" + u.id })).sent;
  }
  // 3) scheduled news from the admin console
  for (const x of job.broadcast) {
    let { data: subs } = await db.from("push_subs").select("*").eq("news", true).eq("admin", false);
    subs = subs || [];
    if (x.target === "owners") {
      const { data: own } = await db.from("members").select("user_id").eq("role", "owner");
      const ids = new Set((own || []).map((m: { user_id: string }) => m.user_id)); subs = subs.filter((s: Sub) => ids.has(s.user_id));
    }
    const res = await send(subs as Sub[], () => ({ title: x.title, body: x.body, url: x.url || "/app/", tag: "news-" + x.id }));
    await db.from("push_log").insert({ by_user: null, title: x.title, body: x.body, url: x.url, target: x.target + " · مجدول", sent: res.sent, failed: res.failed });
    out.broadcast += res.sent;
  }
  return out;
}

async function caller(req: Request) {
  const h = req.headers.get("authorization") || ""; if (!h.startsWith("Bearer ")) return null;
  const c = createClient(URL_, ANON, { global: { headers: { Authorization: h } }, auth: { persistSession: false } });
  const { data } = await c.auth.getUser(h.slice(7)); if (!data || !data.user) return null;
  return { user: data.user, c };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "method" }, 405);
  let b: Record<string, unknown> = {};
  try { const t = await req.text(); if (t.length > 4000) return json(req, { error: "too big" }, 413); b = JSON.parse(t || "{}"); } catch { return json(req, { error: "bad json" }, 400); }
  const mode = String(b.mode || "");
  // health: is everything set up? (no secrets in the answer)
  if (mode === "health") {
    const { count, error: e1 } = await db.from("push_subs").select("id", { count: "exact", head: true }).eq("admin", false);
    const { count: adm, error: e2 } = await db.from("push_subs").select("id", { count: "exact", head: true }).eq("admin", true);
    const { error: e3 } = await db.from("app_secrets").select("name").limit(1);
    // which key the server runs with (its role only, never the key itself)
    let keyRole = "?"; try { keyRole = SERVICE.startsWith("eyJ") ? JSON.parse(atob(SERVICE.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role : SERVICE.split("_").slice(0, 2).join("_"); } catch { keyRole = "unreadable"; }
    const errs = [e1, e2, e3].filter(Boolean).map((e) => String((e as { message?: string }).message || e).slice(0, 120));
    return json(req, { ok: true, vapid: await vapid(), devices: count || 0, admin_devices: adm || 0, key: keyRole, db_errors: errs, version: 19 });
  }
  if (!(await vapid())) return json(req, { error: "not configured" }, 503);

  // ping: send whatever is waiting (support alerts, replies, scheduled news). Safe for anyone to call:
  // it only sends what the database already queued, and each item goes out once.
  if (mode === "ping") return json(req, await runPing());

  if (mode === "welcome") {
    if (!(await cronOk(req.headers.get("x-cron-secret") || ""))) return json(req, { error: "forbidden" }, 403);
    const uid = String(b.user || ""); if (!/^[0-9a-f-]{36}$/.test(uid)) return json(req, { error: "bad" }, 400);
    const { data: subs } = await db.from("push_subs").select("*").eq("user_id", uid).eq("admin", false);
    return json(req, await send((subs || []) as Sub[], (s) => s.lang === "en"
      ? { title: "Welcome to Daftar", body: "This is where your daily summary and cheque and invoice reminders will arrive. Try it now: tap the mic and tell Daftar your first expense.", url: "/app/?voice=1", tag: "welcome" }
      : { title: "أهلاً فيك بدفتر", body: "من هون رح يوصلك ملخص يومك وتنبيهات الشيكات والفواتير. جرّب هلأ: اكبس المايك واحكي لدفتر أول مصروف.", url: "/app/?voice=1", tag: "welcome" }));
  }

  if (mode === "digest") {
    if (!(await cronOk(req.headers.get("x-cron-secret") || ""))) return json(req, { error: "forbidden" }, 403);
    const slot = b.slot === "morning" ? "morning" : "evening";
    return json(req, await runDigest(slot));
  }

  const who = await caller(req); if (!who) return json(req, { error: "sign in" }, 401);

  if (mode === "test") {
    const { data: subs } = await db.from("push_subs").select("*").eq("user_id", who.user.id).eq("admin", false);
    if (!subs || !subs.length) return json(req, { error: "no device" }, 404);
    const res = await send(subs as Sub[], (s) => s.lang === "en"
      ? { title: "Daftar", body: "Notifications are on. You'll get today's summary every evening.", tag: "test" }
      : { title: "دفتر", body: "الإشعارات شغالة. رح يوصلك ملخص يومك كل مسا.", tag: "test" });
    return json(req, res);
  }

  if (mode === "admin_test") {   // the admin console's "test": goes through Apple/Google like a real alert
    const { data: w } = await who.c.rpc("admin_whoami");
    if (!w || !w.listed || !w.mfa) return json(req, { error: "forbidden" }, 403);
    const { data: subs } = await db.from("push_subs").select("*").eq("admin", true);
    if (!subs || !subs.length) return json(req, { error: "no device", sent: 0, failed: 0, errors: [] }, 404);
    return json(req, await send(subs as Sub[], () => ({ title: "دفتر · تجربة من السيرفر", body: "إذا وصلك هاد، تنبيهات الدعم شغّالة على هالجهاز ✓", url: "/hq-g4ur9cslff/", tag: "admin-test" })));
  }

  if (mode === "broadcast") {
    const { data: w } = await who.c.rpc("admin_whoami");
    if (!w || !w.listed || !w.mfa) return json(req, { error: "forbidden" }, 403);
    const title = String(b.title || "").trim().slice(0, 80), body = String(b.body || "").trim().slice(0, 400);
    let url = String(b.url || "/app/").trim(); if (!/^\/[A-Za-z0-9/_\-.?=&#]*$/.test(url)) url = "/app/";
    const target = b.target === "owners" ? "owners" : "all";
    if (title.length < 2 || body.length < 2) return json(req, { error: "empty" }, 400);
    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await db.from("push_log").select("id", { count: "exact", head: true }).gte("at", since).not("by_user", "is", null);
    if ((count || 0) >= 5) return json(req, { error: "limit" }, 429);
    let { data: subs } = await db.from("push_subs").select("*").eq("news", true).eq("admin", false);
    subs = subs || [];
    if (target === "owners") {
      const { data: own } = await db.from("members").select("user_id").eq("role", "owner");
      const ids = new Set((own || []).map((x: { user_id: string }) => x.user_id)); subs = subs.filter((s: Sub) => ids.has(s.user_id));
    }
    const res = await send(subs as Sub[], () => ({ title, body, url, tag: "news" }));
    await db.from("push_log").insert({ by_user: who.user.id, title, body, url, target, sent: res.sent, failed: res.failed });
    return json(req, res);
  }
  return json(req, { error: "mode" }, 400);
});
