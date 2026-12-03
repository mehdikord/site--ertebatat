"use client";
import { useState } from "react";
import { PageHead, Panel } from "@/components/dash";
import { Field, validators } from "@/components/forms";
import { Badge } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { getMember, levelLabel } from "@/data/ops";

export default function Profile() {
  const { memberId, patchMember, members, toast, role } = useDemo();
  const m = members.find((x) => x.id === memberId) ?? getMember("m3")!;
  const [v, setV] = useState({ name: m.name, company: m.company, phone: m.phone, email: m.email, city: m.city });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [prefs, setPrefs] = useState({ sms: true, mail: true, opp: role !== "standard" });
  const set = (k: string, val: string) => { setV((x) => ({ ...x, [k]: val })); setErrs((e) => ({ ...e, [k]: "" })); };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const er = { name: validators.required(v.name), company: validators.required(v.company), phone: validators.phone(v.phone), email: validators.email(v.email) };
    setErrs(er);
    if (Object.values(er).some(Boolean)) { toast("لطفاً فیلدهای نامعتبر را اصلاح کنید.", "warn"); return; }
    patchMember(m.id, v); toast("تغییرات پروفایل (نمایشی) ذخیره شد.");
  };
  return (
    <>
      <PageHead title="پروفایل و اطلاعات همکاری" crumbs={[["پنل", "/portal"], ["پروفایل"]]} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="اطلاعات هویتی و تماس">
          <form onSubmit={save} noValidate className="grid gap-5 p-6 sm:grid-cols-2">
            <Field id="pf-n" label="نام و نام خانوادگی" error={errs.name} required><input id="pf-n" className="field" value={v.name} onChange={(e) => set("name", e.target.value)} /></Field>
            <Field id="pf-c" label="نام کسب‌وکار" error={errs.company} required><input id="pf-c" className="field" value={v.company} onChange={(e) => set("company", e.target.value)} /></Field>
            <Field id="pf-p" label="تلفن" error={errs.phone} required><input id="pf-p" className="field" value={v.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
            <Field id="pf-e" label="ایمیل" error={errs.email} required><input id="pf-e" dir="ltr" className="field text-end" value={v.email} onChange={(e) => set("email", e.target.value)} /></Field>
            <Field id="pf-ci" label="شهر"><input id="pf-ci" className="field" value={v.city} onChange={(e) => set("city", e.target.value)} /></Field>
            <div className="flex items-end"><button className="btn btn-primary w-full">ذخیره تغییرات</button></div>
          </form>
        </Panel>
        <div className="space-y-6">
          <Panel title="اطلاعات همکاری"><dl className="divide-y divide-taupe/30 text-sm">{[["سطح همکاری", levelLabel[m.level]], ["وضعیت عضویت", m.status], ["تاریخ عضویت", m.joined], ["آخرین فعالیت", m.lastActivity]].map(([k, val]) => <div key={k} className="flex justify-between gap-4 px-5 py-3"><dt className="text-muted">{k}</dt><dd className="text-end font-semibold">{val}</dd></div>)}</dl></Panel>
          <Panel title="ترجیحات اطلاع‌رسانی"><ul className="divide-y divide-taupe/30 text-sm">{([["sms", "پیامک وضعیت سفارش"], ["mail", "ایمیل پیشنهادهای قیمت"], ["opp", "اعلان فرصت‌های جدید"]] as const).map(([k, l]) => <li key={k} className="flex items-center justify-between px-5 py-3"><span>{l}</span><button role="switch" aria-checked={prefs[k]} aria-label={l} onClick={() => { setPrefs((p) => ({ ...p, [k]: !p[k] })); toast("ترجیح اعلان تغییر کرد (نمایشی).", "info"); }} className={`relative h-6 w-11 rounded-full transition ${prefs[k] ? "bg-bronze" : "bg-taupe/60"}`}><i className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${prefs[k] ? "start-0.5" : "start-[22px]"}`} /></button></li>)}</ul><p className="px-5 pb-4"><Badge tone="bronze" dot={false}>نمایشی</Badge></p></Panel>
        </div>
      </div>
    </>
  );
}
