// Daftar · a shared invoice, opened from a link (no account needed). Reads only this one invoice.
(function(){
  const C = window.APP_CONFIG || {}, el = document.getElementById("app");
  const tok = (location.hash || "").replace(/^#/, "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
  let en = false;
  const T = (ar, e) => en ? e : ar;
  const fail = (ar, e) => { el.innerHTML = `<div class="msg"><b>${esc(T(ar, e))}</b><p class="sub"><a href="https://daftarapp.co/">daftarapp.co</a></p></div>`; };
  if(!/^[A-Za-z0-9_-]{22,64}$/.test(tok)) return fail("الرابط مش صحيح.", "This link isn't valid.");
  fetch(`${C.SUPABASE_URL}/rest/v1/rpc/public_invoice`, { method:"POST", headers:{ apikey:C.SUPABASE_ANON_KEY, Authorization:"Bearer "+C.SUPABASE_ANON_KEY, "Content-Type":"application/json" }, body:JSON.stringify({p_token:tok}) })
    .then(r => r.ok ? r.json() : null).then(d => {
      if(!d || !d.inv) return fail("الفاتورة مش موجودة أو انلغى الرابط.", "This invoice isn't available anymore.");
      en = d.co && d.co.lang === "en"; document.documentElement.lang = en ? "en" : "ar"; document.documentElement.dir = en ? "ltr" : "rtl";
      const cur = (d.co && d.co.currency) || "JOD", dec = ["JOD","KWD","BHD","OMR","IQD"].includes(cur) ? 3 : 2;
      const curL = {JOD:T("د.أ","JOD"), SAR:T("ر.س","SAR"), AED:T("د.إ","AED"), KWD:T("د.ك","KWD"), QAR:T("ر.ق","QAR"), BHD:T("د.ب","BHD"), OMR:T("ر.ع","OMR"), EGP:T("ج.م","EGP"), USD:"$"}[cur] || cur;
      const m = v => `<span class="num">${num(v).toLocaleString("en-US",{minimumFractionDigits:dec, maximumFractionDigits:dec})}</span> ${esc(curL)}`;
      const inv = d.inv, inc = !!inv.incTax;
      const lines = (Array.isArray(inv.lines) ? inv.lines : []).filter(l => num(l.qty) > 0 && String(l.name||"").trim());
      // same math as the app: discount spread, special tax before general tax
      const rows = lines.map(l => { const rt = num(l.tax)/100, g = num(l.qty)*num(l.price) - num(l.disc), net = inc ? g/(1+rt) : g; return {l, rt, net, st:Math.max(0, num(l.stax))}; });
      const sumNet = rows.reduce((s,x)=>s+x.net, 0), dsc = Math.min(Math.max(0, num(inv.discount)), sumNet), k = sumNet ? (sumNet-dsc)/sumNet : 1;
      let tax = 0, st = 0; rows.forEach(x => { x.netA = x.net*k; tax += (x.netA + x.st)*x.rt; st += x.st; });
      const net = sumNet - dsc, total = net + st + tax, paid = num(d.paid), left = Math.max(0, total - paid);
      const ttl = {sale:T("فاتورة بيع","Sales invoice"), saleReturn:T("مرتجع مبيعات (إشعار دائن)","Credit note"), quote:T("عرض سعر","Quotation"), saleOrder:T("طلب بيع","Sales order")}[inv.type] || T("فاتورة","Invoice");
      document.title = `${ttl} ${inv.no||""} · ${(d.co && d.co.name) || ""}`;
      let qr = "";
      if(d.einv && d.einv.qr && window.qrcode){ try{ const q = window.qrcode(0,"M"); q.addData(String(d.einv.qr),"Byte"); q.make(); const n = q.getModuleCount(), sz = n+4; let p = ""; for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) p += `M${c+2} ${r+2}h1v1h-1z`; qr = `<svg viewBox="0 0 ${sz} ${sz}" width="112" height="112" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="${sz}" height="${sz}" fill="#fff"/><path d="${p}" fill="#000"/></svg>`; }catch(e){} }
      el.innerHTML = `<article class="doc">
        <div class="top"><div class="co"><b>${esc(d.co.name)}</b>${d.co.taxNo?`<span class="sub">${T("الرقم الضريبي","Tax no.")}: <span class="num">${esc(d.co.taxNo)}</span></span><br>`:""}${d.co.phone?`<span class="sub num">${esc(d.co.phone)}</span>`:""}${d.co.address?`<br><span class="sub">${esc(d.co.address)}</span>`:""}</div>
          <div class="ttl"><b>${esc(ttl)}</b><span class="num">${esc(inv.no||"")}</span></div></div>
        <div class="meta"><div><span>${T("التاريخ","Date")}</span><b class="num">${esc(inv.date||"")}</b></div>${inv.dueDate?`<div><span>${T("الاستحقاق","Due")}</span><b class="num">${esc(inv.dueDate)}</b></div>`:""}${d.party?`<div><span>${T("الزبون","Customer")}</span><b>${esc(d.party.name)}</b></div>`:""}</div>
        <div class="tbl"><table><thead><tr><th>${T("الصنف","Item")}</th><th class="n">${T("الكمية","Qty")}</th><th class="n">${T("السعر","Price")}</th><th class="n">${T("الضريبة","Tax")}</th><th class="n">${T("المجموع","Amount")}</th></tr></thead>
          <tbody>${rows.map(x=>`<tr><td>${esc(x.l.name)}</td><td class="n num">${esc(num(x.l.qty))}</td><td class="n">${m(x.l.price)}</td><td class="n num">${num(x.l.tax)}%</td><td class="n">${m(num(x.l.qty)*num(x.l.price)-num(x.l.disc))}</td></tr>`).join("")}</tbody></table></div>
        <div class="tot">${dsc?`<div><span>${T("الخصم","Discount")}</span><span>${m(dsc)}</span></div>`:""}<div><span>${T("قبل الضريبة","Before tax")}</span><span>${m(net)}</span></div>${st?`<div><span>${T("الضريبة الخاصة","Special tax")}</span><span>${m(st)}</span></div>`:""}<div><span>${T("الضريبة","Tax")}</span><span>${m(tax)}</span></div>
          <div class="g"><span>${T("المجموع","Total")}</span><span>${m(total)}</span></div>${paid?`<div><span>${T("المدفوع","Paid")}</span><span>${m(paid)}</span></div><div><b>${T("الباقي","Balance due")}</b><b>${m(left)}</b></div>`:""}</div>
        ${inv.notes?`<p class="sub">${esc(inv.notes)}</p>`:""}
        ${d.einv?`<div class="ok">${qr}<div><b>${T("فاتورة إلكترونية ✓","E-invoice ✓")}</b><br><span class="sub">${T("نظام الفوترة الوطني (جو فوترة)","JoFotara, national e-invoicing")}</span><br><span class="sub num">UUID: ${esc(d.einv.uuid||"")}</span></div></div>`:""}
        <div class="acts"><button type="button" id="pr">${T("اطبع / PDF","Print / PDF")}</button></div>
      </article><p class="foot">${T("الفاتورة معمولة بـ","Made with")} <a href="https://daftarapp.co/" rel="noopener">${T("دفتر","Daftar")}</a></p>`;
      document.getElementById("pr").addEventListener("click", () => window.print());
    }).catch(() => fail("ما قدرنا نفتح الفاتورة. جرّب كمان مرة.", "Couldn't open the invoice. Try again."));
})();
