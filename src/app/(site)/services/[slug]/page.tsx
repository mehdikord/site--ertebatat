import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, FileText } from "lucide-react";
import { PageHero, SectionTitle, Reveal, Photo, BackLink } from "@/components/ui";
import { ServiceCard } from "@/components/cards";
import { Timeline } from "@/components/home-sections";
import { getService, services } from "@/data/catalog";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/product";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return { title: s?.title ?? "خدمت" };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const prods = products.filter((p) => (s.slug === "sourcing-uae" ? p.origin === "امارات" : p.origin === "چین")).slice(0, 3);
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["خدمات بازرگانی", "/services"], [s.title]]} eyebrow={`خدمت ${idx + 1} از ${services.length}`.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])} title={s.title} desc={s.short} image={s.image}>
        <Link href="/sourcing-request" className="btn btn-primary">درخواست این خدمت</Link>
      </PageHero>
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionTitle eyebrow="دامنه خدمت" title="چه کارهایی انجام می‌شود؟" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">{s.points.map((p) => <li key={p} className="card flex gap-3 p-5 text-sm leading-7"><Check size={18} className="mt-1 shrink-0 text-bronze-deep" />{p}</li>)}</ul>
            <h3 className="mt-12 text-xl font-bold">خروجی‌های قابل تحویل</h3>
            <ul className="mt-4 flex flex-wrap gap-3">{s.deliverables.map((d) => <li key={d} className="flex items-center gap-2 rounded-full border border-taupe/60 bg-soft px-4 py-2 text-sm"><FileText size={15} className="text-bronze-deep" />{d}</li>)}</ul>
          </Reveal>
          <Reveal delay={120}><Photo src={s.image} alt={s.title} className="aspect-[4/5] w-full rounded-[32px] object-cover shadow-[var(--shadow-lift)]" /></Reveal>
        </div>
      </section>
      <section className="bg-champagne/60 py-24">
        <div className="container-x"><SectionTitle eyebrow="گام‌ها" title="مراحل اجرای خدمت" /><div className="mt-14"><Timeline items={s.steps.map(([a, b]) => [a, b])} /></div></div>
      </section>
      <section className="py-24">
        <div className="container-x">
          <SectionTitle eyebrow="کالاهای مرتبط" title="نمونه محصولات قابل استعلام" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">{prods.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          <div className="mt-24 flex items-center justify-between"><BackLink href="/services">همه خدمات</BackLink></div>
          <h3 className="mb-6 mt-10 text-2xl font-bold">خدمات مرتبط</h3>
          <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ServiceCard key={r.slug} s={r} i={services.indexOf(r)} />)}</div>
        </div>
      </section>
    </>
  );
}
