"use client";
import Link from "next/link";
import { useState } from "react";
import { PageHead, Panel } from "@/components/dash";
import { OBadge } from "@/components/badges";
import { Tabs, EmptyState } from "@/components/ui";
import { useMine } from "@/lib/hooks";
import { orderTotal, type OStatus } from "@/data/ops";
import { fa, money } from "@/lib/format";

export default function Orders() {
  const m = useMine();
  const [t, setT] = useState<"all" | OStatus>("all");
  const list = m.orders.filter((o) => t === "all" || o.status === t);
  return (
    <>
      <PageHead title="سفارش‌های من" crumbs={[["پنل", "/portal"], ["سفارش‌ها"]]} />
      <Panel>
        <div className="border-b border-taupe/30 p-4"><Tabs label="وضعیت سفارش" value={t} onChange={setT} items={[{ id: "all", label: "همه", count: m.orders.length }, { id: "preparing", label: "آماده‌سازی" }, { id: "shipping", label: "در حال ارسال" }, { id: "delivered", label: "تحویل‌شده" }]} /></div>
        {list.length ? (
          <table className="data-table stack">
            <thead><tr><th>سفارش</th><th>کالا</th><th>مقدار</th><th>مسیر</th><th>ارزش کل</th><th>وضعیت</th><th /></tr></thead>
            <tbody>{list.map((o) => <tr key={o.id}><td data-label="سفارش" className="font-bold"><span className="ltr">{o.id}</span></td><td data-label="کالا" className="max-w-[220px]">{o.product}</td><td data-label="مقدار">{fa(o.qty.toLocaleString("en"))} {o.unit}</td><td data-label="مسیر" className="text-xs">{o.route}</td><td data-label="ارزش کل" className="font-semibold">{money(orderTotal(o), o.currency)}</td><td data-label="وضعیت"><OBadge s={o.status} /></td><td><Link href={`/portal/orders/${o.id}`} className="btn btn-ghost btn-sm">پیگیری</Link></td></tr>)}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="سفارشی در این وضعیت وجود ندارد" /></div>}
      </Panel>
    </>
  );
}
