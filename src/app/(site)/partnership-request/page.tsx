import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { PartnershipForm } from "@/components/forms";

export const metadata: Metadata = { title: "درخواست همکاری تجاری" };

export default function PartnershipRequest() {
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["درخواست همکاری تجاری"]]} eyebrow="همکاری" title="درخواست همکاری تجاری" desc="اگر تولیدکننده، توزیع‌کننده یا بازرگان هستید و به همکاری بلندمدت علاقه دارید، اطلاعات خود را ثبت کنید." image="meet-2.jpg" />
      <section className="py-16"><div className="container-x max-w-4xl"><PartnershipForm /></div></section>
    </>
  );
}
