import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { FaqList } from "@/components/forms";

export const metadata: Metadata = { title: "سؤالات متداول" };

export default function Faq() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["سؤالات متداول"]]} eyebrow="راهنما" title="سؤالات متداول" desc="پاسخ کوتاه به پرسش‌های رایج درباره روند ثبت درخواست، پیشنهاد قیمت و باشگاه مشتریان." image="meet-5.jpg" />
      <section className="py-20"><div className="container-x max-w-3xl"><FaqList /><div className="mt-10 rounded-3xl bg-champagne p-8 text-center"><p className="font-bold">پاسخ خود را پیدا نکردید؟</p><Link href="/contact" className="btn btn-dark mt-4">تماس با ما</Link></div></div></section>
    </>
  );
}
