"use client";
import Link from "next/link";
import { useState } from "react";
import { FileSearch, FileText, PackageCheck, CheckCircle2, Receipt, Gem, ArrowLeft, Bell } from "lucide-react";
import { Kpi, Panel, PageHead } from "@/components/dash";
import { StageBadge, QBadge, OBadge } from "@/components/badges";
import { Tabs, Badge } from "@/components/ui";
import { Donut, BarChart } from "@/components/charts";
import { useMine } from "@/lib/hooks";
import { fa, money, quoteMoney } from "./_helpers";
import { levelLabel, getMember, quoteTotal, stages } from "@/data/ops";

export default function Dashboard() {
  const m = useMine();
  const [tab, setTab] = useState<"req" | "qt" | "ord">("req");
  const member = getMember(m.memberId ?? "");
  const active = m.requests.filter((r) => r.stage < 7).length;
  const pending = m.quotes.filter((q) => q.status === "pending");
  const ongoing = m.orders.filter((o) => o.status !== "delivered").length;
  const done = m.orders.filter((o) => o.status === "delivered").length;
  const unpaid = m.invoices.filter((i) => i.status !== "paid").length;
  const unread = m.notices.filter((n) => !n.read);
  return (
    <>
      <PageHead title={`سلام، ${member?.name ?? ""}`} desc={`${member?.company} — حساب نمایشی`} crumbs={[["وب‌سایت", "/"], ["پنل مشتری"]]} actions={<Link href="/sourcing-request" className="btn btn-primary btn-sm">ثبت درخواست جدید</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <Kpi icon={FileSearch} label="درخواست‌های فعال" value={fa(active)} />
        <Kpi icon={FileText} label="پیشنهادهای در انتظار" value={fa(pending.length)} tone="clay" hint={pending.length ? "نیازمند تصمیم شما" : undefined} />
        <Kpi icon={PackageCheck} label="سفارش‌های جاری" value={fa(ongoing)} tone="dark" />
        <Kpi icon={CheckCircle2} label="سفارش‌های تکمیل‌شده" value={fa(done)} tone="sage" />
        <Kpi icon={Receipt} label="فاکتور باز / کل" value={`${fa(unpaid)} / ${fa(m.invoices.length)}`} />
        <Kpi icon={Gem} label="سطح عضویت" value={levelLabel[m.role as "standard"]} tone="dark" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="فعالیت‌های اخیر" action={<Tabs label="نوع فعالیت" value={tab} onChange={setTab} items={[{ id: "req", label: "درخواست‌ها", count: m.requests.length }, { id: "qt", label: "پیشنهادها", count: m.quotes.length }, { id: "ord", label: "سفارش‌ها", count: m.orders.length }]} />}>
          <ul className="divide-y divide-taupe/30">
            {tab === "req" && m.requests.slice(0, 6).map((r) => <li key={r.id}><Link href={`/portal/requests/${r.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 hover:bg-champagne/40"><span className="ltr w-32 text-sm font-bold">{r.id}</span><span className="min-w-0 flex-1 truncate text-sm">{r.product}</span><StageBadge stage={r.stage} /></Link></li>)}
            {tab === "qt" && m.quotes.slice(0, 6).map((q) => <li key={q.id}><Link href={`/portal/quotations/${q.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 hover:bg-champagne/40"><span className="ltr w-32 text-sm font-bold">{q.id}</span><span className="min-w-0 flex-1 truncate text-sm">{q.product}</span><span className="text-sm">{money(quoteTotal(q), q.currency)}</span><QBadge s={q.status} /></Link></li>)}
            {tab === "ord" && m.orders.slice(0, 6).map((o) => <li key={o.id}><Link href={`/portal/orders/${o.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 hover:bg-champagne/40"><span className="ltr w-32 text-sm font-bold">{o.id}</span><span className="min-w-0 flex-1 truncate text-sm">{o.product}</span><OBadge s={o.status} /></Link></li>)}
            {((tab === "req" && !m.requests.length) || (tab === "qt" && !m.quotes.length) || (tab === "ord" && !m.orders.length)) && <li className="p-8 text-center text-sm text-muted">موردی برای نمایش وجود ندارد.</li>}
          </ul>
        </Panel>
        <Panel title="اعلان‌های اخیر" action={<Link href="/portal/notifications" className="text-sm font-semibold text-bronze-deep">همه</Link>}>
          <ul className="divide-y divide-taupe/30">
            {m.notices.slice(0, 4).map((n) => <li key={n.id}><Link href={n.href} className="flex gap-3 px-5 py-3.5 hover:bg-champagne/40"><Bell size={16} className={`mt-1 shrink-0 ${n.read ? "text-taupe" : "text-bronze"}`} /><span><span className={`block text-sm ${n.read ? "" : "font-bold"}`}>{n.title}</span><span className="text-xs text-muted">{n.date}</span></span></Link></li>)}
          </ul>
          <p className="border-t border-taupe/30 px-5 py-3 text-xs text-muted">{fa(unread.length)} اعلان خوانده‌نشده</p>
        </Panel>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="وضعیت سفارش‌ها"><div className="p-5"><Donut center="سفارش" items={[{ label: "در حال آماده‌سازی", value: m.orders.filter((o) => o.status === "preparing").length }, { label: "در حال ارسال", value: m.orders.filter((o) => o.status === "shipping").length }, { label: "تحویل‌شده", value: done }].filter((i) => i.value)} />{!m.orders.length && <p className="text-sm text-muted">هنوز سفارشی ثبت نشده است.</p>}</div></Panel>
        <Panel title="درخواست‌ها بر اساس مرحله"><div className="p-5"><BarChart unit="درخواست" items={stages.map((s, i) => ({ label: s.title, value: m.requests.filter((r) => r.stage === i).length })).filter((x) => x.value)} />{!m.requests.length && <p className="text-sm text-muted">درخواستی ثبت نشده است.</p>}</div></Panel>
      </div>
      {pending.length > 0 && (
        <Link href={`/portal/quotations/${pending[0].id}`} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-charcoal p-6 text-soft transition hover:bg-black">
          <div><Badge tone="bronze">در انتظار تصمیم شما</Badge><p className="mt-2 font-bold">{pending[0].product}</p><p className="text-sm text-sand">{quoteMoney(pending[0])} — اعتبار تا {pending[0].expiry}</p></div><span className="flex items-center gap-2 font-semibold text-bronze">بررسی پیشنهاد <ArrowLeft size={16} /></span>
        </Link>
      )}
    </>
  );
}
