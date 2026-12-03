"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Panel, PageHead, StageTracker } from "@/components/dash";
import { StageBadge, QBadge, OBadge, IBadge } from "@/components/badges";
import { Badge, BackLink, EmptyState } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { catName } from "@/data/catalog";
import { getMember, stages } from "@/data/ops";
import { fa, money } from "@/lib/format";
import { quoteTotal } from "@/data/ops";

export default function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const s = useDemo();
  const r = s.requests.find((x) => x.id === id);
  if (!r) return <EmptyState title="درخواست یافت نشد" desc="شماره پیگیری را بررسی کنید." />;
  const q = s.quotes.filter((x) => x.requestId === r.id);
  const o = s.orders.find((x) => x.requestId === r.id);
  const inv = o && s.invoices.find((x) => x.orderId === o.id);
  const fresh = r.stage === 0;
  return (
    <>
      <PageHead title={`پیگیری درخواست ${r.id}`} crumbs={[["پنل", "/portal"], ["درخواست‌ها", "/portal/requests"], [r.id]]} actions={<BackLink href="/portal/requests">بازگشت به فهرست</BackLink>} />
      {fresh && <div className="pop-in mb-6 rounded-2xl border border-sage/50 bg-sage/15 p-4 text-sm text-sage-deep">درخواست شما (نمایشی) با موفقیت ثبت شد و در صف بررسی کارشناس قرار گرفت.</div>}
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="روند درخواست" action={<StageBadge stage={r.stage} />}><div className="p-6"><StageTracker stage={r.stage} date={r.date} /></div></Panel>
        <div className="space-y-6">
          <Panel title="مشخصات درخواست">
            <dl className="divide-y divide-taupe/30 text-sm">
              {[["کالا", r.product], ["دسته", catName(r.category)], ["مقدار", `${fa(r.qty.toLocaleString("en"))} ${r.unit}`], ["مبدأ", r.origin], ["بودجه", r.budget], ["تاریخ ثبت", r.date], ["اولویت", r.priority], ["متقاضی", getMember(r.customerId)?.company ?? "—"], ["کارشناس", r.specialist]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-5 py-3"><dt className="text-muted">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>)}
            </dl>
          </Panel>
          <Panel title="اسناد مرتبط">
            <ul className="divide-y divide-taupe/30 text-sm">
              {q.map((x) => <li key={x.id}><Link href={`/portal/quotations/${x.id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-champagne/40"><span><span className="ltr font-bold">{x.id}</span><span className="block text-xs text-muted">{money(quoteTotal(x), x.currency)}</span></span><QBadge s={x.status} /></Link></li>)}
              {o && <li><Link href={`/portal/orders/${o.id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-champagne/40"><span className="ltr font-bold">{o.id}</span><OBadge s={o.status} /></Link></li>}
              {inv && <li><Link href={`/portal/invoices/${inv.id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-champagne/40"><span className="ltr font-bold">{inv.id}</span><IBadge s={inv.status} /></Link></li>}
              {!q.length && !o && <li className="px-5 py-5 text-muted">هنوز سندی صادر نشده است. مرحله بعدی: <Badge tone="sand">{stages[Math.min(7, r.stage + 1)].title}</Badge></li>}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
