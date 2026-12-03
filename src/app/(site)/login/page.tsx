"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserRound, Crown, Briefcase, ShieldCheck } from "lucide-react";
import { PageHero, DemoNote } from "@/components/ui";
import { useDemo, type Role } from "@/lib/store";
import { demoAccounts, getMember } from "@/data/ops";

const icons = { standard: UserRound, professional: Briefcase, strategic: Crown, admin: ShieldCheck };

export default function Login() {
  const { login, role, logout, toast } = useDemo();
  const router = useRouter();
  const enter = (r: Role) => { login(r); toast(`ورود نمایشی با نقش «${demoAccounts.find((a) => a.role === r)?.title}» انجام شد.`); router.push(r === "admin" ? "/admin" : "/portal"); };
  return (
    <>
      <PageHero crumbs={[["خانه", "/"], ["ورود آزمایشی"]]} eyebrow="ورود آزمایشی اعضا" title="یک نقش نمایشی انتخاب کنید" desc="بدون رمز عبور و بدون ثبت‌نام واقعی. نقش انتخابی تعیین می‌کند چه رابط و داده‌های نمونه‌ای ببینید." image="meet-3.jpg" />
      <section className="py-20">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><DemoNote>حساب‌های زیر کاملاً فرضی هستند.</DemoNote>{role && <button onClick={() => { logout(); toast("از حساب نمایشی خارج شدید.", "info"); }} className="btn btn-ghost btn-sm">خروج از نقش فعلی</button>}</div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demoAccounts.map((a) => {
              const Icon = icons[a.role]; const m = a.memberId ? getMember(a.memberId) : null;
              return (
                <button key={a.role} onClick={() => enter(a.role)} aria-pressed={role === a.role} className={`card group flex flex-col p-7 text-start transition hover:-translate-y-1 hover:border-bronze hover:shadow-[var(--shadow-lift)] ${role === a.role ? "!border-bronze ring-2 ring-bronze/40" : ""}`}>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne text-bronze-deep transition group-hover:bg-bronze group-hover:text-white"><Icon size={26} /></span>
                  <p className="brand-font mt-5 text-sm font-bold tracking-widest text-bronze">{a.tag.toUpperCase()}</p>
                  <h2 className="mt-1 text-xl font-bold">{a.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted">{a.desc}</p>
                  <p className="mt-4 border-t border-taupe/30 pt-3 text-xs text-muted">{m ? `${m.name} — ${m.company}` : "حساب مدیریت نمونه"}</p>
                  <span className="mt-4 flex items-center gap-1 text-sm font-semibold">ورود <ArrowLeft size={15} /></span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
