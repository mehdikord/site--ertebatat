"use client";
import Link from "next/link";
import { PageHead, Panel } from "@/components/dash";
import { IBadge } from "@/components/badges";
import { SortTh, useSorted } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { getMember, invoiceTotal } from "@/data/ops";
import { money } from "@/lib/format";

export default function AdminInvoices() {
  const { invoices, markInvoicePaid, toast } = useDemo();
  const s = useSorted(invoices, { id: (i) => i.id, issued: (i) => i.issued, total: (i) => invoiceTotal(i), status: (i) => i.status });
  return (
    <>
      <PageHead title="مدیریت فاکتورها" crumbs={[["مدیریت", "/admin"], ["فاکتورها"]]} />
      <Panel>
        <table className="data-table stack">
          <thead><tr><SortTh k="id" label="شماره" s={s} /><th>نوع</th><th>مشتری</th><th>سفارش</th><SortTh k="issued" label="صدور" s={s} /><SortTh k="total" label="مبلغ" s={s} /><SortTh k="status" label="وضعیت" s={s} /><th /></tr></thead>
          <tbody>{s.sorted.map((i) => <tr key={i.id}>
            <td data-label="شماره" className="font-bold"><span className="ltr">{i.id}</span></td>
            <td data-label="نوع">{i.type === "invoice" ? "فاکتور" : "پیش‌فاکتور"}</td>
            <td data-label="مشتری" className="max-w-[170px] text-xs">{getMember(i.customerId)?.company}</td>
            <td data-label="سفارش"><Link href={`/admin/orders/${i.orderId}`} className="ltr text-bronze-deep underline">{i.orderId}</Link></td>
            <td data-label="صدور">{i.issued}</td><td data-label="مبلغ" className="font-semibold">{money(invoiceTotal(i), i.currency)}</td>
            <td data-label="وضعیت"><IBadge s={i.status} /></td>
            <td><div className="flex gap-2"><Link href={`/admin/invoices/${i.id}`} className="btn btn-ghost btn-sm">مشاهده</Link>{i.status !== "paid" && <button className="btn btn-sage btn-sm" onClick={() => { markInvoicePaid(i.id); toast(`${i.id} به‌صورت نمایشی تسویه شد.`); }}>ثبت پرداخت</button>}</div></td>
          </tr>)}</tbody>
        </table>
      </Panel>
    </>
  );
}
