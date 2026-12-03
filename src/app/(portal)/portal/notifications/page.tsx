"use client";
import Link from "next/link";
import { useState } from "react";
import { FileSearch, FileText, PackageCheck, Receipt, Sparkles, CheckCheck } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { Tabs, EmptyState } from "@/components/ui";
import { useMine } from "@/lib/hooks";

const icons = { request: FileSearch, quotation: FileText, order: PackageCheck, invoice: Receipt, opportunity: Sparkles };
const labels = { request: "درخواست", quotation: "پیشنهاد", order: "سفارش", invoice: "فاکتور", opportunity: "فرصت" };
export default function Notifications() {
  const m = useMine();
  const [t, setT] = useState<"all" | "unread">("all");
  const list = m.notices.filter((n) => t === "all" || !n.read);
  return (
    <>
      <PageHead title="اعلان‌ها" crumbs={[["پنل", "/portal"], ["اعلان‌ها"]]} actions={<button className="btn btn-ghost btn-sm" onClick={() => { m.markAllRead(); m.toast("همه اعلان‌ها خوانده شد.", "info"); }}><CheckCheck size={15} />خواندن همه</button>} />
      <Panel>
        <div className="border-b border-taupe/30 p-4"><Tabs label="فیلتر اعلان" value={t} onChange={setT} items={[{ id: "all", label: "همه", count: m.notices.length }, { id: "unread", label: "خوانده‌نشده", count: m.notices.filter((n) => !n.read).length }]} /></div>
        {list.length ? <ul className="divide-y divide-taupe/30">{list.map((n) => { const Icon = icons[n.type]; return (
          <li key={n.id} className={`flex items-start gap-4 px-5 py-4 ${n.read ? "" : "bg-bronze/[0.06]"}`}>
            <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-champagne text-bronze-deep"><Icon size={18} /></span>
            <div className="min-w-0 flex-1"><p className={n.read ? "font-medium" : "font-bold"}>{n.title}{!n.read && <i className="ms-2 inline-block h-2 w-2 rounded-full bg-clay align-middle" aria-label="خوانده‌نشده" />}</p><p className="mt-0.5 text-sm text-muted">{n.body}</p><p className="mt-1 text-xs text-taupe">{labels[n.type]} • {n.date}</p></div>
            <div className="flex flex-col gap-2 sm:flex-row"><Link href={n.href} onClick={() => m.markRead(n.id)} className="btn btn-ghost btn-sm">مشاهده</Link>{!n.read && <button className="btn btn-sm text-muted hover:text-ink" onClick={() => m.markRead(n.id)}>خوانده شد</button>}</div>
          </li>); })}</ul> : <div className="p-6"><EmptyState title="اعلانی وجود ندارد" /></div>}
      </Panel>
    </>
  );
}
