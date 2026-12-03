import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionTitle, Reveal } from "@/components/ui";
import { ServiceCard } from "@/components/cards";
import { Timeline } from "@/components/home-sections";
import { services } from "@/data/catalog";

export const metadata: Metadata = { title: "خدمات بازرگانی" };

export default function Services() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["خدمات بازرگانی"]]} eyebrow="خدمات" title="خدمات بازرگانی از استعلام تا تحویل" desc="هشت خدمت مکمل که می‌توانید جداگانه یا به‌صورت یک بسته کامل از آن‌ها استفاده کنید." image="port-cranes.jpg" />
      <section className="py-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => <Reveal key={s.slug} delay={(i % 4) * 80}><ServiceCard s={s} i={i} /></Reveal>)}
        </div>
      </section>
      <section className="bg-champagne/60 py-24">
        <div className="container-x">
          <SectionTitle eyebrow="روش کار" title="یک مسیر مشترک برای همه خدمات" />
          <div className="mt-14"><Timeline items={[["تعریف نیاز", "جلسه یا فرم برای فهم دقیق مسئله."], ["استعلام و ارزیابی", "دریافت و مقایسه پیشنهادها."], ["تصمیم و قرارداد", "تأیید پیشنهاد و شرایط تجاری."], ["اجرا و پیگیری", "گزارش‌های مرحله‌ای در پنل."], ["تحویل و ارزیابی", "بستن پرونده و برنامه همکاری بعدی."]]} /></div>
          <div className="mt-12 text-center"><Link href="/sourcing-request" className="btn btn-primary">ثبت درخواست تأمین کالا</Link></div>
        </div>
      </section>
    </>
  );
}
