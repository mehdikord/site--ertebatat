import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Target, AlertTriangle, ListChecks, Trophy } from "lucide-react";
import { PageHero, SectionTitle, Reveal, Photo, BackLink } from "@/components/ui";
import { Timeline } from "@/components/home-sections";
import { ProjectCard } from "@/components/cards";
import { getProject, projects } from "@/data/content";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getProject((await params).slug)?.title ?? "پروژه" };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["پروژه‌ها", "/projects"], [p.title]]} eyebrow={`${p.category} — مبدأ ${p.origin} — مدت ${p.duration}`} title={p.title} desc="پرونده نمایشی؛ مشتری و ارقام واقعی نیستند." image={p.image} />
      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[[Target, "هدف پروژه", p.objective], [AlertTriangle, "چالش کسب‌وکار", p.challenge]].map(([I, t, d], i) => { const Icon = I as typeof Target; return <Reveal key={i} delay={i * 100}><div className="card h-full p-8"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-champagne text-bronze-deep"><Icon size={24} /></span><h2 className="mt-5 text-xl font-bold">{t as string}</h2><p className="mt-3 leading-8 text-muted">{d as string}</p></div></Reveal>; })}
        </div>
      </section>
      <section className="bg-champagne/60 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal><SectionTitle eyebrow="روند پیشنهادی" title="گردش‌کار پروژه" /><ol className="mt-8 space-y-4">{p.workflow.map((w, i) => <li key={w} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-charcoal text-sm font-bold text-ivory">{"۰۱۲۳۴۵۶۷۸۹"[i + 1]}</span><span className="pt-1 leading-8">{w}</span></li>)}</ol></Reveal>
          <Reveal delay={100} className="grid grid-cols-2 gap-3">{p.gallery.map((g, i) => <Photo key={g} src={g} alt={`تصویر پروژه ${i + 1}`} className={`w-full rounded-3xl object-cover ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`} />)}</Reveal>
        </div>
      </section>
      <section className="py-20">
        <div className="container-x"><SectionTitle eyebrow="زمان‌بندی" title="خط زمانی پروژه" /><div className="mt-12"><Timeline items={p.timeline.map(([a, b]) => [a, "", b])} /></div>
          <div className="mt-16 flex gap-5 rounded-3xl bg-charcoal p-8 text-soft"><Trophy className="mt-1 shrink-0 text-bronze" /><div><h3 className="font-bold">نمونه نتیجه</h3><p className="mt-2 leading-8 text-sand">{p.result}</p></div></div>
          <div className="mt-10 flex flex-wrap gap-3"><Link href="/sourcing-request" className="btn btn-primary">شروع پروژه مشابه</Link><BackLink href="/projects">همه پروژه‌ها</BackLink></div>
          <h3 className="mb-6 mt-16 text-2xl font-bold">پروژه‌های دیگر</h3>
          <div className="grid gap-6 md:grid-cols-3">{projects.filter((x) => x.slug !== p.slug).map((x, i) => <ProjectCard key={x.slug} p={x} i={i} />)}</div>
        </div>
      </section>
    </>
  );
}
