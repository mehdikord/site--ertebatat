"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, X, ArrowRight, FlaskConical } from "lucide-react";

/* ---------- Brand ---------- */
export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3" aria-label="مریدین تجارت بین‌الملل">
      <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22.5" fill="none" stroke={light ? "#E7D7C8" : "#A88765"} strokeWidth="1.2" />
        <circle cx="24" cy="24" r="17" fill="none" stroke={light ? "#E7D7C8" : "#A88765"} strokeWidth="0.6" strokeDasharray="2 3" />
        <path d="M13 33V15l11 12 11-12v18" fill="none" stroke={light ? "#FFFDFC" : "#292521"} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M24 9v30" stroke={light ? "#E7D7C8" : "#A88765"} strokeWidth="1" opacity=".7" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`brand-font text-[1.05rem] font-bold tracking-[0.18em] ${light ? "text-soft" : "text-ink"}`}>MERIDIAN</span>
          <span className={`mt-1 whitespace-nowrap text-[0.68rem] tracking-wide ${light ? "text-sand" : "text-muted"}`}>مریدین تجارت بین‌الملل</span>
        </span>
      )}
    </span>
  );
}

/* ---------- Media ---------- */
export function Photo({ src, alt, className = "", eager = false, style }: { src: string; alt: string; className?: string; eager?: boolean; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src.startsWith("/") ? src : `/img/${src}`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} style={style} />;
}

/* ---------- Motion ---------- */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref} className={`reveal ${className}`} style={{ ["--d" as string]: `${delay}ms` }}>{children}</T>;
}

/* ---------- Layout helpers ---------- */
export function SectionTitle({ eyebrow, title, desc, center = false, light = false }: { eyebrow?: string; title: ReactNode; desc?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className={`eyebrow mb-3 flex items-center gap-3 ${center ? "justify-center" : ""} ${light ? "!text-sand" : ""}`}><span className="h-px w-8 bg-current opacity-60" />{eyebrow}</p>}
      <h2 className={`display text-3xl md:text-[2.7rem] ${light ? "text-soft" : "text-ink"}`}>{title}</h2>
      {desc && <p className={`mt-4 text-base leading-8 md:text-lg ${light ? "text-sand/90" : "text-muted"}`}>{desc}</p>}
    </div>
  );
}

export type Crumb = [string, string?];
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="مسیر صفحه" className={`flex flex-wrap items-center gap-1.5 text-[0.82rem] ${light ? "text-sand" : "text-muted"}`}>
      {items.map(([label, href], i) => (
        <span key={i} className="flex items-center gap-1.5">
          {href ? <Link href={href} className="hover:underline">{label}</Link> : <span aria-current="page" className={light ? "text-white" : "text-ink"}>{label}</span>}
          {i < items.length - 1 && <ChevronLeft size={13} aria-hidden="true" />}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ title, eyebrow, desc, image, crumbs, children }: { title: ReactNode; eyebrow?: string; desc?: string; image: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <header className="dark-surface relative isolate overflow-hidden bg-charcoal pb-16 pt-36 text-soft md:pb-24 md:pt-44">
      <Photo src={image} alt="" eager className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25" />
      <div className="container-x">
        <Breadcrumbs items={crumbs} light />
        {eyebrow && <p className="eyebrow mt-8 !text-sand">{eyebrow}</p>}
        <h1 className="display mt-3 max-w-4xl text-4xl md:text-6xl">{title}</h1>
        {desc && <p className="mt-5 max-w-2xl text-base leading-8 text-sand md:text-lg">{desc}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"><ArrowRight size={16} aria-hidden="true" />{children}</Link>;
}

/* ---------- Status ---------- */
type Tone = "neutral" | "bronze" | "sage" | "clay" | "dark" | "sand";
const tones: Record<Tone, string> = {
  neutral: "bg-champagne text-muted border-taupe/40",
  sand: "bg-sand/70 text-espresso border-taupe/50",
  bronze: "bg-bronze/15 text-bronze-deep border-bronze/40",
  sage: "bg-sage/20 text-sage-deep border-sage/50",
  clay: "bg-clay/15 text-[#8e4a35] border-clay/40",
  dark: "bg-charcoal text-ivory border-charcoal",
};
export function Badge({ children, tone = "neutral", dot = true }: { children: ReactNode; tone?: Tone; dot?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.74rem] font-semibold ${tones[tone]}`}>{dot && <i className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}{children}</span>;
}
export const stageTone = (s: number): Tone => (s >= 7 ? "sage" : s >= 5 ? "bronze" : s >= 3 ? "sand" : "neutral");
export const priorityTone = (p: string): Tone => (p === "فوری" ? "clay" : p === "بالا" ? "bronze" : "neutral");

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; prev?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="no-print fixed inset-0 z-[250] flex items-end justify-center bg-charcoal/60 p-3 backdrop-blur-sm sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="pop-in w-full max-w-lg rounded-3xl bg-soft p-6 shadow-2xl outline-none md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} aria-label="بستن" className="rounded-full p-1.5 text-muted hover:bg-champagne"><X size={20} /></button>
        </div>
        <div className="mt-4 text-sm leading-7 text-muted">{children}</div>
        {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
}

export function DemoNote({ children = "نمایشی: هیچ داده‌ای ارسال یا ذخیره نمی‌شود." }: { children?: ReactNode }) {
  return <p className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze/10 px-3 py-1 text-xs font-medium text-bronze-deep"><FlaskConical size={14} aria-hidden="true" />{children}</p>;
}

export function EmptyState({ title, desc }: { title: string; desc?: string }) {
  return <div className="rounded-3xl border border-dashed border-taupe bg-soft/60 p-10 text-center"><p className="font-bold">{title}</p>{desc && <p className="mt-2 text-sm text-muted">{desc}</p>}</div>;
}

export function Tabs<T extends string>({ items, value, onChange, label }: { items: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="noscroll-x flex gap-1 overflow-x-auto rounded-full border border-taupe/40 bg-champagne/60 p-1">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)} className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${value === t.id ? "bg-charcoal text-ivory shadow" : "text-muted hover:text-ink"}`}>
          {t.label}{t.count !== undefined && <span className={`rounded-full px-1.5 text-[0.7rem] ${value === t.id ? "bg-white/20" : "bg-taupe/30"}`}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function useCountUp(target: number, run: boolean, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => { const p = Math.min(1, (t - t0) / ms); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}
