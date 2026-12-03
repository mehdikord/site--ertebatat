import Link from "next/link";
import { ArrowLeft, ShieldCheck, Handshake, LineChart } from "lucide-react";
import Hero from "@/components/hero";
import FreightScroll from "@/components/freight";
import { TradeRoute, Stats, Timeline } from "@/components/home-sections";
import { ProductCard } from "@/components/product";
import { ArticleCard, OpportunityCard } from "@/components/cards";
import { Photo, Reveal, SectionTitle } from "@/components/ui";
import { products, categories } from "@/data/catalog";
import { opportunities, articles } from "@/data/content";

export default function Home() {
  const featured = [0, 6, 10, 12, 4, 8].map((i) => products[i]);
  return (
    <>
      <Hero />

      <section id="after-hero" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <SectionTitle eyebrow="درباره مریدین" title={<>تجارت، پیش از هر چیز <span className="text-bronze-deep">رابطه</span> است.</>} desc="مریدین تجارت بین‌الملل نقطه اتصال بازرگانان ایرانی با تأمین‌کنندگان چین و امارات است؛ با فرایند شفاف، گزارش‌دهی مرحله‌ای و تکیه بر ارتباط انسانی پایدار. (متن و برند نمونه)" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {[[ShieldCheck, "شفافیت مرحله‌ای", "هر گام از استعلام تا تحویل قابل پیگیری است."], [Handshake, "ارتباط مستقیم", "کارشناس اختصاصی برای هر درخواست."], [LineChart, "تصمیم داده‌محور", "مقایسه پیشنهادها در یک جدول روشن."]].map(([I, t, d], i) => {
                const Icon = I as typeof ShieldCheck;
                return <li key={i} className="border-t border-taupe/60 pt-4"><Icon size={22} className="text-bronze-deep" /><h3 className="mt-3 font-bold">{t as string}</h3><p className="mt-1 text-sm leading-7 text-muted">{d as string}</p></li>;
              })}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/about" className="btn btn-dark">داستان مجموعه</Link><Link href="/founder" className="btn btn-ghost">آشنایی با مدیر</Link></div>
          </Reveal>
          <Reveal delay={150} className="relative mx-auto w-full max-w-[560px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-[var(--shadow-lift)]"><Photo src="meet-1.jpg" alt="جلسه مذاکره تجاری" className="h-full w-full object-cover" /></div>
            <div className="absolute -bottom-10 -start-8 hidden w-[58%] overflow-hidden rounded-[26px] border-[6px] border-ivory shadow-[var(--shadow-lift)] sm:block"><Photo src="containers.jpg" alt="کانتینرهای بندری" className="aspect-[4/3] w-full object-cover" /></div>
            <div className="absolute -top-5 end-4 rounded-2xl bg-charcoal px-5 py-3 text-soft shadow-xl"><p className="brand-font text-2xl font-bold text-bronze">CN · AE · IR</p><p className="text-xs text-sand">مثلث تجاری مجموعه</p></div>
          </Reveal>
        </div>
        <div className="container-x mt-28">
          <Stats items={[{ v: 14, l: "درخواست تأمین نمونه" }, { v: 8, l: "خدمت بازرگانی" }, { v: 16, l: "محصول قابل استعلام" }, { v: 2, l: "بازار هدف اصلی" }]} />
          <p className="mt-4 text-xs text-muted">ارقام بالا مربوط به داده‌های نمایشی همین وب‌سایت است و بیانگر دستاورد واقعی نیست.</p>
        </div>
      </section>

      <FreightScroll />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionTitle eyebrow="کاتالوگ تأمین" title="محصولاتی که می‌توانیم برایتان تأمین کنیم" desc="نمونه‌ای از دسته‌بندی‌های کالا؛ قیمت‌ها استعلامی و بر اساس مقدار و شرایط تحویل اعلام می‌شوند." /></Reveal>
            <Link href="/products" className="btn btn-ghost">کل کاتالوگ <ArrowLeft size={16} /></Link>
          </div>
          <Reveal className="noscroll-x -mx-1 mt-10 flex gap-3 overflow-x-auto px-1 pb-2">
            {categories.map((c) => <Link key={c.id} href={`/products?cat=${c.id}`} className="shrink-0 rounded-full border border-taupe/60 bg-soft px-5 py-2 text-sm font-medium hover:border-bronze hover:bg-bronze hover:text-white">{c.name}</Link>)}
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 100}><ProductCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="dark-surface bg-charcoal py-24 text-soft md:py-32">
        <div className="container-x">
          <Reveal><SectionTitle light eyebrow="شبکه مسیرها" title="مسیرهای تجاری، روی یک نقشه" desc="سه مسیر اصلی تأمین میان چین، امارات و ایران را انتخاب کنید و مراحل تقریبی هر مسیر را ببینید." /></Reveal>
          <div className="mt-14"><TradeRoute /></div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal><SectionTitle eyebrow="فرایند همکاری" title="از نخستین گفت‌وگو تا بستن پرونده" /></Reveal>
          <div className="mt-14"><Timeline items={[["ثبت درخواست", "مشخصات کالا و بودجه را در فرم پنج‌مرحله‌ای ثبت می‌کنید."], ["بررسی و استعلام", "کارشناس از چند تأمین‌کننده پیشنهاد می‌گیرد."], ["پیشنهاد قیمت", "پیشنهادها را شفاف مقایسه و تأیید می‌کنید."], ["سفارش و حمل", "تولید، بازرسی و حمل با گزارش مرحله‌ای پیگیری می‌شود."], ["تحویل و تداوم", "پس از تحویل، سطح همکاری شما در باشگاه ارتقا می‌یابد."]]} /></div>
        </div>
      </section>

      <section className="bg-champagne/60 py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionTitle eyebrow="فرصت‌های تجاری" title="فرصت‌های همکاری باز" /></Reveal>
            <Link href="/opportunities" className="btn btn-ghost">همه فرصت‌ها <ArrowLeft size={16} /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {opportunities.slice(0, 3).map((o, i) => <Reveal key={o.slug} delay={i * 100}><OpportunityCard o={o} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="dark-surface relative isolate overflow-hidden bg-espresso py-24 text-soft md:py-32">
        <Photo src="dubai-night.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <SectionTitle light eyebrow="باشگاه اختصاصی" title="باشگاه اختصاصی مشتریان و شرکای تجاری" desc="همکاری بلندمدت ساختار می‌خواهد: سه سطح همکاری، فرصت‌های ویژه و پیگیری شفاف. (مزایا نمونه و منوط به تأیید مجموعه است)" />
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/club" className="btn btn-primary">آشنایی با باشگاه</Link><Link href="/login" className="btn btn-light">ورود آزمایشی</Link></div>
          </Reveal>
          <Reveal delay={150} className="grid gap-3">
            {[["عادی", "Standard"], ["حرفه‌ای", "Professional"], ["شریک ویژه", "Strategic Partner"]].map(([a, b], i) => (
              <div key={a} className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-5 backdrop-blur" style={{ marginInlineStart: `${i * 28}px` }}>
                <span className="text-lg font-bold">{a}</span><span className="brand-font text-bronze">{b}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionTitle eyebrow="بلاگ و اخبار" title="دانشی برای تصمیم‌گیری بهتر" /></Reveal>
            <Link href="/blog" className="btn btn-ghost">همه مقالات <ArrowLeft size={16} /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 100}><ArticleCard a={a} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <Reveal className="container-x relative overflow-hidden rounded-[36px] bg-charcoal px-8 py-16 text-center text-soft md:py-24">
          <Photo src="port-sunset.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="relative">
            <h2 className="display mx-auto max-w-3xl text-3xl md:text-5xl">کالای بعدی‌تان را با ما تأمین کنید</h2>
            <p className="mx-auto mt-4 max-w-xl text-sand">فرم درخواست را در چند دقیقه تکمیل کنید و روند پیگیری را در پنل نمایشی ببینید.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/sourcing-request" className="btn btn-primary">ثبت درخواست تأمین کالا</Link><Link href="/contact" className="btn btn-light">گفت‌وگو با ما</Link></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
