// Daftar ↔ JoFotara (Jordan's national e-invoicing system) — Supabase Edge Function "einvoice".
//  - mode "save":    the owner stores the company's JoFotara link (TIN, registered name, type, income-source sequence,
//                    Client ID, Secret Key). The two keys are encrypted (AES-GCM) before they reach the database and
//                    never go back to the app.
//  - mode "send":    builds the UBL 2.1 invoice (or credit note) from the invoice saved in Daftar, sends it to JoFotara,
//                    stores the QR and marks the invoice as sent. A retry after a timeout reuses the same UUID and ICV.
//  - mode "preview": the XML only, nothing sent (owner).
//  - mode "remove":  unlink (owner). Sent invoices and their records stay.
// Format follows ISTD's "Technical guide on integration with JoFotara" (income and general sales invoices, 388/381).
// SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase. Optional EINV_KEY (encryption).
// No imports, so it also runs under the tests.

const env = (k: string) => (globalThis as any).Deno?.env.get(k) || "";
const ORIGINS = ["https://daftarapp.co", "https://www.daftarapp.co", "capacitor://daftarapp.co"];
const cors = (req: Request) => {
  const o = req.headers.get("origin") || "";
  return { "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0], "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const clip = (s: unknown, n: number) => Array.from(String(s ?? "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim()).slice(0, n).join("");
const num = (v: unknown) => { const n = Number(v); return isFinite(n) ? n : 0; };
let API = "https://backend.jofotara.gov.jo/core/invoices/";
export function setApiForTests(u: string) { API = u; }

// ---------- database (user's own rights for who they are; service role for the rest)
async function userRpc(auth: string, fn: string, args: Record<string, unknown> = {}) {
  const r = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: env("SUPABASE_ANON_KEY"), Authorization: auth, "Content-Type": "application/json" }, body: JSON.stringify(args) });
  if (!r.ok) return null;
  return await r.json();
}
const svcH = () => ({ apikey: env("SUPABASE_SERVICE_ROLE_KEY"), Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`, "Content-Type": "application/json" });
async function svc(path: string, init: RequestInit = {}) {
  const r = await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, { ...init, headers: { ...svcH(), ...(init.headers || {}) } });
  const t = await r.text();
  if (!r.ok) throw new Error(`db ${r.status} ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}
const q = encodeURIComponent;

// ---------- keys at rest
// k1: EINV_KEY (if set, survives key rotation); k0: derived from the service-role key
async function aesKey(tag = env("EINV_KEY") ? "k1" : "k0") {
  const raw = new TextEncoder().encode((tag === "k1" ? env("EINV_KEY") : env("SUPABASE_SERVICE_ROLE_KEY")) + "|daftar-einv-v1");
  const h = await crypto.subtle.digest("SHA-256", raw);
  return crypto.subtle.importKey("raw", h, "AES-GCM", false, ["encrypt", "decrypt"]);
}
const b64 = (u: Uint8Array) => { let s = ""; for (const b of u) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export async function seal(text: string) {
  const tag = env("EINV_KEY") ? "k1" : "k0";
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(tag), new TextEncoder().encode(text)));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return `${tag}:${b64(out)}`;
}
export async function open(s: string) {
  const m = /^(k[01]):(.*)$/.exec(s), all = unb64(m ? m[2] : s);
  for (const tag of m ? [m[1]] : ["k1", "k0"]) {
    if (tag === "k1" && !env("EINV_KEY")) continue;
    try { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, await aesKey(tag), all.slice(12))); } catch { /* next */ }
  }
  throw new EinvError("keys_unreadable");
}

// ---------- the invoice
const xe = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const f9 = (n: number) => (Math.round(n * 1e9) / 1e9).toFixed(9);
const RATES = [1, 2, 3, 4, 5, 7, 8, 10, 16];
export class EinvError extends Error { code: string; extra: Record<string, unknown>; constructor(code: string, extra: Record<string, unknown> = {}) { super(code); this.code = code; this.extra = extra; } }

export function invoiceLines(inv: any, reg: "income" | "sales" | "special") {
  const inc = !!inv.incTax;
  const raw = (Array.isArray(inv.lines) ? inv.lines : []).filter((l: any) => num(l.qty) > 0 && num(l.price) >= 0 && String(l.name || "").trim());
  if (!raw.length) throw new EinvError("no_lines");
  const rows = raw.map((l: any) => {
    const rate = reg === "income" ? 0 : Math.max(0, num(l.tax));
    if (reg === "income" && num(l.tax) > 0) throw new EinvError("income_has_tax", { line: clip(l.name, 60) });
    const stax = Math.round(Math.max(0, num(l.stax)) * 1e9) / 1e9;
    if (stax > 0 && reg !== "special") throw new EinvError("special_not_registered", { line: clip(l.name, 60) });
    if (stax > 0 && inc) throw new EinvError("special_with_inc_tax");
    if (rate > 0 && !RATES.includes(Math.round(rate * 100) / 100)) throw new EinvError("bad_rate", { rate, line: clip(l.name, 60) });
    const k = inc ? 1 + rate / 100 : 1, r9 = (v: number) => Math.round(v * 1e9) / 1e9;
    const qty = r9(num(l.qty)), price = r9(num(l.price) / k), disc = r9(Math.max(0, num(l.disc)) / k);
    return { name: clip(l.name, 200), qty, price, disc, rate, stax };
  });
  const before = rows.reduce((s: number, r: any) => s + r.qty * r.price - r.disc, 0);
  const d = Math.min(Math.max(0, num(inv.discount)), before);
  rows.forEach((r: any) => { const base = r.qty * r.price - r.disc; r.disc = Math.round((r.disc + (before > 0 ? d * base / before : 0)) * 1e9) / 1e9; });
  rows.forEach((r: any) => {
    r.ext = Math.round((r.qty * r.price - r.disc) * 1e9) / 1e9;
    r.tax = Math.round((r.ext + r.stax) * r.rate / 100 * 1e9) / 1e9;   // general tax is on the price after special tax
    r.round = Math.round((r.ext + r.stax + r.tax) * 1e9) / 1e9;
  });
  const gross = rows.reduce((s: number, r: any) => s + r.qty * r.price, 0);
  const discT = rows.reduce((s: number, r: any) => s + r.disc, 0);
  const taxT = rows.reduce((s: number, r: any) => s + r.tax, 0);
  const staxT = rows.reduce((s: number, r: any) => s + r.stax, 0);
  const total = Math.round((gross - discT + staxT + taxT) * 1e9) / 1e9;
  if (total <= 0) throw new EinvError("zero_total");
  return { rows, gross, discT, taxT, staxT, total };
}

export function buildXml(o: {
  inv: any; party: any; cfg: { tin: string; seller_name: string; reg: "income" | "sales" | "special"; seq: string };
  uuid: string; icv: number; ref?: { no: string; uuid: string; total: number } | null; today: string;
}) {
  const { inv, party, cfg } = o, reg = cfg.reg;
  const credit = inv.type === "saleReturn";
  if (!["sale", "saleReturn"].includes(inv.type)) throw new EinvError("not_sale");
  if (credit && !o.ref) throw new EinvError("credit_needs_sent_original");
  const date = String(inv.date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new EinvError("bad_date");
  if (date > o.today) throw new EinvError("future_date");
  const c = invoiceLines(inv, reg);
  const receivable = !!(inv.dueDate && String(inv.dueDate) > date) || !!inv.inst;
  const pay = (reg === "income" ? (receivable ? "021" : "011") : reg === "special" ? (receivable ? "023" : "013") : (receivable ? "022" : "012"));
  const pname = clip(party && party.name, 200);
  if ((receivable || c.total > 10000) && !pname) throw new EinvError("buyer_required");
  let idType = "NIN", idNo = "";
  const tn = String((party && party.taxNo) || "").replace(/\D/g, ""), nn = String((party && party.natId) || "").replace(/\D/g, "");
  if (tn) { idType = "TN"; idNo = tn; } else if (nn) { idType = "NIN"; idNo = nn; }
  const phone = String((party && party.phone) || "").replace(/[^\d+]/g, "").slice(0, 20);
  const no = clip(inv.no || inv.id, 50);
  const x: string[] = [];
  x.push('<?xml version="1.0" encoding="UTF-8"?>');
  x.push('<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2" xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2">');
  x.push("<cbc:ProfileID>reporting:1.0</cbc:ProfileID>");
  x.push(`<cbc:ID>${xe(no)}</cbc:ID>`);
  x.push(`<cbc:UUID>${xe(o.uuid)}</cbc:UUID>`);
  x.push(`<cbc:IssueDate>${date}</cbc:IssueDate>`);
  x.push(`<cbc:InvoiceTypeCode name="${pay}">${credit ? "381" : "388"}</cbc:InvoiceTypeCode>`);
  const note = clip(inv.notes, 300);
  if (note) x.push(`<cbc:Note>${xe(note)}</cbc:Note>`);
  x.push("<cbc:DocumentCurrencyCode>JOD</cbc:DocumentCurrencyCode>");
  x.push("<cbc:TaxCurrencyCode>JOD</cbc:TaxCurrencyCode>");
  if (credit && o.ref) {
    x.push("<cac:BillingReference><cac:InvoiceDocumentReference>");
    x.push(`<cbc:ID>${xe(o.ref.no)}</cbc:ID><cbc:UUID>${xe(o.ref.uuid)}</cbc:UUID><cbc:DocumentDescription>${num(o.ref.total).toFixed(3)}</cbc:DocumentDescription>`);
    x.push("</cac:InvoiceDocumentReference></cac:BillingReference>");
  }
  x.push(`<cac:AdditionalDocumentReference><cbc:ID>ICV</cbc:ID><cbc:UUID>${o.icv}</cbc:UUID></cac:AdditionalDocumentReference>`);
  x.push("<cac:AccountingSupplierParty><cac:Party><cac:PostalAddress><cac:Country><cbc:IdentificationCode>JO</cbc:IdentificationCode></cac:Country></cac:PostalAddress>");
  x.push(`<cac:PartyTaxScheme><cbc:CompanyID>${xe(cfg.tin)}</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme>`);
  x.push(`<cac:PartyLegalEntity><cbc:RegistrationName>${xe(cfg.seller_name)}</cbc:RegistrationName></cac:PartyLegalEntity></cac:Party></cac:AccountingSupplierParty>`);
  x.push("<cac:AccountingCustomerParty><cac:Party>");
  x.push(`<cac:PartyIdentification><cbc:ID schemeID="${idType}">${xe(idNo)}</cbc:ID></cac:PartyIdentification>`);
  x.push("<cac:PostalAddress><cac:Country><cbc:IdentificationCode>JO</cbc:IdentificationCode></cac:Country></cac:PostalAddress>");
  x.push("<cac:PartyTaxScheme><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme>");
  if (pname) x.push(`<cac:PartyLegalEntity><cbc:RegistrationName>${xe(pname)}</cbc:RegistrationName></cac:PartyLegalEntity>`);
  x.push("</cac:Party>");
  if (phone) x.push(`<cac:AccountingContact><cbc:Telephone>${xe(phone)}</cbc:Telephone></cac:AccountingContact>`);
  x.push("</cac:AccountingCustomerParty>");
  x.push(`<cac:SellerSupplierParty><cac:Party><cac:PartyIdentification><cbc:ID>${xe(cfg.seq)}</cbc:ID></cac:PartyIdentification></cac:Party></cac:SellerSupplierParty>`);
  if (credit) x.push(`<cac:PaymentMeans><cbc:PaymentMeansCode listID="UN/ECE 4461">10</cbc:PaymentMeansCode><cbc:InstructionNote>${xe(note || "مرتجع")}</cbc:InstructionNote></cac:PaymentMeans>`);
  x.push(`<cac:AllowanceCharge><cbc:ChargeIndicator>false</cbc:ChargeIndicator><cbc:AllowanceChargeReason>discount</cbc:AllowanceChargeReason><cbc:Amount currencyID="JO">${f9(c.discT)}</cbc:Amount></cac:AllowanceCharge>`);
  if (reg !== "income") x.push(`<cac:TaxTotal><cbc:TaxAmount currencyID="JO">${f9(c.taxT)}</cbc:TaxAmount></cac:TaxTotal>`);
  x.push(`<cac:LegalMonetaryTotal><cbc:TaxExclusiveAmount currencyID="JO">${f9(c.gross)}</cbc:TaxExclusiveAmount><cbc:TaxInclusiveAmount currencyID="JO">${f9(c.total)}</cbc:TaxInclusiveAmount><cbc:AllowanceTotalAmount currencyID="JO">${f9(c.discT)}</cbc:AllowanceTotalAmount><cbc:PayableAmount currencyID="JO">${f9(c.total)}</cbc:PayableAmount></cac:LegalMonetaryTotal>`);
  c.rows.forEach((r: any, i: number) => {
    x.push("<cac:InvoiceLine>");
    x.push(`<cbc:ID>${i + 1}</cbc:ID><cbc:InvoicedQuantity unitCode="PCE">${f9(r.qty)}</cbc:InvoicedQuantity><cbc:LineExtensionAmount currencyID="JO">${f9(r.ext)}</cbc:LineExtensionAmount>`);
    if (reg === "special") {
      const cat = r.rate > 0 ? "S" : "Z";
      x.push(`<cac:TaxTotal><cbc:TaxAmount currencyID="JO">${f9(r.tax)}</cbc:TaxAmount><cbc:RoundingAmount currencyID="JO">${f9(r.round)}</cbc:RoundingAmount>`);
      x.push(`<cac:TaxSubtotal><cbc:TaxableAmount currencyID="JO">${f9(r.ext)}</cbc:TaxableAmount><cbc:TaxAmount currencyID="JO">${f9(r.stax)}</cbc:TaxAmount><cac:TaxCategory><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5305">S</cbc:ID><cac:TaxScheme><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5153">OTH</cbc:ID></cac:TaxScheme></cac:TaxCategory></cac:TaxSubtotal>`);
      x.push(`<cac:TaxSubtotal><cbc:TaxableAmount currencyID="JO">${f9(r.ext)}</cbc:TaxableAmount><cbc:TaxAmount currencyID="JO">${f9(r.tax)}</cbc:TaxAmount><cac:TaxCategory><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5305">${cat}</cbc:ID><cbc:Percent>${r.rate.toFixed(2)}</cbc:Percent><cac:TaxScheme><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5153">VAT</cbc:ID></cac:TaxScheme></cac:TaxCategory></cac:TaxSubtotal></cac:TaxTotal>`);
    } else if (reg === "sales") {
      const cat = r.rate > 0 ? "S" : "Z";
      x.push(`<cac:TaxTotal><cbc:TaxAmount currencyID="JO">${f9(r.tax)}</cbc:TaxAmount><cbc:RoundingAmount currencyID="JO">${f9(r.round)}</cbc:RoundingAmount><cac:TaxSubtotal><cbc:TaxAmount currencyID="JO">${f9(r.tax)}</cbc:TaxAmount><cac:TaxCategory><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5305">${cat}</cbc:ID><cbc:Percent>${r.rate.toFixed(2)}</cbc:Percent><cac:TaxScheme><cbc:ID schemeAgencyID="6" schemeID="UN/ECE 5153">VAT</cbc:ID></cac:TaxScheme></cac:TaxCategory></cac:TaxSubtotal></cac:TaxTotal>`);
    }
    x.push(`<cac:Item><cbc:Name>${xe(r.name)}</cbc:Name></cac:Item>`);
    x.push(`<cac:Price><cbc:PriceAmount currencyID="JO">${f9(r.price)}</cbc:PriceAmount><cac:AllowanceCharge><cbc:ChargeIndicator>false</cbc:ChargeIndicator><cbc:AllowanceChargeReason>DISCOUNT</cbc:AllowanceChargeReason><cbc:Amount currencyID="JO">${f9(r.disc)}</cbc:Amount></cac:AllowanceCharge></cac:Price>`);
    x.push("</cac:InvoiceLine>");
  });
  x.push("</Invoice>");
  return { xml: x.join(""), total: Math.round(c.total * 1000) / 1000 };
}

// ---------- JoFotara's answer → ok / rejected / try again
export function readAnswer(status: number, text: string) {
  let j: any = null; try { j = JSON.parse(text); } catch { /* not json */ }
  const st = j && String(j.EINV_STATUS || "").toUpperCase();
  if (status === 200 && (st === "SUBMITTED" || st === "ALREADY_SUBMITTED")) return { ok: true, qr: String(j.EINV_QR || ""), signed: !!j.EINV_SINGED_INVOICE };
  if (status === 504 || status === 502 || status === 503 || status === 0) return { ok: false, retry: true, msg: "jofotara_down" };
  const msgs: string[] = [];
  const pick = (v: any) => { if (!v) return; if (typeof v === "string") msgs.push(v); else if (Array.isArray(v)) v.forEach(pick); else if (typeof v === "object") { pick(v.EINV_MESSAGE || v.message || v.EINV_CODE); } };
  if (j) { pick(j.EINV_RESULTS && (j.EINV_RESULTS.ERRORS || j.EINV_RESULTS.WARNINGS)); pick(j.EINV_MESSAGE); pick(j.message); }
  if (status === 403) msgs.unshift("keys_wrong");
  const msg = msgs.map((m) => clip(m, 200)).filter(Boolean).slice(0, 5).join(" | ") || clip(text, 300) || `http_${status}`;
  return { ok: false, retry: false, msg };
}

const ammanToday = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);

async function who(auth: string) {
  if (!auth.startsWith("Bearer ")) return null;
  const [company, role, ctx] = await Promise.all([userRpc(auth, "my_company"), userRpc(auth, "my_role"), userRpc(auth, "my_perm_ctx")]);
  if (!company || typeof company !== "string") return null;
  // v32: section permissions. Sending an invoice needs "sales" or "tax" at level 2 (add) or more.
  const lv = (s: string) => (ctx && ctx.o) ? 3 : Number((ctx && ctx.p && ctx.p[s]) || 0);
  const canSend = ctx ? (lv("sales") >= 2 || lv("tax") >= 2) : ["owner", "member", "manager", "accountant", "cashier"].includes(String(role || ""));
  return { company, role: String(role || ""), canSend, ctx, auth };
}

async function save(req: Request, me: any, b: any) {
  if (me.role !== "owner") return json(req, { err: "owner_only" }, 403);
  const tin = String(b.tin || "").replace(/\D/g, ""), seq = String(b.seq || "").replace(/\D/g, "");
  const name = clip(b.name, 200), reg = ["income", "sales", "special"].includes(b.reg) ? b.reg : "";
  const cid = clip(b.client_id, 200), sec = clip(b.secret, 400);
  if (tin.length < 3 || !seq || name.length < 2 || !reg) return json(req, { err: "missing" }, 400);
  const row: Record<string, unknown> = { company_id: me.company, tin, seller_name: name, reg, seq, updated_at: new Date().toISOString() };
  const had = await svc(`einv_cfg?company_id=eq.${q(me.company)}&select=company_id,client_enc`);
  if (cid && sec) { row.client_enc = await seal(cid); row.secret_enc = await seal(sec); row.client_hint = cid.length > 6 ? `…${cid.slice(-4)}` : "…"; }
  else if (!had || !had.length || !had[0].client_enc) return json(req, { err: "missing_keys" }, 400);
  if (had && had.length) await svc(`einv_cfg?company_id=eq.${q(me.company)}`, { method: "PATCH", body: JSON.stringify(row) });
  else await svc("einv_cfg", { method: "POST", body: JSON.stringify(row) });
  return json(req, { ok: true });
}

async function send(req: Request, me: any, b: any, previewOnly: boolean) {
  if (!me.canSend) return json(req, { err: "no_permission" }, 403);
  if (previewOnly && me.role !== "owner") return json(req, { err: "owner_only" }, 403);
  const id = String(b.invoice_id || ""); if (!/^[A-Za-z0-9_-]{1,120}$/.test(id)) return json(req, { err: "bad_id" }, 400);
  const cfgs = await svc(`einv_cfg?company_id=eq.${q(me.company)}&select=*`);
  const cfg = cfgs && cfgs[0]; if (!cfg || !cfg.client_enc) return json(req, { err: "not_linked" }, 400);
  const recs = await svc(`records?company_id=eq.${q(me.company)}&col=eq.invoices&id=eq.${q(id)}&select=data`);
  const inv = recs && recs[0] && recs[0].data; if (!inv) return json(req, { err: "not_found" }, 404);
  inv.id = id;
  // v32: the person must be allowed to change this very invoice (section + project limit), not just "sales" in general
  if (me.ctx) {
    const ok = await userRpc(me.auth, "_sec_ok", { ctx: me.ctx, p_col: "invoices", p_id: id, p_data: inv, need: 2 });
    if (ok !== true) return json(req, { err: "no_permission" }, 403);
  }
  if (inv.einv && inv.einv.status === "ok") return json(req, { ok: true, already: true, einv: inv.einv });
  if (inv.void) return json(req, { err: "void" }, 400);
  let party = null;
  if (inv.partyId) { const ps = await svc(`records?company_id=eq.${q(me.company)}&col=eq.parties&id=eq.${q(String(inv.partyId))}&select=data`); party = ps && ps[0] && ps[0].data; }
  let ref = null;
  if (inv.type === "saleReturn" && inv.srcId) {
    const ds = await svc(`einv_docs?company_id=eq.${q(me.company)}&invoice_id=eq.${q(String(inv.srcId))}&status=eq.ok&select=inv_no,uuid,total`);
    if (ds && ds[0]) ref = { no: ds[0].inv_no, uuid: ds[0].uuid, total: num(ds[0].total) };
  }
  const docs = await svc(`einv_docs?company_id=eq.${q(me.company)}&invoice_id=eq.${q(id)}&select=*`);
  let doc = docs && docs[0];
  const today = ammanToday();
  let built;
  try { built = buildXml({ inv, party, cfg, uuid: doc ? doc.uuid : "00000000-0000-4000-8000-000000000000", icv: doc ? Number(doc.icv) : 1, ref, today }); }
  catch (e) { if (e instanceof EinvError) return json(req, { err: e.code, ...e.extra }, 422); throw e; }
  if (ref) {
    // every accepted return against the same original, plus this one, can't be more than the original
    const sibs = await svc(`records?company_id=eq.${q(me.company)}&col=eq.invoices&data->>srcId=eq.${q(String(inv.srcId))}&select=id`);
    const others = (sibs || []).map((r: any) => r.id).filter((x: string) => x !== id);
    let before = 0;
    if (others.length) { const ds = await svc(`einv_docs?company_id=eq.${q(me.company)}&status=eq.ok&invoice_id=in.(${others.map((x: string) => `"${x}"`).join(",")})&select=total`); before = (ds || []).reduce((s2: number, d: any) => s2 + num(d.total), 0); }
    if (before + built.total > ref.total + 0.001) return json(req, { err: "return_too_big" }, 422);
  }
  if (JSON.stringify(inv).length > 13000) return json(req, { err: "too_big" }, 422);
  if (previewOnly) return json(req, { ok: true, xml: built.xml, total: built.total });
  let clientId = "", secret = "";
  try { [clientId, secret] = await Promise.all([open(cfg.client_enc), open(cfg.secret_enc)]); }
  catch (e) { if (e instanceof EinvError) return json(req, { err: e.code }, 422); throw e; }
  if (!doc) doc = await svc("rpc/einv_begin", { method: "POST", body: JSON.stringify({ p_company: me.company, p_invoice: id, p_kind: inv.type === "saleReturn" ? "credit" : "invoice", p_no: clip(inv.no || id, 50), p_total: built.total }) });
  // a retry sends exactly what was sent the first time
  let xml = doc.xml as string | null;
  if (!xml) {
    xml = buildXml({ inv, party, cfg, uuid: doc.uuid, icv: Number(doc.icv), ref, today }).xml;
    await svc(`einv_docs?id=eq.${doc.id}`, { method: "PATCH", body: JSON.stringify({ xml }) });
  }
  const mark = (einv: Record<string, unknown>) => svc("rpc/einv_mark", { method: "POST", body: JSON.stringify({ p_company: me.company, p_invoice: id, p_einv: einv }) });
  // from here the invoice is locked: if the answer never comes, a retry sends exactly the same invoice
  await mark({ status: "pending", uuid: doc.uuid, icv: Number(doc.icv), at: new Date().toISOString() });
  let status = 0, text = "";
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch(API, { method: "POST", signal: ctl.signal, headers: { "Client-Id": clientId, "Secret-Key": secret, "Content-Type": "application/json" }, body: JSON.stringify({ invoice: b64(new TextEncoder().encode(xml)) }) });
    clearTimeout(to); status = r.status; text = await r.text();
  } catch { status = 0; }
  const a = readAnswer(status, text);
  const now = new Date().toISOString();
  if (a.ok) {
    const einv = { status: "ok", uuid: doc.uuid, icv: Number(doc.icv), qr: a.qr, at: now };
    await svc(`einv_docs?id=eq.${doc.id}`, { method: "PATCH", body: JSON.stringify({ status: "ok", qr: a.qr, message: null, sent_at: now, total: built.total }) });
    await mark(einv);
    return json(req, { ok: true, einv });
  }
  if (a.retry) return json(req, { err: "jofotara_down", einv: { status: "pending", uuid: doc.uuid, icv: Number(doc.icv), at: now } }, 503);
  const einv = { status: "rejected", msg: a.msg, at: now };
  await svc(`einv_docs?id=eq.${doc.id}`, { method: "PATCH", body: JSON.stringify({ status: "rejected", message: a.msg, xml: null }) });
  await mark(einv);
  return json(req, { ok: false, err: "rejected", msg: a.msg, einv }, 422);
}

export async function handle(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { err: "method" }, 405);
  let b: any = {}; try { b = await req.json(); } catch { return json(req, { err: "bad_json" }, 400); }
  if (b.mode === "health") return json(req, { ok: true, version: 4, ready: !!env("SUPABASE_SERVICE_ROLE_KEY") });
  const me = await who(req.headers.get("authorization") || "");
  if (!me) return json(req, { err: "auth" }, 401);
  try {
    if (b.mode === "save") return await save(req, me, b);
    if (b.mode === "send") return await send(req, me, b, false);
    if (b.mode === "preview") return await send(req, me, b, true);
    if (b.mode === "remove") {
      if (me.role !== "owner") return json(req, { err: "owner_only" }, 403);
      const pend = await svc(`einv_docs?company_id=eq.${q(me.company)}&status=eq.pending&select=id&limit=1`);
      if (pend && pend.length) return json(req, { err: "pending_exists" }, 409);   // a waiting invoice still needs these keys
      await svc(`einv_cfg?company_id=eq.${q(me.company)}`, { method: "PATCH", body: JSON.stringify({ client_enc: "", secret_enc: "", client_hint: "", updated_at: new Date().toISOString() }) });   // the counter stays, so ICV never repeats
      return json(req, { ok: true });
    }
    return json(req, { err: "mode" }, 400);
  } catch (e) {
    console.error(String(e).slice(0, 300));
    return json(req, { err: "server" }, 500);
  }
}

(globalThis as any).Deno?.serve?.(handle);
