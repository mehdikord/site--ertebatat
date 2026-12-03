import Link from "next/link";
import type { Metadata } from "next";
import { Gem, Radar, Headset, BarChart3 } from "lucide-react";
import { PageHero, SectionTitle, Reveal } from "@/components/ui";
import { ClubLevels } from "@/components/forms";
import { Timeline } from "@/components/home-sections";

export const metadata: Metadata = { title: "باشگاه مشتریان" };

export default function Club() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["باشگاه مشتریان"]]} eyebrow="باشگاه همکاران" title="باشگاه اختصاصی مشتریان و شرکای تجاری" desc="همکاری ساختارمند و بلندمدت، با سه سطح نمایشی. مزایای واقعی هر سطح باید توسط مجموعه تعیین و تأیید شود." image="dubai-night.jpg">
        <div className="flex gap-3"><Link href="/login" className="btn btn-primary">ورود آزمایشی</Link><Link href="/partnership-request" className="btn btn-light">درخواست عضویت</Link></div>
      </PageHero>
      <section className="py-24">
        <div className="container-x">
          <Reveal><SectionTitle eyebrow="ارزش همکاری ساختارمند" title="چرا باشگاه؟" desc="وقتی رابطه تجاری از خرید تکی به همکاری مستمر می‌رسد، شفافیت و سرعت هر دو افزایش می‌یابد." /></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[[Radar, "دید به فرصت‌ها", "فرصت‌های تجاری متناسب با سطح همکاری."], [Headset, "پشتیبانی مشخص", "کارشناس اختصاصی برای درخواست‌ها."], [BarChart3, "گزارش دوره‌ای", "تحلیل خریدها و پیشنهادهای بهبود."], [Gem, "سطح‌بندی شفاف", "شرایط ارتقا از ابتدا روشن است."]].map(([I, t, d], i) => { const Icon = I as typeof Gem; return <Reveal key={i} delay={i * 80}><div className="card h-full p-6"><Icon className="text-bronze-deep" /><h3 className="mt-4 font-bold">{t as string}</h3><p className="mt-2 text-sm leading-7 text-muted">{d as string}</p></div></Reveal>; })}
          </div>
        </div>
      </section>
      <section className="bg-champagne/60 py-24"><div className="container-x"><SectionTitle center eyebrow="سطوح همکاری" title="سه سطح، یک مسیر رشد" /><div className="mt-16"><ClubLevels /></div></div></section>
      <section className="py-24"><div className="container-x"><SectionTitle eyebrow="مسیر عضویت" title="چگونه عضو شویم؟" /><div className="mt-12"><Timeline items={[["ثبت درخواست", "فرم همکاری را تکمیل کنید."], ["ارزیابی", "مجموعه سوابق و نیاز شما را بررسی می‌کند."], ["تعیین سطح", "سطح اولیه و کارشناس اختصاصی مشخص می‌شود."], ["ارتقا", "با تکمیل سفارش‌ها، سطح شما رشد می‌کند."]]} /></div></div></section>
    </>
  );
}
