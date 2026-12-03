"use client";
import Link from "next/link";
import { Users, Handshake, FileSearch, FileText, PackageCheck, Landmark } from "lucide-react";
import { Kpi, Panel, PageHead } from "@/components/dash";
import { LineChart, BarChart } from "@/components/charts";
import { StageBadge, QBadge } from "@/components/badges";
import { toUsd } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { getMember, orderTotal, quoteTotal } from "@/data/ops";
import { fa, monthNames, monthOf, num, yearMonth, trendMonths } from "@/lib/format";

export default function AdminHome() {
  const s = useDemo();
  const partners = s.members.filter((m) => m.level !== "standard" && m.status === "فعال").length;
  const pendingReq = s.requests.filter((r) => r.stage <= 2).length;
  const awaiting = s.quotes.filter((q) => q.status === "pending").length;
  const active = s.orders.filter((o) => o.status !== "delivered").length;
  const volume = s.orders.reduce((sum, o) => sum + toUsd(orderTotal(o), o.currency), 0);
  const trend = trendMonths.map((m) => s.requests.filter((r) => yearMonth(r.date) === m).length);
  const spec = ["امیر حسینی", "ندا کیانی", "رضا مهرابی"].map((n) => ({ label: n, value: s.requests.filter((r) => r.specialist === n && r.stage < 7).length }));
  const activity = [
    ...s.requests.slice(0, 4).map((r) => ({ d: r.date, t: `درخواست جدید ${r.id} از ${getMember(r.customerId)?.company}`, href: `/admin/requests` })),
    ...s.quotes.filter((q) => q.status === "pending").slice(0, 2).map((q) => ({ d: q.issued, t: `پیشنهاد ${q.id} در انتظار تصمیم مشتری`, href: "/admin/quotations" })),
    ...s.orders.filter((o) => o.status === "shipping").slice(0, 2).map((o) => ({ d: o.created, t: `سفارش ${o.id} در مسیر ارسال`, href: `/admin/orders/${o.id}` })),
  ].sort((a, b) => b.d.localeCompare(a.d, "fa")).slice(0, 7);
  return (
    <>
      <PageHead title="داشبورد مدیریت" desc="تمام آمارها از همین مجموعه داده فرضی محاسبه می‌شوند." crumbs={[["مدیریت", "/admin"], ["نمای کلی"]]} actions={<Link href="/admin/analytics" className="btn btn-dark btn-sm">گزارش‌های تحلیلی</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <Kpi icon={Users} label="مشتریان نمونه" value={fa(s.members.length)} />
        <Kpi icon={Handshake} label="شرکای فعال" value={fa(partners)} tone="sage" />
        <Kpi icon={FileSearch} label="استعلام در انتظار" value={fa(pendingReq)} tone="clay" />
        <Kpi icon={FileText} label="پیشنهاد در انتظار" value={fa(awaiting)} tone="dark" />
        <Kpi icon={PackageCheck} label="سفارش فعال" value={fa(active)} />
        <Kpi icon={Landmark} label="حجم تجارت نمایشی" value={`$${num(Math.round(volume / 1000))}K`} hint="معادل دلاری، نمونه" tone="dark" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="روند درخواست‌ها (به تفکیک ماه)"><div className="p-5"><LineChart data={trend} labels={trendMonths.map((m) => monthNames[monthOf(m + "/01")])} unit="درخواست" /></div></Panel>
        <Panel title="بار کاری کارشناسان (درخواست باز)"><div className="p-5"><BarChart items={spec} unit="درخواست" /></div></Panel>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="فعالیت‌های اخیر"><ul className="divide-y divide-taupe/30">{activity.map((a, i) => <li key={i}><Link href={a.href} className="flex items-center gap-4 px-5 py-3.5 text-sm hover:bg-champagne/40"><span className="w-24 shrink-0 text-xs text-muted">{a.d}</span><span>{a.t}</span></Link></li>)}</ul></Panel>
        <Panel title="درخواست‌های نیازمند اقدام" action={<Link className="text-sm font-semibold text-bronze-deep" href="/admin/requests">مدیریت</Link>}>
          <ul className="divide-y divide-taupe/30">{s.requests.filter((r) => r.stage <= 2).slice(0, 5).map((r) => <li key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"><span className="ltr w-32 font-bold">{r.id}</span><span className="min-w-0 flex-1 truncate">{r.product}</span><StageBadge stage={r.stage} /></li>)}</ul>
          <ul className="border-t border-taupe/30">{s.quotes.filter((q) => q.status === "pending").slice(0, 2).map((q) => <li key={q.id} className="flex items-center justify-between px-5 py-3 text-sm"><span className="ltr font-bold">{q.id}</span><span>{num(Math.round(toUsd(quoteTotal(q), q.currency)))} دلار</span><QBadge s={q.status} /></li>)}</ul>
        </Panel>
      </div>
    </>
  );
}
