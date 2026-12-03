import type { Metadata } from "next";
import { PageHero, Reveal } from "@/components/ui";
import { OpportunityCard } from "@/components/cards";
import { opportunities } from "@/data/content";

export const metadata: Metadata = { title: "فرصت‌های تجاری" };

export default function Opportunities() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["فرصت‌های تجاری"]]} eyebrow="فرصت‌های همکاری" title="فرصت‌های تجاری باز" desc="شش فرصت نمونه در بازارهای چین و امارات؛ برخی برای سطوح خاص باشگاه تعریف شده‌اند." image="dubai-arch.jpg" />
      <section className="py-24"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">{opportunities.map((o, i) => <Reveal key={o.slug} delay={(i % 3) * 90}><OpportunityCard o={o} /></Reveal>)}</div></section>
    </>
  );
}
