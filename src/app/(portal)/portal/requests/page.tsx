"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { StageBadge } from "@/components/badges";
import { EmptyState } from "@/components/ui";
import { useMine } from "@/lib/hooks";
import { fa } from "@/lib/format";
import { stages } from "@/data/ops";

export default function MyRequests() {
  const m = useMine();
  const [q, setQ] = useState(""); const [st, setSt] = useState("");
  const list = useMemo(() => m.requests.filter((r) => (!st || r.stage === +st) && (!q || r.product.includes(q) || r.id.toLowerCase().includes(q.toLowerCase()))), [m.requests, q, st]);
  return (
    <>
      <PageHead title="درخواست‌های من" crumbs={[["پنل", "/portal"], ["درخواست‌های من"]]} actions={<Link href="/sourcing-request" className="btn btn-primary btn-sm">درخواست جدید</Link>} />
      <Panel>
        <div className="flex flex-wrap gap-3 border-b border-taupe/30 p-4">
          <div className="relative min-w-[200px] flex-1"><label htmlFor="rq" className="sr-only">جست‌وجو</label><Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" /><input id="rq" className="field !min-h-[42px] !ps-9" placeholder="جست‌وجوی شماره یا کالا" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <label className="sr-only" htmlFor="rs">وضعیت</label>
          <select id="rs" className="field !min-h-[42px] sm:w-56" value={st} onChange={(e) => setSt(e.target.value)}><option value="">همه وضعیت‌ها</option>{stages.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}</select>
        </div>
        {list.length ? (
          <table className="data-table stack">
            <thead><tr><th>شماره</th><th>کالا</th><th>تاریخ ثبت</th><th>مقدار</th><th>مبدأ</th><th>وضعیت</th><th><span className="sr-only">جزئیات</span></th></tr></thead>
            <tbody>{list.map((r) => (
              <tr key={r.id}>
                <td data-label="شماره" className="font-bold"><span className="ltr">{r.id}</span></td>
                <td data-label="کالا" className="max-w-[260px]">{r.product}</td>
                <td data-label="تاریخ ثبت">{r.date}</td>
                <td data-label="مقدار">{fa(r.qty.toLocaleString("en"))} {r.unit}</td>
                <td data-label="مبدأ">{r.origin}</td>
                <td data-label="وضعیت"><StageBadge stage={r.stage} /></td>
                <td><Link href={`/portal/requests/${r.id}`} className="btn btn-ghost btn-sm">جزئیات و پیگیری</Link></td>
              </tr>))}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="درخواستی یافت نشد" desc="فیلترها را تغییر دهید یا درخواست جدید ثبت کنید." /></div>}
      </Panel>
    </>
  );
}
