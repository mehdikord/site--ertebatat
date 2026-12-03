"use client";
import Link from "next/link";
import { Lock } from "lucide-react";
import { PageHead } from "@/components/dash";
import { OpportunityCard } from "@/components/cards";
import { useDemo } from "@/lib/store";
import { opportunities } from "@/data/content";
import { levelLabel } from "@/data/ops";

const rank = { standard: 0, professional: 1, strategic: 2, admin: 3 } as const;
export default function PortalOpps() {
  const { role, oppPublished } = useDemo();
  const r = rank[(role ?? "standard") as keyof typeof rank];
  const list = opportunities.filter((o) => oppPublished[o.slug] !== false);
  return (
    <>
      <PageHead title="فرصت‌های اختصاصی" desc="فرصت‌های متناسب با سطح همکاری شما. موارد قفل‌شده با ارتقای سطح نمایش داده می‌شوند." crumbs={[["پنل", "/portal"], ["فرصت‌های اختصاصی"]]} />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {list.map((o) => {
          const need = o.level === "all" ? 0 : rank[o.level];
          const locked = need > r;
          return (
            <div key={o.slug} className="relative">
              <div className={locked ? "pointer-events-none select-none opacity-50 blur-[1.5px]" : ""}><OpportunityCard o={o} href={`/opportunities/${o.slug}`} /></div>
              {locked && <div className="absolute inset-0 grid place-items-center p-6 text-center"><div className="rounded-2xl bg-charcoal/90 p-5 text-soft shadow-xl"><Lock className="mx-auto text-bronze" /><p className="mt-2 text-sm font-bold">ویژه سطح «{levelLabel[o.level as "professional"]}»</p><Link href="/portal/levels" className="btn btn-primary btn-sm mt-3">مشاهده سطوح</Link></div></div>}
            </div>
          );
        })}
      </div>
    </>
  );
}
