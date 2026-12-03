"use client";
import Link from "next/link";
import { PageHead, Panel } from "@/components/dash";
import { Badge } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { opportunities } from "@/data/content";
import { levelLabel } from "@/data/ops";

export default function AdminOpps() {
  const { oppPublished, toggleOpp, toast, inquired } = useDemo();
  return (
    <>
      <PageHead title="مدیریت فرصت‌های تجاری" crumbs={[["مدیریت", "/admin"], ["فرصت‌ها"]]} />
      <Panel>
        <table className="data-table stack">
          <thead><tr><th>فرصت</th><th>بازار</th><th>نوع</th><th>سطح دسترسی</th><th>مهلت</th><th>استعلام (این نشست)</th><th>انتشار</th></tr></thead>
          <tbody>{opportunities.map((o) => { const on = oppPublished[o.slug] !== false; return (
            <tr key={o.slug}>
              <td data-label="فرصت" className="max-w-[300px] font-semibold"><Link href={`/opportunities/${o.slug}`} className="hover:underline">{o.title}</Link></td>
              <td data-label="بازار">{o.market}</td><td data-label="نوع">{o.kind}</td>
              <td data-label="سطح دسترسی"><Badge tone={o.level === "all" ? "neutral" : "dark"} dot={false}>{o.level === "all" ? "همه" : levelLabel[o.level]}</Badge></td>
              <td data-label="مهلت">{o.deadline}</td>
              <td data-label="استعلام (این نشست)">{inquired.includes(o.slug) ? <Badge tone="sage">دریافت شد</Badge> : "—"}</td>
              <td data-label="انتشار"><button role="switch" aria-checked={on} aria-label={`انتشار ${o.title}`} onClick={() => { toggleOpp(o.slug); toast(on ? "فرصت از نمایش خارج شد." : "فرصت منتشر شد.", "info"); }} className={`relative h-6 w-11 rounded-full transition ${on ? "bg-sage" : "bg-taupe/60"}`}><i className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? "start-0.5" : "start-[22px]"}`} /></button></td>
            </tr>); })}</tbody>
        </table>
      </Panel>
    </>
  );
}
