"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { Badge, priorityTone, EmptyState } from "@/components/ui";
import { SortTh, useSorted } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { getMember, specialists, stages } from "@/data/ops";
import { fa } from "@/lib/format";

export default function AdminRequests() {
  const { requests, patchRequest, toast } = useDemo();
  const [q, setQ] = useState(""); const [st, setSt] = useState(""); const [pr, setPr] = useState("");
  const filtered = useMemo(() => requests.filter((r) => (!st || r.stage === +st) && (!pr || r.priority === pr) && (!q || [r.id, r.product, getMember(r.customerId)?.company ?? "", getMember(r.customerId)?.name ?? ""].some((x) => x.toLowerCase().includes(q.toLowerCase())))), [requests, q, st, pr]);
  const rank = { فوری: 3, بالا: 2, عادی: 1 } as const;
  const s = useSorted(filtered, { id: (r) => r.id, date: (r) => r.date, qty: (r) => r.qty, priority: (r) => rank[r.priority], stage: (r) => r.stage });
  return (
    <>
      <PageHead title="مدیریت درخواست‌های تأمین" crumbs={[["مدیریت", "/admin"], ["درخواست‌ها"]]} />
      <Panel>
        <div className="flex flex-wrap gap-3 border-b border-taupe/30 p-4">
          <div className="relative min-w-[220px] flex-1"><label htmlFor="aq" className="sr-only">جست‌وجو</label><Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" /><input id="aq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="شماره، مشتری یا کالا" className="field !min-h-[42px] !ps-9" /></div>
          <label className="sr-only" htmlFor="as">وضعیت</label><select id="as" value={st} onChange={(e) => setSt(e.target.value)} className="field !min-h-[42px] sm:w-52"><option value="">همه وضعیت‌ها</option>{stages.map((x, i) => <option key={x.title} value={i}>{x.title}</option>)}</select>
          <label className="sr-only" htmlFor="ap">اولویت</label><select id="ap" value={pr} onChange={(e) => setPr(e.target.value)} className="field !min-h-[42px] sm:w-40"><option value="">همه اولویت‌ها</option><option>عادی</option><option>بالا</option><option>فوری</option></select>
        </div>
        <p className="px-5 pt-3 text-xs text-muted">{fa(filtered.length)} درخواست — برای تغییر وضعیت یا کارشناس از لیست‌های داخل جدول استفاده کنید.</p>
        {filtered.length ? (
          <table className="data-table stack">
            <thead><tr><SortTh k="id" label="شناسه" s={s} /><th>مشتری</th><th>کالا</th><th>کشور</th><SortTh k="qty" label="مقدار" s={s} /><SortTh k="date" label="تاریخ" s={s} /><SortTh k="priority" label="اولویت" s={s} /><SortTh k="stage" label="وضعیت" s={s} /><th>کارشناس</th></tr></thead>
            <tbody>{s.sorted.map((r) => <tr key={r.id}>
              <td data-label="شناسه" className="font-bold"><span className="ltr">{r.id}</span></td>
              <td data-label="مشتری" className="max-w-[170px] text-xs">{getMember(r.customerId)?.company}</td>
              <td data-label="کالا" className="max-w-[220px]">{r.product}</td>
              <td data-label="کشور">{r.origin}</td>
              <td data-label="مقدار">{fa(r.qty.toLocaleString("en"))} {r.unit}</td>
              <td data-label="تاریخ">{r.date}</td>
              <td data-label="اولویت"><Badge tone={priorityTone(r.priority)}>{r.priority}</Badge></td>
              <td data-label="وضعیت"><select aria-label={`وضعیت ${r.id}`} value={r.stage} onChange={(e) => { patchRequest(r.id, { stage: +e.target.value }); toast(`وضعیت ${r.id} به «${stages[+e.target.value].title}» تغییر کرد.`, "info"); }} className="field !min-h-[36px] !rounded-full !py-1 text-xs">{stages.map((x, i) => <option key={x.title} value={i}>{x.title}</option>)}</select></td>
              <td data-label="کارشناس"><select aria-label={`کارشناس ${r.id}`} value={r.specialist} onChange={(e) => { patchRequest(r.id, { specialist: e.target.value }); toast(`کارشناس ${r.id}: ${e.target.value}`, "info"); }} className="field !min-h-[36px] !rounded-full !py-1 text-xs">{specialists.map((x) => <option key={x}>{x}</option>)}</select></td>
            </tr>)}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="درخواستی با این فیلترها یافت نشد" /></div>}
      </Panel>
    </>
  );
}
