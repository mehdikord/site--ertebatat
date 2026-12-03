"use client";
import { useMemo, useState } from "react";
import { Eye, Send } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { QBadge } from "@/components/badges";
import { Field } from "@/components/forms";
import { Logo, Badge } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { brand } from "@/data/catalog";
import { currencyLabel, getMember, quoteTotal, TODAY, type Currency, type Quote } from "@/data/ops";
import { addDays, fa, money, num } from "@/lib/format";

export default function AdminQuotations() {
  const { requests, quotes, addQuote, patchRequest, toast } = useDemo();
  const eligible = useMemo(() => requests.filter((r) => r.stage <= 3 && !quotes.some((q) => q.requestId === r.id)), [requests, quotes]);
  const [rid, setRid] = useState(""); const [price, setPrice] = useState(""); const [cur, setCur] = useState<Currency>("USD");
  const [qty, setQty] = useState(""); const [cond, setCond] = useState("۳۰٪ پیش‌پرداخت، ۷۰٪ پیش از بارگیری"); const [delivery, setDelivery] = useState("۴۵"); const [notes, setNotes] = useState("");
  const [preview, setPreview] = useState(false); const [errs, setErrs] = useState<Record<string, string>>({});
  const req = requests.find((r) => r.id === rid);
  const pick = (id: string) => { setRid(id); setPreview(false); const r = requests.find((x) => x.id === id); setQty(r ? String(r.qty) : ""); };
  const unit = +price.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))) || 0;
  const q = +qty.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))) || 0;
  const validate = () => { const e: Record<string, string> = {}; if (!rid) e.rid = "یک درخواست انتخاب کنید."; if (!(unit > 0)) e.price = "قیمت واحد باید بزرگ‌تر از صفر باشد."; if (!(q > 0)) e.qty = "مقدار نامعتبر است."; if (!cond.trim()) e.cond = "شرایط پرداخت را وارد کنید."; setErrs(e); return !Object.keys(e).length; };
  const send = () => {
    if (!validate() || !req) return;
    const n = Math.max(810, ...quotes.map((x) => +x.id.split("-")[2])) + 1;
    const nq: Quote = { id: `QTN-2026-0${n}`, requestId: req.id, customerId: req.customerId, product: req.product, qty: q, unit: req.unit, unitPrice: unit, currency: cur, delivery: `${fa(delivery)} روز پس از دریافت پیش‌پرداخت`, payment: cond, issued: TODAY, expiry: addDays(TODAY, 14), notes: notes || "—", status: "pending", supplier: "تأمین‌کننده نمونه (انتخاب مدیر)" };
    addQuote(nq); patchRequest(req.id, { stage: 3 });
    toast(`پیشنهاد ${nq.id} به‌صورت نمایشی برای مشتری ارسال شد.`);
    setRid(""); setPrice(""); setNotes(""); setPreview(false);
  };
  return (
    <>
      <PageHead title="مدیریت پیشنهادهای قیمت" desc="ویرایشگر نمایشی: پیشنهاد ارسال‌شده در پنل مشتری همان کاربر ظاهر می‌شود." crumbs={[["مدیریت", "/admin"], ["پیشنهادهای قیمت"]]} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="ویرایشگر پیشنهاد">
          <div className="grid gap-5 p-6">
            <Field id="q-r" label="درخواست تأمین" error={errs.rid} required><select id="q-r" className="field" value={rid} onChange={(e) => pick(e.target.value)}><option value="">انتخاب کنید…</option>{eligible.map((r) => <option key={r.id} value={r.id}>{r.id} — {r.product}</option>)}</select></Field>
            {req && <div className="pop-in rounded-2xl bg-champagne/70 p-4 text-sm"><p className="font-bold">{req.product}</p><p className="mt-1 text-muted">{getMember(req.customerId)?.company} • {fa(req.qty.toLocaleString("en"))} {req.unit} • مبدأ {req.origin} • بودجه {req.budget}</p></div>}
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="q-p" label="قیمت واحد" error={errs.price} required><input id="q-p" inputMode="decimal" className="field" value={price} onChange={(e) => setPrice(e.target.value)} /></Field>
              <Field id="q-c" label="ارز"><select id="q-c" className="field" value={cur} onChange={(e) => setCur(e.target.value as Currency)}>{(Object.keys(currencyLabel) as Currency[]).map((c) => <option key={c} value={c}>{c}</option>)}</select></Field>
              <Field id="q-q" label="مقدار" error={errs.qty}><input id="q-q" inputMode="numeric" className="field" value={qty} onChange={(e) => setQty(e.target.value)} /></Field>
            </div>
            <Field id="q-d" label="مدت تحویل تخمینی (روز)"><input id="q-d" inputMode="numeric" className="field" value={delivery} onChange={(e) => setDelivery(e.target.value)} /></Field>
            <Field id="q-cond" label="شرایط پرداخت و تأمین" error={errs.cond}><textarea id="q-cond" className="field" value={cond} onChange={(e) => setCond(e.target.value)} /></Field>
            <Field id="q-n" label="یادداشت تجاری"><input id="q-n" className="field" value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
            <div className="flex flex-wrap gap-3"><button className="btn btn-ghost" onClick={() => validate() && setPreview(true)}><Eye size={16} />پیش‌نمایش</button><button className="btn btn-primary" onClick={send}><Send size={16} />ارسال نمایشی</button></div>
          </div>
        </Panel>
        <Panel title="پیش‌نمایش پیشنهاد">
          {preview && req ? (
            <div className="pop-in p-6 text-sm">
              <div className="flex items-start justify-between border-b-2 border-charcoal pb-4"><Logo /><div className="text-end"><p className="brand-font text-xs font-bold tracking-widest text-bronze-deep">QUOTATION</p><p className="font-bold">پیشنهاد قیمت (پیش‌نویس)</p></div></div>
              <dl className="mt-4 space-y-2">{[["مخاطب", getMember(req.customerId)?.company], ["محصول", req.product], ["مقدار", `${num(q)} ${req.unit}`], ["قیمت واحد", money(unit, cur)], ["شرایط تحویل", `${fa(delivery)} روز`], ["شرایط پرداخت", cond], ["اعتبار", `تا ${addDays(TODAY, 14)}`], ["یادداشت", notes || "—"]].map(([k, v]) => <div key={k as string} className="flex justify-between gap-4 border-b border-taupe/30 pb-2"><dt className="text-muted">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>)}</dl>
              <p className="mt-5 text-end text-2xl font-extrabold">{money(quoteTotal({ qty: q, unitPrice: unit }), cur)}</p>
              <p className="mt-4 text-xs text-muted">{brand.nameFa} — سند نمایشی، فاقد اعتبار قانونی.</p>
            </div>
          ) : <p className="p-10 text-center text-sm text-muted">پس از تکمیل فرم، روی «پیش‌نمایش» کلیک کنید.</p>}
        </Panel>
      </div>
      <Panel title="همه پیشنهادها" className="mt-6">
        <table className="data-table stack">
          <thead><tr><th>شماره</th><th>مشتری</th><th>کالا</th><th>مبلغ</th><th>صدور</th><th>وضعیت</th></tr></thead>
          <tbody>{quotes.map((x) => <tr key={x.id}><td data-label="شماره" className="font-bold"><span className="ltr">{x.id}</span></td><td data-label="مشتری" className="text-xs">{getMember(x.customerId)?.company}</td><td data-label="کالا" className="max-w-[220px]">{x.product}</td><td data-label="مبلغ">{money(quoteTotal(x), x.currency)}</td><td data-label="صدور">{x.issued}</td><td data-label="وضعیت"><QBadge s={x.status} /></td></tr>)}</tbody>
        </table>
        <p className="border-t border-taupe/30 p-4 text-xs text-muted"><Badge tone="bronze" dot={false}>نمایشی</Badge> تغییرات تا بارگذاری مجدد صفحه حفظ می‌شود.</p>
      </Panel>
    </>
  );
}
