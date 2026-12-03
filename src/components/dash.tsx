"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Bell, LayoutDashboard, FileSearch, FileText, PackageCheck, Receipt, Gem, Sparkles, UserCog, Users, Boxes, BarChart3, Menu, X, LogOut, Home, Plus, Layers3, Check, type LucideIcon } from "lucide-react";
import { Logo, Breadcrumbs, DemoNote, Badge, type Crumb } from "./ui";
import { useDemo, type Role } from "@/lib/store";
import { getMember, levelLabel, stages } from "@/data/ops";
import { addDays, fa } from "@/lib/format";

type NavItem = { href: string; label: string; icon: LucideIcon; exact?: boolean };
const portalNav: NavItem[] = [
  { href: "/portal", label: "داشبورد", icon: LayoutDashboard, exact: true },
  { href: "/portal/requests", label: "درخواست‌های من", icon: FileSearch },
  { href: "/portal/quotations", label: "پیشنهاد قیمت", icon: FileText },
  { href: "/portal/orders", label: "سفارش‌ها", icon: PackageCheck },
  { href: "/portal/invoices", label: "فاکتورها", icon: Receipt },
  { href: "/portal/levels", label: "سطوح همکاری", icon: Gem },
  { href: "/portal/opportunities", label: "فرصت‌های اختصاصی", icon: Sparkles },
  { href: "/portal/notifications", label: "اعلان‌ها", icon: Bell },
  { href: "/portal/profile", label: "پروفایل", icon: UserCog },
];
const adminNav: NavItem[] = [
  { href: "/admin", label: "داشبورد مدیریت", icon: LayoutDashboard, exact: true },
  { href: "/admin/members", label: "مدیریت اعضا", icon: Users },
  { href: "/admin/requests", label: "درخواست‌ها", icon: FileSearch },
  { href: "/admin/quotations", label: "پیشنهادهای قیمت", icon: FileText },
  { href: "/admin/orders", label: "سفارش‌ها", icon: PackageCheck },
  { href: "/admin/invoices", label: "فاکتورها", icon: Receipt },
  { href: "/admin/products", label: "کاتالوگ", icon: Boxes },
  { href: "/admin/opportunities", label: "فرصت‌های تجاری", icon: Sparkles },
  { href: "/admin/levels", label: "سطوح همکاری", icon: Layers3 },
  { href: "/admin/analytics", label: "گزارش‌ها و تحلیل", icon: BarChart3 },
];

export function DashShell({ kind, children }: { kind: "portal" | "admin"; children: ReactNode }) {
  const { ready, role, memberId, notices, login, logout } = useDemo();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setOpen(false); }, [path]);
  const nav = kind === "admin" ? adminNav : portalNav;
  const member = memberId ? getMember(memberId) : null;
  const unread = useMemo(() => notices.filter((n) => !n.read && n.customerId === memberId).length, [notices, memberId]);
  const allowed = kind === "admin" ? role === "admin" : !!role && role !== "admin";

  if (!ready) return <div className="grid min-h-screen place-items-center text-muted">در حال بارگذاری…</div>;
  if (!allowed) {
    const options: [Role, string][] = kind === "admin" ? [["admin", "ورود به‌عنوان مدیر نمایشی"]] : [["standard", "مشتری عادی"], ["professional", "شریک حرفه‌ای"], ["strategic", "شریک ویژه"]];
    return (
      <div className="grid min-h-screen place-items-center bg-ivory p-6">
        <div className="card max-w-md p-8 text-center">
          <Logo />
          <h1 className="mt-6 text-xl font-bold">{kind === "admin" ? "این بخش ویژه مدیر نمایشی است" : "برای ادامه، یک نقش نمایشی انتخاب کنید"}</h1>
          <p className="mt-2 text-sm text-muted">بدون رمز عبور؛ فقط برای مشاهده داده‌های نمونه.</p>
          <div className="mt-6 grid gap-2">{options.map(([r, l]) => <button key={r} className="btn btn-dark" onClick={() => login(r)}>{l}</button>)}</div>
          <Link href="/" className="mt-4 inline-block text-sm text-muted underline">بازگشت به وب‌سایت</Link>
        </div>
      </div>
    );
  }
  const dark = kind === "admin";
  const sidebar = (
    <div className={`flex h-full flex-col ${dark ? "bg-espresso text-sand" : "bg-soft text-ink"}`}>
      <div className={`flex h-[72px] shrink-0 items-center px-5 ${dark ? "border-b border-white/10" : "border-b border-taupe/30"}`}><Link href="/" aria-label="بازگشت به وب‌سایت"><Logo light={dark} /></Link></div>
      <nav aria-label={dark ? "ناوبری مدیریت" : "ناوبری پنل مشتری"} className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((n) => {
          const on = n.exact ? path === n.href : path.startsWith(n.href);
          const Icon = n.icon;
          return (
            <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${on ? (dark ? "bg-bronze/25 text-white shadow-[inset_-3px_0_0_#A88765]" : "bg-champagne text-ink shadow-[inset_-3px_0_0_#A88765]") : dark ? "hover:bg-white/5" : "text-muted hover:bg-champagne/60 hover:text-ink"}`}>
              <Icon size={18} className={on ? "text-bronze" : ""} />{n.label}
              {n.href.endsWith("notifications") && unread > 0 && <span className="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-clay px-1 text-[0.68rem] text-white">{fa(unread)}</span>}
            </Link>
          );
        })}
      </nav>
      <div className={`space-y-2 p-3 ${dark ? "border-t border-white/10" : "border-t border-taupe/30"}`}>
        {!dark && <Link href="/sourcing-request" className="btn btn-primary btn-sm w-full"><Plus size={15} />درخواست جدید</Link>}
        <Link href="/" className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${dark ? "hover:bg-white/5" : "text-muted hover:bg-champagne/60"}`}><Home size={16} />وب‌سایت اصلی</Link>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-ivory lg:grid lg:grid-cols-[264px_1fr] print:block">
      <aside className="no-print sticky top-0 hidden h-screen border-e border-taupe/30 lg:block">{sidebar}</aside>
      {open && <div className="no-print fixed inset-0 z-[150] lg:hidden"><div className="absolute inset-0 bg-charcoal/50" onClick={() => setOpen(false)} /><div className="pop-in absolute inset-y-0 start-0 w-72 max-w-[85vw] shadow-2xl">{sidebar}</div></div>}
      <div className="min-w-0">
        <header className="no-print sticky top-0 z-40 flex h-[72px] items-center gap-3 border-b border-taupe/30 bg-ivory/90 px-4 backdrop-blur-xl md:px-8">
          <button className="rounded-full p-2 hover:bg-champagne lg:hidden" onClick={() => setOpen(!open)} aria-label="منوی داشبورد" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          <div className="hidden min-w-0 sm:block"><DemoNote>نسخه نمایشی — داده‌ها فرضی‌اند</DemoNote></div>
          <div className="ms-auto flex items-center gap-2 md:gap-3">
            {!dark && <button onClick={() => router.push("/portal/notifications")} className="relative rounded-full border border-taupe/40 p-2.5 hover:bg-champagne" aria-label={`اعلان‌ها${unread ? `، ${fa(unread)} خوانده‌نشده` : ""}`}><Bell size={18} />{unread > 0 && <i className="absolute end-1 top-1 h-2.5 w-2.5 rounded-full bg-clay" />}</button>}
            <div className="flex items-center gap-3 rounded-full border border-taupe/40 bg-soft py-1.5 pe-4 ps-1.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-charcoal text-sm font-bold text-ivory">{dark ? "AD" : member?.name.slice(0, 1)}</span>
              <span className="hidden text-start leading-tight sm:block"><span className="block text-sm font-bold">{dark ? "مدیر نمایشی" : member?.name}</span><span className="block text-[0.7rem] text-muted">{dark ? "Administrator" : `سطح ${levelLabel[role as "standard"]}`}</span></span>
            </div>
            <button onClick={() => { logout(); router.push("/login"); }} className="rounded-full border border-taupe/40 p-2.5 hover:bg-champagne" aria-label="خروج"><LogOut size={18} /></button>
          </div>
        </header>
        <main className="portal-main page-in px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}

export function PageHead({ title, crumbs, actions, desc }: { title: string; crumbs: Crumb[]; actions?: ReactNode; desc?: string }) {
  return (
    <div className="no-print mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><Breadcrumbs items={crumbs} /><h1 className="mt-3 text-2xl font-extrabold md:text-3xl">{title}</h1>{desc && <p className="mt-1 text-sm text-muted">{desc}</p>}</div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Kpi({ label, value, hint, icon: Icon, tone = "bronze" }: { label: string; value: ReactNode; hint?: string; icon: LucideIcon; tone?: "bronze" | "sage" | "dark" | "clay" }) {
  const t = { bronze: "bg-bronze/15 text-bronze-deep", sage: "bg-sage/20 text-sage-deep", dark: "bg-charcoal text-ivory", clay: "bg-clay/15 text-clay" }[tone];
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between"><span className={`grid h-11 w-11 place-items-center rounded-2xl ${t}`}><Icon size={20} /></span></div>
      <p className="mt-4 text-3xl font-extrabold">{value}</p>
      <p className="text-sm text-muted">{label}</p>
      {hint && <p className="mt-1 text-xs text-bronze-deep">{hint}</p>}
    </div>
  );
}

export function Panel({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card overflow-hidden ${className}`}>
      {title && <div className="flex items-center justify-between gap-3 border-b border-taupe/30 px-5 py-4"><h2 className="font-bold">{title}</h2>{action}</div>}
      {children}
    </section>
  );
}

export function StageTracker({ stage, date }: { stage: number; date: string }) {
  return (
    <ol className="relative space-y-0">
      {stages.map((s, i) => {
        const done = i < stage, cur = i === stage;
        return (
          <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
            {i < stages.length - 1 && <span aria-hidden className="absolute start-[15px] top-8 h-[calc(100%-2rem)] w-0.5 bg-taupe/40"><span className="block w-full origin-top bg-bronze transition-all duration-1000" style={{ height: done ? "100%" : "0%", transitionDelay: `${i * 160}ms` }} /></span>}
            <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition ${done ? "border-bronze bg-bronze text-white" : cur ? "border-charcoal bg-charcoal text-ivory ring-4 ring-bronze/25" : "border-taupe/60 bg-soft text-muted"}`}>{done ? <Check size={15} /> : fa(i + 1)}</span>
            <div className={done || cur ? "" : "opacity-55"}>
              <p className="flex flex-wrap items-center gap-2 font-bold">{s.title}{cur && <Badge tone="bronze">مرحله جاری</Badge>}</p>
              <p className="mt-0.5 text-sm text-muted">{s.desc}</p>
              {(done || cur) && <p className="mt-1 text-xs text-bronze-deep">{addDays(date, i * 3)} — {fa(9 + ((i * 3) % 8))}:{fa(["۱۵", "۴۰", "۰۵", "۳۰"][i % 4])}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
