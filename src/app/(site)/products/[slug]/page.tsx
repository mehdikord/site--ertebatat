import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Boxes, Globe2, Factory, Truck, FileQuestion, Tag } from "lucide-react";
import { Breadcrumbs, SectionTitle, Reveal, BackLink } from "@/components/ui";
import { ProductGallery, ProductCard, AvailBadge } from "@/components/product";
import { products, getProduct, catName } from "@/data/catalog";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: getProduct((await params).slug)?.name ?? "محصول" };
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = [...products.filter((x) => x.category === p.category && x.slug !== p.slug), ...products.filter((x) => x.category !== p.category && x.origin === p.origin)].slice(0, 3);
  const facts = [[Tag, "دسته", catName(p.category)], [Globe2, "کشور مبدأ", p.origin], [Factory, "صنعت", p.industry], [Boxes, "حداقل مقدار استعلام", p.moq], [Truck, "نوع تأمین", p.supply]] as const;
  return (
    <>
      <header className="dark-surface bg-charcoal pb-20 pt-32 text-soft md:pt-36">
        <div className="container-x">
          <Breadcrumbs light items={[["خانه", "/"], ["کاتالوگ محصولات", "/products"], [catName(p.category), `/products?cat=${p.category}`], [p.name]]} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div className="stagger order-2 lg:order-1">
              <div><AvailBadge slug={p.slug} base={p.availability} /></div>
              <h1 className="display text-3xl md:text-5xl">{p.name}</h1>
              <p className="max-w-xl text-lg leading-9 text-sand">{p.summary}</p>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-sm">
                {facts.slice(0, 4).map(([I, k, v]) => <div key={k} className="flex items-start gap-2"><I size={16} className="mt-1 shrink-0 text-bronze" /><div><dt className="text-xs text-taupe">{k}</dt><dd className="font-semibold">{v}</dd></div></div>)}
              </dl>
              <div className="flex flex-wrap gap-3"><Link href={`/sourcing-request?product=${p.slug}`} className="btn btn-primary"><FileQuestion size={17} />استعلام قیمت</Link><Link href="/contact" className="btn btn-light">گفت‌وگو با کارشناس</Link></div>
              <p className="text-xs text-taupe">قیمت‌گذاری استعلامی است. مشخصات این صفحه نمونه است و پیش از سفارش باید با برگه فنی تأمین‌کننده تأیید شود.</p>
            </div>
            <div className="order-1 lg:order-2"><ProductGallery p={p} /></div>
          </div>
        </div>
      </header>
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <SectionTitle eyebrow="توضیحات فنی" title="معرفی محصول" />
            <p className="mt-5 leading-9 text-muted">{p.desc}</p>
            <h3 className="mb-4 mt-10 text-xl font-bold">مشخصات کلیدی</h3>
            <div className="card overflow-hidden"><table className="data-table"><tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row" className="w-2/5 !bg-champagne/40">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
          </Reveal>
          <Reveal delay={120} className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-bold">شرایط تأمین</h3>
              <ul className="mt-4 divide-y divide-taupe/30 text-sm">{facts.map(([, k, v]) => <li key={k} className="flex justify-between gap-4 py-3"><span className="text-muted">{k}</span><span className="font-semibold">{v}</span></li>)}</ul>
              <Link href={`/sourcing-request?product=${p.slug}`} className="btn btn-dark mt-4 w-full">درخواست استعلام قیمت</Link>
            </div>
            <div className="rounded-3xl bg-champagne p-6 text-sm leading-7 text-muted"><b className="text-ink">نیاز به سفارشی‌سازی دارید؟</b> ظرفیت، ولتاژ، برند یا بسته‌بندی را در توضیحات درخواست قید کنید.</div>
          </Reveal>
        </div>
      </section>
      <section className="bg-champagne/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="محصولات مرتبط" title="شاید برایتان مفید باشد" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
          <div className="mt-10"><BackLink href="/products">بازگشت به کاتالوگ</BackLink></div>
        </div>
      </section>
    </>
  );
}
