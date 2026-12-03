import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, CalendarClock, Globe2, Package } from "lucide-react";
import { PageHero, SectionTitle, Reveal, BackLink, Badge } from "@/components/ui";
import { OpportunityCard } from "@/components/cards";
import { OppInquiry } from "@/components/forms";
import { getOpportunity, opportunities } from "@/data/content";
import { levelLabel } from "@/data/ops";

export const generateStaticParams = () => opportunities.map((o) => ({ slug: o.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getOpportunity((await params).slug)?.title ?? "فرصت" };
}

export default async function OpportunityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const o = getOpportunity((await params).slug);
  if (!o) notFound();
  const others = opportunities.filter((x) => x.slug !== o.slug).slice(0, 3);
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["فرصت‌های تجاری", "/opportunities"], [o.kind]]} eyebrow={`${o.market} — ${o.kind}`} title={o.title} desc={o.summary} image={o.image} />
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <SectionTitle eyebrow="شرح فرصت" title="درباره این همکاری" />
            <p className="mt-5 leading-9 text-muted">{o.desc}</p>
            <h3 className="mb-4 mt-10 text-xl font-bold">اطلاعات لازم برای شروع</h3>
            <ul className="grid gap-3 sm:grid-cols-2">{o.requirements.map((r) => <li key={r} className="card flex gap-3 p-4 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-bronze-deep" />{r}</li>)}</ul>
          </Reveal>
          <Reveal delay={100}>
            <aside className="card space-y-5 p-6 lg:sticky lg:top-24">
              <div className="flex flex-wrap gap-2"><Badge tone={o.status === "باز" ? "sage" : "bronze"}>{o.status}</Badge><Badge tone="sand" dot={false}>{o.level === "all" ? "برای همه اعضا" : `سطح ${levelLabel[o.level]}`}</Badge></div>
              <ul className="divide-y divide-taupe/30 text-sm">
                <li className="flex items-center gap-3 py-3"><Globe2 size={17} className="text-bronze-deep" /><span className="text-muted">بازار</span><b className="ms-auto">{o.market}</b></li>
                <li className="flex items-center gap-3 py-3"><Package size={17} className="text-bronze-deep" /><span className="text-muted">حجم</span><b className="ms-auto">{o.volume}</b></li>
                <li className="flex items-center gap-3 py-3"><CalendarClock size={17} className="text-bronze-deep" /><span className="text-muted">مهلت استعلام</span><b className="ms-auto">{o.deadline}</b></li>
              </ul>
              <OppInquiry slug={o.slug} title={o.title} locked={o.level} />
              <p className="text-xs leading-6 text-muted">این فرصت نمونه است و تعهدی برای مجموعه ایجاد نمی‌کند.</p>
            </aside>
          </Reveal>
        </div>
      </section>
      <section className="bg-champagne/60 py-20"><div className="container-x"><SectionTitle eyebrow="فرصت‌های دیگر" title="موارد مرتبط" /><div className="mt-10 grid gap-6 md:grid-cols-3">{others.map((x) => <OpportunityCard key={x.slug} o={x} />)}</div><div className="mt-10"><BackLink href="/opportunities">همه فرصت‌ها</BackLink></div></div></section>
    </>
  );
}
