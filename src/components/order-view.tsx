"use client";
import Link from "next/link";
import { Check, Truck } from "lucide-react";
import { Panel, PageHead } from "@/components/dash";
import { OBadge, IBadge } from "@/components/badges";
import { EmptyState, BackLink } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { milestoneTitles, orderTotal, quoteTotal } from "@/data/ops";
import { addDays, fa, money, num } from "@/lib/format";

export function OrderDetailView({ id, base }: { id: string; base: "/portal" | "/admin" }) {
  const { orders, quotes, invoices } = useDemo();
  const o = orders.find((x) => x.id === id);
  if (!o) return <EmptyState title="سفارش یافت نشد" />;
  const q = quotes.find((x) => x.id === o.quoteId)!;
  const inv = invoices.find((i) => i.orderId === o.id);
  const goods = quoteTotal(q);
  return (
    <>
      <PageHead title={`سفارش ${o.id}`} crumbs={[["پنل", base], ["سفارش‌ها", `${base}/orders`], [o.id]]} actions={<BackLink href={`${base}/orders`}>بازگشت</BackLink>} />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="نقاط عطف ارسال و تحویل" action={<OBadge s={o.status} />}>
          <div className="p-6">
            <div className="mb-6 flex items-center gap-3 rounded-2xl bg-champagne/70 p-4 text-sm"><Truck className="text-bronze-deep" /><div><p className="font-bold">{o.route}</p><p className="text-xs text-muted">تاریخ تقریبی تحویل: {o.eta}</p></div></div>
            <ol>
              {milestoneTitles.map((t, i) => {
                const done = i < o.done; const cur = i === o.done && o.status !== "delivered";
                return (
                  <li key={t} className="relative flex gap-4 pb-7 last:pb-0">
                    {i < milestoneTitles.length - 1 && <span aria-hidden className={`absolute start-[15px] top-8 h-[calc(100%-2rem)] w-0.5 ${done ? "bg-bronze" : "bg-taupe/40"}`} />}
                    <span className={`z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${done ? "border-bronze bg-bronze text-white" : cur ? "border-charcoal bg-charcoal text-ivory ring-4 ring-bronze/25" : "border-taupe/60 bg-soft text-muted"}`}>{done ? <Check size={15} /> : fa(i + 1)}</span>
                    <div className={done || cur ? "" : "opacity-55"}><p className="font-bold">{t}</p><p className="text-xs text-bronze-deep">{done ? addDays(o.created, i * 8) : cur ? "در حال انجام" : "—"}</p></div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel title="اطلاعات محصول">
            <dl className="divide-y divide-taupe/30 text-sm">{[["کالا", o.product], ["مقدار", `${num(o.qty)} ${o.unit}`], ["پیشنهاد مبنا", q.id], ["درخواست", o.requestId], ["تأمین‌کننده", q.supplier], ["شرایط تحویل", q.delivery]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-5 py-3"><dt className="text-muted">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>)}</dl>
            <div className="flex gap-2 border-t border-taupe/30 p-4"><Link className="btn btn-ghost btn-sm" href={`${base}/${base === "/portal" ? "quotations" : "quotations"}`}>پیشنهادها</Link><Link className="btn btn-ghost btn-sm" href={`${base}/requests${base === "/portal" ? `/${o.requestId}` : ""}`}>درخواست</Link></div>
          </Panel>
          <Panel title="خلاصه مالی">
            <div className="space-y-2 p-5 text-sm"><div className="flex justify-between"><span className="text-muted">ارزش کالا</span><span>{money(goods, o.currency)}</span></div><div className="flex justify-between"><span className="text-muted">حمل و بیمه</span><span>{money(o.freight, o.currency)}</span></div><div className="flex justify-between border-t border-taupe/40 pt-3 text-lg font-extrabold"><span>جمع کل</span><span>{money(orderTotal(o), o.currency)}</span></div></div>
            {inv && <Link href={`${base}/invoices/${inv.id}`} className="flex items-center justify-between border-t border-taupe/30 px-5 py-3 text-sm hover:bg-champagne/40"><span>سند مالی <b className="ltr">{inv.id}</b></span><IBadge s={inv.status} /></Link>}
          </Panel>
        </div>
      </div>
    </>
  );
}
