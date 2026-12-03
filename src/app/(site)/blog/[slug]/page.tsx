import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumbs, Photo, Badge, BackLink } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { articles, getArticle } from "@/data/content";
import { fa } from "@/lib/format";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getArticle((await params).slug)?.title ?? "مقاله" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const i = articles.findIndex((x) => x.slug === a.slug);
  const prev = articles[(i - 1 + articles.length) % articles.length];
  const next = articles[(i + 1) % articles.length];
  const related = articles.filter((x) => x.slug !== a.slug && (x.category === a.category || true)).slice(0, 3);
  return (
    <>
      <header className="dark-surface relative isolate overflow-hidden bg-charcoal pb-20 pt-36 text-soft md:pt-44">
        <Photo src={a.cover} alt="" eager className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/30" />
        <div className="container-x max-w-4xl">
          <Breadcrumbs light items={[["خانه", "/"], ["بلاگ", "/blog"], [a.title]]} />
          <div className="mt-8"><Badge tone="sand" dot={false}>{a.category}</Badge></div>
          <h1 className="display mt-4 text-3xl md:text-5xl">{a.title}</h1>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-sand"><span className="flex items-center gap-1.5"><CalendarDays size={15} />{a.date}</span><span className="flex items-center gap-1.5"><Clock size={15} />{fa(a.read)} دقیقه مطالعه</span></div>
        </div>
      </header>
      <article className="py-16">
        <div className="container-x max-w-3xl">
          <p className="border-s-4 border-bronze ps-5 text-xl font-semibold leading-10">{a.summary}</p>
          {a.sections.map(([h, p], k) => (
            <section key={h} className="mt-12">
              <h2 className="text-2xl font-bold"><span className="brand-font me-3 text-bronze">{fa(`0${k + 1}`)}</span>{h}</h2>
              <p className="mt-4 text-lg leading-10 text-muted">{p}</p>
              {k === 0 && <Photo src={articles[(i + 2) % articles.length].cover} alt="تصویر تکمیلی مقاله" className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover" />}
            </section>
          ))}
          <p className="mt-12 rounded-2xl bg-champagne p-5 text-sm leading-7 text-muted">این مقاله نمونه و آموزشی است و جایگزین مشاوره تخصصی حقوقی، گمرکی یا مالی نیست.</p>
          <div className="mt-10 rounded-3xl bg-charcoal p-8 text-soft"><h3 className="text-xl font-bold">برای کالای خود پیشنهاد بگیرید</h3><p className="mt-2 text-sand">نیاز خود را در چند دقیقه ثبت کنید و روند بررسی را پیگیری کنید.</p><Link href="/sourcing-request" className="btn btn-primary mt-5">ثبت درخواست تأمین کالا</Link></div>
          <nav aria-label="مقاله قبلی و بعدی" className="mt-12 grid gap-4 sm:grid-cols-2">
            <Link href={`/blog/${prev.slug}`} className="card flex items-center gap-3 p-4 text-sm hover:border-bronze"><ArrowRight size={18} className="shrink-0 text-bronze" /><span><span className="block text-xs text-muted">مقاله قبلی</span>{prev.title}</span></Link>
            <Link href={`/blog/${next.slug}`} className="card flex items-center justify-between gap-3 p-4 text-sm hover:border-bronze"><span><span className="block text-xs text-muted">مقاله بعدی</span>{next.title}</span><ArrowLeft size={18} className="shrink-0 text-bronze" /></Link>
          </nav>
        </div>
        <div className="container-x mt-20"><h2 className="mb-6 text-2xl font-bold">مقالات مرتبط</h2><div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div><div className="mt-8"><BackLink href="/blog">همه مقالات</BackLink></div></div>
      </article>
    </>
  );
}
