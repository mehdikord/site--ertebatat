import Link from "next/link";
import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { PageHero, SectionTitle, Reveal, Photo } from "@/components/ui";
import { Timeline } from "@/components/home-sections";
import { brand } from "@/data/catalog";

export const metadata: Metadata = { title: "معرفی مدیر و برند شخصی" };

export default function Founder() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["معرفی مدیر و برند شخصی"]]} eyebrow="برند شخصی" title={brand.founder} desc={`${brand.founderTitle} — نام، تصویر و زندگی‌نامه نمونه‌اند و صرفاً برای نمایش چیدمان صفحه استفاده شده‌اند.`} image="dubai-night.jpg" />
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] shadow-[var(--shadow-lift)]"><Photo src="portrait-1.jpg" alt="تصویر نمونه مدیر مجموعه" className="h-full w-full object-cover" /></div>
            <div className="absolute -bottom-6 -end-4 rounded-3xl bg-charcoal p-6 text-soft shadow-2xl md:-end-8"><p className="brand-font text-3xl font-bold text-bronze">A. Mehrdad</p><p className="text-xs text-sand">Founder · Demo Profile</p></div>
          </Reveal>
          <Reveal delay={100}>
            <SectionTitle eyebrow="زندگی‌نامه حرفه‌ای (نمونه)" title="بازرگانی که ارتباط را سرمایه می‌داند" />
            <div className="mt-6 space-y-5 leading-9 text-muted">
              <p>در این متن نمونه، آریان مهرداد فعالیت خود را از ارتباط با تولیدکنندگان کوچک آغاز کرد و به‌تدریج به هماهنگی خریدهای صنعتی میان ایران، چین و امارات رسید. جزئیات این روایت باید با اطلاعات واقعی جایگزین شود.</p>
              <p>رویکرد او ساده است: هر معامله با شناخت دقیق نیاز آغاز می‌شود، با مقایسه شفاف ادامه می‌یابد و با گزارش صادقانه پایان می‌گیرد.</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[["تخصص‌ها", ["تأمین ماشین‌آلات و قطعات", "مذاکره با تأمین‌کنندگان", "طراحی فرایند خرید"]], ["زمینه‌های توسعه", ["بازار امارات", "همکاری‌های دوره‌ای", "مدیریت ریسک تأمین"]]].map(([t, l]) => (
                <div key={t as string} className="card p-6"><h3 className="font-bold">{t as string}</h3><ul className="mt-3 space-y-2 text-sm text-muted">{(l as string[]).map((x) => <li key={x} className="flex gap-2"><span className="mt-3 h-1 w-3 shrink-0 bg-bronze" />{x}</li>)}</ul></div>
              ))}
            </div>
            <blockquote className="relative mt-10 rounded-3xl bg-champagne p-8"><Quote className="absolute end-6 top-6 text-bronze/40" size={44} /><p className="relative text-xl font-bold leading-10">«اعتماد را نمی‌شود خرید؛ فقط می‌شود با هر سفارش کوچک ساخت.»</p><footer className="mt-3 text-sm text-muted">— جمله نمونه برای چیدمان نقل‌قول</footer></blockquote>
          </Reveal>
        </div>
      </section>
      <section className="bg-champagne/60 py-24">
        <div className="container-x">
          <SectionTitle eyebrow="مسیر حرفه‌ای (نمونه)" title="مراحل رشد، به روایت نمایشی" />
          <div className="mt-14"><Timeline items={[["شروع فعالیت", "ورود به تجارت کالاهای صنعتی کوچک و ایجاد نخستین ارتباطات.", "مرحله ۱"], ["گسترش شبکه", "آشنایی با تأمین‌کنندگان و توزیع‌کنندگان و ساخت فرایند ارزیابی.", "مرحله ۲"], ["دفتر منطقه‌ای", "راه‌اندازی هماهنگی دوزبانه با دبی.", "مرحله ۳"], ["برند شخصی و پلتفرم", "ارائه خدمات ساختارمند، باشگاه همکاری و پنل پیگیری.", "مرحله ۴"]]} /></div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Photo src="meet-3.jpg" alt="جلسه تجاری" className="aspect-[16/11] w-full rounded-[32px] object-cover" />
          <Reveal>
            <SectionTitle eyebrow="گفت‌وگو" title="با مدیر مجموعه جلسه بگذارید" desc="درخواست جلسه نمایشی است؛ پس از ثبت، فقط در همین مرورگر تأیید می‌شود." />
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn btn-primary">درخواست جلسه</Link><Link href="/partnership-request" className="btn btn-ghost">پیشنهاد همکاری</Link></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
