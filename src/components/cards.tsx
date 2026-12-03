import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, Globe2, Lock } from "lucide-react";
import { Photo, Badge } from "./ui";
import { iconMap } from "./icons";
import { fa } from "@/lib/format";
import type { Article, Opportunity, Project } from "@/data/content";
import type { Service } from "@/data/catalog";
import { levelLabel } from "@/data/ops";

export function ArticleCard({ a, big = false }: { a: Article; big?: boolean }) {
  return (
    <Link href={`/blog/${a.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <div className={`relative overflow-hidden ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Photo src={a.cover} alt={a.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute start-3 top-3"><Badge tone="dark" dot={false}>{a.category}</Badge></span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs text-muted"><span className="flex items-center gap-1"><CalendarDays size={13} />{a.date}</span><span className="flex items-center gap-1"><Clock size={13} />{fa(a.read)} دقیقه مطالعه</span></div>
        <h3 className="mt-3 text-lg font-bold leading-8">{a.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-7 text-muted">{a.summary}</p>
        <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold transition-all group-hover:gap-2">ادامه مطلب <ArrowLeft size={15} /></span>
      </div>
    </Link>
  );
}

export function OpportunityCard({ o, href }: { o: Opportunity; href?: string }) {
  return (
    <Link href={href ?? `/opportunities/${o.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={o.image} alt={o.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
        <span className="absolute start-3 top-3 flex gap-2"><Badge tone="sand" dot={false}><Globe2 size={11} />{o.market}</Badge>{o.level !== "all" && <Badge tone="dark" dot={false}><Lock size={11} />{levelLabel[o.level]}</Badge>}</span>
        <span className="absolute bottom-3 end-3 text-xs font-semibold text-white">{o.status}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-bronze-deep">{o.kind}</p>
        <h3 className="mt-1 font-bold leading-8">{o.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">{o.summary}</p>
        <div className="mt-auto flex justify-between pt-4 text-xs text-muted"><span>حجم: {o.volume}</span><span>مهلت: {o.deadline}</span></div>
      </div>
    </Link>
  );
}

export function ProjectCard({ p, i = 0 }: { p: Project; i?: number }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-[26px] bg-charcoal">
      <Photo src={p.image} alt={p.title} className="aspect-[4/3] h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-soft">
        <div className="flex items-center gap-2 text-xs text-sand"><span className="brand-font text-lg font-bold text-bronze">{fa(`0${i + 1}`)}</span>{p.category} — {p.origin} — نمونه نمایشی</div>
        <h3 className="mt-2 text-xl font-bold leading-8">{p.title}</h3>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-bronze transition-all group-hover:gap-2">مشاهده پرونده <ArrowLeft size={15} /></span>
      </div>
    </Link>
  );
}

export function ServiceCard({ s, i }: { s: Service; i: number }) {
  const Icon = iconMap[s.icon];
  return (
    <Link href={`/services/${s.slug}`} className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-500 hover:-translate-y-1 hover:border-bronze hover:shadow-[var(--shadow-lift)]">
      <span className="brand-font absolute end-5 top-3 text-6xl font-bold text-champagne transition group-hover:text-sand">{fa(`0${i + 1}`)}</span>
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne text-bronze-deep transition group-hover:bg-bronze group-hover:text-white"><Icon size={26} /></span>
      <h3 className="mt-6 text-xl font-bold leading-8">{s.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{s.short}</p>
      <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold transition-all group-hover:gap-2">مشاهده جزئیات <ArrowLeft size={15} /></span>
    </Link>
  );
}
