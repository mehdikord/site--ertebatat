"use client";
import { PageHead, Panel } from "@/components/dash";
import { LineChart, BarChart, Donut, ColumnChart } from "@/components/charts";
import { toUsd } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { catName } from "@/data/catalog";
import { invoiceTotal, levelLabel, oStatusLabel, qStatusLabel, quoteTotal, type OStatus, type QStatus, type Level } from "@/data/ops";
import { fa, monthNames, monthOf, num, trendMonths, yearMonth } from "@/lib/format";

export default function Analytics() {
  const s = useDemo();
  const label = trendMonths.map((m) => monthNames[monthOf(m + "/01")]);
  const trend = trendMonths.map((m) => s.requests.filter((r) => yearMonth(r.date) === m).length);
  const cats = [...new Set(s.requests.map((r) => r.category))].map((c) => ({ label: catName(c), value: s.requests.filter((r) => r.category === c).length }));
  const countries = [...new Set(s.requests.map((r) => r.origin))].map((c) => ({ label: c, value: s.requests.filter((r) => r.origin === c).length }));
  const ord = (Object.keys(oStatusLabel) as OStatus[]).map((k) => ({ label: oStatusLabel[k], value: s.orders.filter((o) => o.status === k).length }));
  const mem = (Object.keys(levelLabel) as Level[]).map((k) => ({ label: levelLabel[k], value: s.members.filter((m) => m.level === k).length }));
  const qs = (Object.keys(qStatusLabel) as QStatus[]).filter((k) => k !== "draft").map((k) => ({ label: qStatusLabel[k], value: s.quotes.filter((q) => q.status === k).length }));
  const rev = trendMonths.map((m) => ({ label: monthNames[monthOf(m + "/01")], value: Math.round(s.invoices.filter((i) => yearMonth(i.issued) === m && i.status === "paid").reduce((x, i) => x + toUsd(invoiceTotal(i), i.currency), 0)) }));
  const quoteValue = Math.round(s.quotes.filter((q) => q.status === "approved").reduce((x, q) => x + toUsd(quoteTotal(q), q.currency), 0));
  const pendingValue = Math.round(s.quotes.filter((q) => q.status === "pending").reduce((x, q) => x + toUsd(quoteTotal(q), q.currency), 0));
  return (
    <>
      <PageHead title="گزارش‌ها و تحلیل مدیریتی" desc="تمام نمودارها از داده‌های فرضی همین نمایش محاسبه می‌شوند و نتیجه واقعی کسب‌وکار نیستند." crumbs={[["مدیریت", "/admin"], ["گزارش‌ها"]]} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="روند ثبت درخواست‌ها"><div className="p-5"><LineChart data={trend} labels={label} unit="درخواست" /><p className="mt-2 text-xs text-muted">مجموع: {fa(trend.reduce((a, b) => a + b, 0))} درخواست در پنج ماه (واحد: ماه شمسی).</p></div></Panel>
        <Panel title="درآمد نمایشی فاکتورهای پرداخت‌شده (معادل دلار)"><div className="p-5"><ColumnChart items={rev} unit="دلار" fmt={(n) => num(n)} /><p className="mt-2 text-xs text-muted">بر اساس ماه صدور؛ تبدیل ارز با نرخ فرضی ۳٫۶۷ درهم و ۷٫۲ یوان به ازای هر دلار.</p></div></Panel>
        <Panel title="توزیع دسته محصولات (درخواست‌ها)"><div className="p-5"><Donut items={cats} center="درخواست" /></div></Panel>
        <Panel title="توزیع مبدأ تأمین"><div className="p-5"><BarChart items={countries} unit="درخواست" /></div></Panel>
        <Panel title="وضعیت سفارش‌ها"><div className="p-5"><Donut items={ord} center="سفارش" /></div></Panel>
        <Panel title="اعضا بر اساس سطح همکاری"><div className="p-5"><Donut items={mem} center="عضو" /></div></Panel>
        <Panel title="خلاصه پیشنهادهای قیمت">
          <div className="grid gap-6 p-5 sm:grid-cols-2"><Donut items={qs} center="پیشنهاد" /><dl className="space-y-4 text-sm"><div><dt className="text-muted">ارزش پیشنهادهای تأییدشده</dt><dd className="text-2xl font-extrabold">${num(quoteValue)}</dd></div><div><dt className="text-muted">ارزش پیشنهادهای در انتظار</dt><dd className="text-2xl font-extrabold text-bronze-deep">${num(pendingValue)}</dd></div></dl></div>
        </Panel>
        <Panel title="نرخ تبدیل درخواست به سفارش"><div className="p-5"><BarChart unit="٪" items={[{ label: "درخواست‌های دارای سفارش", value: Math.round((s.orders.length / s.requests.length) * 100) }, { label: "درخواست‌های دارای پیشنهاد", value: Math.round((new Set(s.quotes.map((q) => q.requestId)).size / s.requests.length) * 100) }, { label: "سفارش‌های تحویل‌شده", value: Math.round((s.orders.filter((o) => o.status === "delivered").length / s.orders.length) * 100) }]} /></div></Panel>
      </div>
    </>
  );
}
