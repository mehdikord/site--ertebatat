import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { brand } from "@/data/catalog";

export const metadata: Metadata = { title: "تماس با ما" };

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["تماس با ما"]]} eyebrow="ارتباط" title="با ما در تماس باشید" desc="اطلاعات تماس زیر نمونه است و باید با اطلاعات واقعی جایگزین شود." image="dubai-hero.jpg" />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[[MapPin, "دفتر تهران", brand.address], [MapPin, "دفتر دبی", brand.office2], [Phone, "تلفن", brand.phone], [Mail, "ایمیل", brand.email], [Clock, "ساعت پاسخ‌گویی", "شنبه تا چهارشنبه، ۹ تا ۱۷ (نمونه)"]].map(([I, t, d], i) => { const Icon = I as typeof Phone; return <div key={i} className="card flex gap-4 p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-champagne text-bronze-deep"><Icon size={20} /></span><div><p className="text-xs text-muted">{t as string}</p><p className="font-semibold">{t === "ایمیل" ? <span className="ltr">{d as string}</span> : (d as string)}</p></div></div>; })}
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
