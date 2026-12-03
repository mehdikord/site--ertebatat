"use client";
import { Logo } from "./ui";
import { IBadge } from "./badges";
import { brand } from "@/data/catalog";
import { getMember, invoiceTotal, type Invoice } from "@/data/ops";
import { fa, money, num } from "@/lib/format";

export function InvoiceView({ inv }: { inv: Invoice }) {
  const m = getMember(inv.customerId);
  const total = invoiceTotal(inv);
  const paid = (total * inv.paidPct) / 100;
  return (
    <article className="print-area card mx-auto max-w-4xl p-6 md:p-12" aria-label={`${inv.type === "invoice" ? "فاکتور" : "پیش‌فاکتور"} ${inv.id}`}>
      <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-charcoal pb-8">
        <div><Logo /><p className="mt-4 max-w-xs text-xs leading-6 text-muted">{brand.address}<br />{brand.phone}</p></div>
        <div className="text-end">
          <p className="brand-font text-sm font-bold tracking-[0.25em] text-bronze-deep">{inv.type === "invoice" ? "INVOICE" : "PROFORMA INVOICE"}</p>
          <h1 className="mt-1 text-2xl font-extrabold">{inv.type === "invoice" ? "فاکتور فروش" : "پیش‌فاکتور"}</h1>
          <p className="mt-1 text-lg font-bold"><span className="ltr">{inv.id}</span></p>
          <div className="mt-2"><IBadge s={inv.status} /></div>
        </div>
      </header>
      <section className="grid gap-6 border-b border-taupe/40 py-8 text-sm sm:grid-cols-3">
        <div><h2 className="mb-2 text-xs font-bold text-muted">فروشنده</h2><p className="font-bold">{brand.nameFa}</p><p className="text-muted"><span className="ltr">{brand.nameEn}</span></p><p className="text-muted">شناسه اقتصادی: ۰۰۰۰۰۰۰۰ (نمونه)</p></div>
        <div><h2 className="mb-2 text-xs font-bold text-muted">خریدار</h2><p className="font-bold">{m?.company}</p><p className="text-muted">{m?.name} — {m?.city}</p><p className="text-muted">{m?.phone}</p></div>
        <div><h2 className="mb-2 text-xs font-bold text-muted">اطلاعات سند</h2><dl className="space-y-1 text-muted"><div className="flex justify-between"><dt>تاریخ صدور</dt><dd className="font-semibold text-ink">{inv.issued}</dd></div><div className="flex justify-between"><dt>سررسید</dt><dd className="font-semibold text-ink">{inv.due}</dd></div><div className="flex justify-between"><dt>ارجاع سفارش</dt><dd className="font-semibold text-ink"><span className="ltr">{inv.orderId}</span></dd></div><div className="flex justify-between"><dt>واحد پول</dt><dd className="font-semibold text-ink"><span className="ltr">{inv.currency}</span></dd></div></dl></div>
      </section>
      <div className="mt-8 overflow-x-auto">
        <table className="data-table min-w-[560px]">
          <thead><tr><th>#</th><th>شرح کالا / خدمت</th><th>تعداد</th><th>قیمت واحد</th><th>مبلغ کل</th></tr></thead>
          <tbody>{inv.lines.map((l, i) => <tr key={i}><td>{fa(i + 1)}</td><td className="font-semibold">{l.desc}</td><td>{num(l.qty)}</td><td>{money(l.unit, inv.currency)}</td><td className="font-bold">{money(l.qty * l.unit, inv.currency)}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="mt-6 ms-auto w-full max-w-sm space-y-2 text-sm">
        <div className="flex justify-between text-muted"><span>جمع اقلام</span><span>{money(total, inv.currency)}</span></div>
        <div className="flex justify-between text-muted"><span>پرداخت‌شده ({fa(inv.paidPct)}٪)</span><span>{money(paid, inv.currency)}</span></div>
        <div className="flex justify-between border-t-2 border-charcoal pt-3 text-lg font-extrabold"><span>مانده قابل پرداخت</span><span>{money(total - paid, inv.currency)}</span></div>
      </div>
      <footer className="mt-10 border-t border-taupe/40 pt-5 text-xs leading-6 text-muted">این سند صرفاً نمونه نمایشی است و ارزش مالی، حقوقی یا مالیاتی ندارد. تمام نام‌ها و ارقام فرضی‌اند.</footer>
    </article>
  );
}
