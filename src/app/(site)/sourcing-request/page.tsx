import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import SourcingWizard from "@/components/sourcing-wizard";

export const metadata: Metadata = { title: "ثبت درخواست تأمین کالا" };

export default function SourcingRequest() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["ثبت درخواست تأمین کالا"]]} eyebrow="فرم پنج‌مرحله‌ای" title="ثبت درخواست تأمین کالا" desc="مشخصات کالا را وارد کنید تا کارشناس بررسی را آغاز کند. این فرم نمایشی است و داده‌ای ارسال نمی‌شود." image="port-sunset.jpg" />
      <section className="py-16 md:py-20"><div className="container-x"><Suspense fallback={null}><SourcingWizard /></Suspense></div></section>
    </>
  );
}
