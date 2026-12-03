"use client";
import Link from "next/link";
import { useState } from "react";
import { PageHead, Panel } from "@/components/dash";
import { QBadge } from "@/components/badges";
import { Tabs, EmptyState } from "@/components/ui";
import { useMine } from "@/lib/hooks";
import { quoteTotal, type QStatus } from "@/data/ops";
import { fa, money } from "@/lib/format";

export default function Quotations() {
  const m = useMine();
  const [t, setT] = useState<"all" | QStatus>("all");
  const list = m.quotes.filter((q) => t === "all" || q.status === t);
  const c = (s: QStatus) => m.quotes.filter((q) => q.status === s).length;
  return (
    <>
      <PageHead title="پیشنهادهای تأمین و قیمت" crumbs={[["پنل", "/portal"], ["پیشنهاد قیمت"]]} />
      <Panel>
        <div className="border-b border-taupe/30 p-4"><Tabs label="وضعیت پیشنهاد" value={t} onChange={setT} items={[{ id: "all", label: "همه", count: m.quotes.length }, { id: "pending", label: "در انتظار تصمیم", count: c("pending") }, { id: "approved", label: "تأیید شده", count: c("approved") }, { id: "rejected", label: "رد شده", count: c("rejected") }]} /></div>
        {list.length ? (
          <table className="data-table stack">
            <thead><tr><th>شماره</th><th>کالا</th><th>مقدار</th><th>مبلغ کل</th><th>اعتبار تا</th><th>وضعیت</th><th /></tr></thead>
            <tbody>{list.map((q) => <tr key={q.id}><td data-label="شماره" className="font-bold"><span className="ltr">{q.id}</span></td><td data-label="کالا" className="max-w-[240px]">{q.product}</td><td data-label="مقدار">{fa(q.qty.toLocaleString("en"))} {q.unit}</td><td data-label="مبلغ کل" className="font-semibold">{money(quoteTotal(q), q.currency)}</td><td data-label="اعتبار تا">{q.expiry}</td><td data-label="وضعیت"><QBadge s={q.status} /></td><td><Link href={`/portal/quotations/${q.id}`} className="btn btn-ghost btn-sm">مشاهده</Link></td></tr>)}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="پیشنهادی با این وضعیت وجود ندارد" /></div>}
      </Panel>
    </>
  );
}
