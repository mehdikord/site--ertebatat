"use client";
import Link from "next/link";
import { useState } from "react";
import { PageHead, Panel } from "@/components/dash";
import { IBadge } from "@/components/badges";
import { Tabs, EmptyState } from "@/components/ui";
import { useMine } from "@/lib/hooks";
import { invoiceTotal } from "@/data/ops";
import { money } from "@/lib/format";

export default function Invoices() {
  const m = useMine();
  const [t, setT] = useState<"all" | "invoice" | "proforma">("all");
  const list = m.invoices.filter((i) => t === "all" || i.type === t);
  return (
    <>
      <PageHead title="فاکتورها و پیش‌فاکتورها" crumbs={[["پنل", "/portal"], ["فاکتورها"]]} />
      <Panel>
        <div className="border-b border-taupe/30 p-4"><Tabs label="نوع سند" value={t} onChange={setT} items={[{ id: "all", label: "همه", count: m.invoices.length }, { id: "invoice", label: "فاکتور" }, { id: "proforma", label: "پیش‌فاکتور" }]} /></div>
        {list.length ? (
          <table className="data-table stack">
            <thead><tr><th>شماره</th><th>نوع</th><th>سفارش</th><th>تاریخ صدور</th><th>مبلغ</th><th>وضعیت</th><th /></tr></thead>
            <tbody>{list.map((i) => <tr key={i.id}><td data-label="شماره" className="font-bold"><span className="ltr">{i.id}</span></td><td data-label="نوع">{i.type === "invoice" ? "فاکتور" : "پیش‌فاکتور"}</td><td data-label="سفارش"><Link className="ltr text-bronze-deep underline" href={`/portal/orders/${i.orderId}`}>{i.orderId}</Link></td><td data-label="تاریخ صدور">{i.issued}</td><td data-label="مبلغ" className="font-semibold">{money(invoiceTotal(i), i.currency)}</td><td data-label="وضعیت"><IBadge s={i.status} /></td><td><Link href={`/portal/invoices/${i.id}`} className="btn btn-ghost btn-sm">مشاهده</Link></td></tr>)}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="سندی یافت نشد" /></div>}
      </Panel>
    </>
  );
}
