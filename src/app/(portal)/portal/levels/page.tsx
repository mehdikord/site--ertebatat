"use client";
import { PageHead, Panel } from "@/components/dash";
import { ClubLevels } from "@/components/forms";
import { useMine } from "@/lib/hooks";
import { levelLabel } from "@/data/ops";
import { fa } from "@/lib/format";

export default function Levels() {
  const m = useMine();
  const done = m.orders.filter((o) => o.status === "delivered").length;
  const goal = m.role === "standard" ? 2 : m.role === "professional" ? 4 : 4;
  const pct = Math.min(100, Math.round((done / goal) * 100));
  return (
    <>
      <PageHead title="سطوح همکاری" crumbs={[["پنل", "/portal"], ["سطوح همکاری"]]} />
      <Panel title="جایگاه شما" className="mb-8">
        <div className="grid gap-6 p-6 md:grid-cols-[1fr_2fr]">
          <div><p className="text-xs text-muted">سطح فعلی</p><p className="display text-4xl text-bronze-deep">{levelLabel[m.role as "standard"]}</p></div>
          <div><div className="mb-2 flex justify-between text-sm"><span>پیشرفت به سمت سطح بعدی (نمونه)</span><b>{fa(done)} از {fa(goal)} سفارش تکمیل‌شده</b></div><div className="h-3 overflow-hidden rounded-full bg-champagne"><div className="bar-grow h-full rounded-full bg-bronze" style={{ width: `${pct}%` }} /></div><p className="mt-2 text-xs text-muted">معیارهای ارتقا نمونه‌اند و توسط مجموعه تعیین می‌شوند.</p></div>
        </div>
      </Panel>
      <ClubLevels />
    </>
  );
}
