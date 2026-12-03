import type { Metadata } from "next";
import { PageHero, Reveal } from "@/components/ui";
import { ProjectCard } from "@/components/cards";
import { projects } from "@/data/content";

export const metadata: Metadata = { title: "پروژه‌ها و سوابق فعالیت" };

export default function Projects() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["پروژه‌ها و سوابق"]]} eyebrow="پرونده‌های نمایشی" title="پروژه‌ها و سوابق فعالیت" desc="چهار سناریوی نمونه از مدیریت تأمین. نام مشتریان و نتایج، فرضی و صرفاً برای نمایش ساختار گزارش است." image="factory-b.jpg" />
      <section className="py-24"><div className="container-x grid gap-6 md:grid-cols-2">{projects.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 100}><ProjectCard p={p} i={i} /></Reveal>)}</div></section>
    </>
  );
}
