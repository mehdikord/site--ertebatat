import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import BlogList from "@/components/bloglist";

export const metadata: Metadata = { title: "بلاگ و اخبار بازرگانی" };

export default function Blog() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["بلاگ و اخبار"]]} eyebrow="بینش بازرگانی" title="بلاگ و اخبار بازرگانی" desc="هشت مقاله آموزشی نمونه. این محتوا مشاوره حقوقی، گمرکی یا مالی نیست." image="port-hero.jpg" />
      <BlogList />
    </>
  );
}
