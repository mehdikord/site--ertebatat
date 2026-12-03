import Link from "next/link";
import type { Metadata } from "next";
import { Compass, Eye, Scale, Globe2, Network, Layers } from "lucide-react";
import { PageHero, SectionTitle, Reveal, Photo } from "@/components/ui";
import { Timeline, Stats } from "@/components/home-sections";
import { ProjectCard } from "@/components/cards";
import { projects } from "@/data/content";

export const metadata: Metadata = { title: "درباره مجموعه" };

export default function About() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["درباره مجموعه"]]} eyebrow="درباره مریدین" title="مجموعه‌ای برای اتصال بازرگانان به بازارهای تازه" desc="مریدین تجارت بین‌الملل یک برند نمونه است؛ روایت، ارقام و سوابق این صفحه نمایشی بوده و باید با اطلاعات واقعی جایگزین شود." image="rotterdam.jpg" />
      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow="نگاه ما" title="تجارت پایدار، با ارتباط شفاف و برنامه‌ریزی دقیق" />
            <div className="mt-6 space-y-5 leading-9 text-muted">
              <p>ایده مجموعه ساده است: بازرگان ایرانی باید بتواند با همان اطمینانی که از یک همکار قدیمی خرید می‌کند، از تأمین‌کننده‌ای در چین یا امارات هم خرید کند. این اعتماد با شناخت بازار، مقایسه شفاف و پیگیری مرحله‌ای ساخته می‌شود.</p>
              <p>ما تمرکز خود را بر ماشین‌آلات، قطعات، مواد اولیه، تجهیزات برقی و سرمایشی و کالاهای مصرفی گذاشته‌ایم و هر درخواست را همچون یک پروژه کوچک با مسئول، زمان‌بندی و گزارش مدیریت می‌کنیم.</p>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <Photo src="meet-4.jpg" alt="جلسه کاری" className="aspect-[3/4] w-full rounded-[28px] object-cover" />
            <Photo src="dubai-sky.jpg" alt="مرکز تجاری دبی" className="mt-12 aspect-[3/4] w-full rounded-[28px] object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="bg-champagne/60 py-24">
        <div className="container-x">
          <Reveal><SectionTitle eyebrow="تخصص و رویکرد" title="سه ستون کار روزمره ما" center /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[[Compass, "تخصص بازرگانی", "شناخت دسته‌های کالایی کلیدی و منابع تأمین در دو بازار هدف، همراه با ابزار ارزیابی تأمین‌کننده."], [Eye, "شفافیت و پایش", "هر درخواست یک شماره پیگیری، یک کارشناس مسئول و تایم‌لاین مرحله‌ای دارد."], [Scale, "توازن ریسک و هزینه", "پیشنهاد قیمت را کنار شرایط پرداخت، کیفیت و زمان تحویل می‌سنجیم، نه فقط قیمت."]].map(([I, t, d], i) => {
              const Icon = I as typeof Compass;
              return <Reveal key={i} delay={i * 100}><div className="card h-full p-8"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-ivory text-bronze-deep"><Icon size={26} /></span><h3 className="mt-6 text-xl font-bold">{t as string}</h3><p className="mt-3 text-sm leading-8 text-muted">{d as string}</p></div></Reveal>;
            })}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-x">
          <Reveal><SectionTitle eyebrow="حوزه فعالیت" title="مناطق و دسته‌های عملیاتی" /></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[[Globe2, "چین", "تأمین ماشین‌آلات، قطعات و تجهیزات برقی و مصرفی از مراکز تولیدی ساحل شرقی و جنوب."], [Network, "امارات", "همکاری با توزیع‌کنندگان دبی و مناطق آزاد برای مواد اولیه، قطعات و کالاهای آماده."], [Layers, "ایران", "پشتیبانی فارسی، هماهنگی حمل تا مقصد و ارتباط با بازرگانان و تولیدکنندگان داخلی."]].map(([I, t, d], i) => {
              const Icon = I as typeof Globe2;
              return <Reveal key={i} delay={i * 100}><div className="border-t-2 border-bronze pt-6"><Icon className="text-bronze-deep" /><h3 className="mt-4 text-2xl font-bold">{t as string}</h3><p className="mt-2 leading-8 text-muted">{d as string}</p></div></Reveal>;
            })}
          </div>
        </div>
      </section>
      <section className="dark-surface bg-charcoal py-24 text-soft">
        <div className="container-x">
          <SectionTitle light eyebrow="فلسفه خدمت" title="«بهترین معامله، معامله‌ای است که تکرار شود.»" desc="این جمله یک شعار نمونه است. فلسفه ما کاهش غافلگیری برای خریدار و ساخت همکاری بلندمدت است." />
          <div className="mt-14"><Stats light items={[{ v: 8, l: "نوع خدمت نمونه" }, { v: 8, l: "مرحله پیگیری درخواست" }, { v: 3, l: "سطح همکاری" }, { v: 5, l: "گام ثبت درخواست" }]} /></div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-x">
          <Reveal><SectionTitle eyebrow="استراتژی توسعه" title="برنامه رشد مجموعه (نمونه)" /></Reveal>
          <div className="mt-14"><Timeline items={[["پایه‌گذاری", "تعریف فرایند، قالب استعلام و ابزار پیگیری.", "فاز ۱"], ["شبکه تأمین", "ساخت فهرست تأمین‌کنندگان ارزیابی‌شده در چین و امارات.", "فاز ۲"], ["پلتفرم مشتریان", "راه‌اندازی پنل پیگیری و باشگاه همکاری.", "فاز ۳"], ["توسعه بازار", "گسترش دسته‌های کالا و مدل‌های همکاری.", "فاز ۴"]]} /></div>
        </div>
      </section>
      <section className="bg-champagne/60 py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4"><SectionTitle eyebrow="نمونه پروژه‌ها" title="سناریوهای نمایشی تأمین" /><Link href="/projects" className="btn btn-ghost">همه پروژه‌ها</Link></div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">{projects.slice(0, 2).map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
        </div>
      </section>
    </>
  );
}
