import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import Catalog from "@/components/catalog";

export const metadata: Metadata = { title: "کاتالوگ محصولات" };

export default function Products() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["کاتالوگ محصولات"]]} eyebrow="کاتالوگ تأمین" title="کاتالوگ محصولات قابل تأمین" desc="شانزده محصول نمونه از هشت دسته. جست‌وجو و فیلترها بلافاصله روی داده‌های نمایشی اعمال می‌شوند." image="conveyor.jpg">
        <Link href="/sourcing-request" className="btn btn-primary">کالای موردنظرتان نیست؟ درخواست ثبت کنید</Link>
      </PageHero>
      <Suspense fallback={<div className="container-x py-24 text-center text-muted">در حال بارگذاری کاتالوگ…</div>}><Catalog /></Suspense>
    </>
  );
}
