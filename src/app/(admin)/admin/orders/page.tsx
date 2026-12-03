"use client";
import Link from "next/link";
import { PageHead, Panel } from "@/components/dash";
import { OBadge } from "@/components/badges";
import { SortTh, useSorted } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { getMember, oStatusLabel, orderTotal, type OStatus } from "@/data/ops";
import { fa, money } from "@/lib/format";

export default function AdminOrders() {
  const { orders, setOrderStatus, toast } = useDemo();
  const s = useSorted(orders, { id: (o) => o.id, created: (o) => o.created, eta: (o) => o.eta, total: (o) => orderTotal(o), status: (o) => o.status });
  return (
    <>
      <PageHead title="مدیریت سفارش‌ها" crumbs={[["مدیریت", "/admin"], ["سفارش‌ها"]]} />
      <Panel>
        <table className="data-table stack">
          <thead><tr><SortTh k="id" label="سفارش" s={s} /><th>مشتری</th><th>کالا</th><SortTh k="created" label="ثبت" s={s} /><SortTh k="eta" label="تحویل تقریبی" s={s} /><SortTh k="total" label="ارزش" s={s} /><SortTh k="status" label="وضعیت" s={s} /><th /></tr></thead>
          <tbody>{s.sorted.map((o) => <tr key={o.id}>
            <td data-label="سفارش" className="font-bold"><span className="ltr">{o.id}</span></td>
            <td data-label="مشتری" className="max-w-[160px] text-xs">{getMember(o.customerId)?.company}</td>
            <td data-label="کالا" className="max-w-[200px]">{o.product} <span className="text-xs text-muted">({fa(o.qty.toLocaleString("en"))} {o.unit})</span></td>
            <td data-label="ثبت">{o.created}</td><td data-label="تحویل تقریبی">{o.eta}</td>
            <td data-label="ارزش" className="font-semibold">{money(orderTotal(o), o.currency)}</td>
            <td data-label="وضعیت"><div className="flex items-center gap-2"><OBadge s={o.status} /><select aria-label={`تغییر وضعیت ${o.id}`} value={o.status} onChange={(e) => { setOrderStatus(o.id, e.target.value as OStatus); toast(`وضعیت ${o.id}: ${oStatusLabel[e.target.value as OStatus]}`, "info"); }} className="field !min-h-[34px] !w-28 !rounded-full !py-0.5 text-xs">{(Object.keys(oStatusLabel) as OStatus[]).map((k) => <option key={k} value={k}>{oStatusLabel[k]}</option>)}</select></div></td>
            <td><Link href={`/admin/orders/${o.id}`} className="btn btn-ghost btn-sm">جزئیات</Link></td>
          </tr>)}</tbody>
        </table>
      </Panel>
    </>
  );
}
