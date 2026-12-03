"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, ArrowLeft, UserRound, MapPin, Phone, Mail, FlaskConical } from "lucide-react";
import { Logo } from "./ui";
import { brand } from "@/data/catalog";
import { useDemo } from "@/lib/store";

const nav: { href: string; label: string }[] = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/about", label: "درباره مجموعه" },
  { href: "/services", label: "خدمات" },
  { href: "/products", label: "کاتالوگ محصولات" },
  { href: "/opportunities", label: "فرصت‌های تجاری" },
  { href: "/club", label: "باشگاه مشتریان" },
];
const more = [
  { href: "/founder", label: "معرفی مدیر و برند شخصی" },
  { href: "/projects", label: "پروژه‌ها و سوابق" },
  { href: "/blog", label: "بلاگ و اخبار" },
  { href: "/partnership-request", label: "درخواست همکاری" },
  { href: "/faq", label: "سؤالات متداول" },
  { href: "/contact", label: "تماس با ما" },
];

export function Header() {
  const path = usePathname();
  const { role } = useDemo();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false); setMenu(false);
  }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const portalHref = role === "admin" ? "/admin" : role ? "/portal" : "/login";
  const light = !solid && !open;
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${solid ? "bg-ivory/92 shadow-[0_1px_0_rgba(179,160,146,.4)] backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="صفحه اصلی مریدین" className="shrink-0"><Logo light={light} /></Link>
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-0.5 xl:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`whitespace-nowrap rounded-full px-3 py-2 text-[0.88rem] font-medium transition ${light ? "text-soft/90 hover:bg-white/10" : "text-ink hover:bg-champagne"} ${active(n.href) ? (light ? "bg-white/15" : "bg-champagne") : ""}`}>{n.label}</Link>
            ))}
            <div className="relative" onMouseLeave={() => setMenu(false)}>
              <button aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu(!menu)} onMouseEnter={() => setMenu(true)} className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.88rem] font-medium ${light ? "text-soft/90 hover:bg-white/10" : "text-ink hover:bg-champagne"}`}>بیشتر<ChevronDown size={14} className={menu ? "rotate-180 transition" : "transition"} /></button>
              {menu && (
                <div role="menu" className="pop-in absolute end-0 top-full w-64 pt-2">
                  <div className="card overflow-hidden p-2">
                    {more.map((m) => <Link role="menuitem" key={m.href} href={m.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-champagne">{m.label}</Link>)}
                  </div>
                </div>
              )}
            </div>
          </nav>
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link href={portalHref} className={`btn btn-sm ${light ? "btn-light" : "btn-ghost"}`}><UserRound size={16} />{role ? "ورود به پنل" : "ورود اعضا"}</Link>
            <Link href="/sourcing-request" className="btn btn-sm btn-primary">ثبت درخواست تأمین</Link>
          </div>
          <button className={`rounded-full p-2 xl:hidden ${light ? "text-white" : "text-ink"}`} aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[99] overflow-y-auto bg-ivory pt-[84px] xl:hidden" role="dialog" aria-label="منوی موبایل">
          <div className="container-x pb-10">
            <ul className="divide-y divide-taupe/30">
              {[...nav, ...more].map((n) => (
                <li key={n.href}><Link href={n.href} className="flex items-center justify-between py-4 text-lg font-semibold">{n.label}<ArrowLeft size={18} className="text-bronze" /></Link></li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <Link href="/sourcing-request" className="btn btn-primary">ثبت درخواست تأمین کالا</Link>
              <Link href={portalHref} className="btn btn-ghost">{role ? "ورود به پنل" : "ورود آزمایشی اعضا"}</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="dark-surface bg-charcoal text-sand">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-8 text-taupe">پلتفرم نمایشی بازرگانی بین‌المللی با تمرکز بر تأمین کالا، واردات و توسعه همکاری‌های تجاری میان ایران، چین و امارات.</p>
          <p className="mt-5 flex max-w-sm items-start gap-2 rounded-2xl border border-bronze/30 bg-white/5 p-3 text-xs leading-6 text-sand"><FlaskConical size={16} className="mt-0.5 shrink-0 text-bronze" />تمام نام‌ها، مدارک، محصولات و ارقام این وب‌سایت نمونه است و بیانگر سابقه یا مجوز واقعی نیست.</p>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-soft">مجموعه</h3>
          <ul className="space-y-2 text-sm">
            {[["/about", "درباره مجموعه"], ["/founder", "مدیر و برند شخصی"], ["/projects", "پروژه‌ها و سوابق"], ["/blog", "بلاگ و اخبار"], ["/faq", "سؤالات متداول"]].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-soft">خدمات و پلتفرم</h3>
          <ul className="space-y-2 text-sm">
            {[["/services", "خدمات بازرگانی"], ["/products", "کاتالوگ محصولات"], ["/opportunities", "فرصت‌های تجاری"], ["/sourcing-request", "درخواست تأمین کالا"], ["/partnership-request", "درخواست همکاری"], ["/club", "باشگاه مشتریان"], ["/login", "ورود آزمایشی"]].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-soft">تماس (نمایشی)</h3>
          <ul className="space-y-3 text-sm leading-7">
            <li className="flex gap-2"><MapPin size={16} className="mt-1.5 shrink-0 text-bronze" />{brand.address}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-1.5 shrink-0 text-bronze" />{brand.office2}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-1.5 shrink-0 text-bronze" />{brand.phone}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-1.5 shrink-0 text-bronze" /><span className="ltr">{brand.email}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-taupe md:flex-row">
          <span>© ۲۰۲۶ — MERIDIAN GLOBAL TRADE (برند نمونه، قابل جایگزینی)</span>
          <span>تصاویر: Pexels — نسخه نمایشی بدون بک‌اند</span>
        </div>
      </div>
    </footer>
  );
}
