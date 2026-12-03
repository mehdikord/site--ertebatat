"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ImagePlus, X } from "lucide-react";
import { Field, validators, toEnDigits, SuccessPanel } from "./forms";
import { DemoNote } from "./ui";
import { categories, getProduct, catName } from "@/data/catalog";
import { specialists, TODAY, type Req } from "@/data/ops";
import { useDemo } from "@/lib/store";
import { fa } from "@/lib/format";

const STEPS = ["اطلاعات کالا", "مقدار و مشخصات", "مبدأ و ترجیحات", "اطلاعات متقاضی", "بازبینی و ثبت"];
const BUDGETS = ["کمتر از ۱۰ هزار دلار", "۱۰ تا ۵۰ هزار دلار", "۵۰ تا ۲۰۰ هزار دلار", "بیش از ۲۰۰ هزار دلار", "نیاز به پیشنهاد دارم"];
const PREFS = ["تأمین مستقیم از کارخانه", "تأمین از توزیع‌کننده", "نیاز به نمونه پیش از سفارش", "نیاز به بازرسی کیفیت", "برچسب و بسته‌بندی اختصاصی"];

export default function SourcingWizard() {
  const sp = useSearchParams();
  const router = useRouter();
  const { addRequest, requests, memberId, login, role, toast } = useDemo();
  const [step, setStep] = useState(0);
  const [v, setV] = useState({ product: "", category: "", desc: "", qty: "", unit: "دستگاه", budget: BUDGETS[4], specs: "", origin: "چین", delivery: "عادی", name: "", business: "", phone: "", email: "", notes: "" });
  const [prefs, setPrefs] = useState<string[]>([]);
  const [file, setFile] = useState<{ name: string; size: number; url: string } | null>(null);
  const [agree, setAgree] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    const p = getProduct(sp.get("product") ?? "");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p) setV((x) => ({ ...x, product: p.name, category: p.category, origin: p.origin }));
  }, [sp]);
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url); }, [file]);

  const set = (k: string, val: string) => { setV((x) => ({ ...x, [k]: val })); setErrs((e) => ({ ...e, [k]: "" })); };
  const nextId = useMemo(() => `REQ-2026-${Math.max(1041, ...requests.map((r) => +r.id.split("-")[2])) + 1}`, [requests]);

  const check = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) { e.product = validators.min(3)(v.product); e.category = v.category ? "" : "دسته محصول را انتخاب کنید."; e.desc = validators.min(10)(v.desc); }
    if (s === 1) { const n = +toEnDigits(v.qty); e.qty = !v.qty.trim() ? "مقدار الزامی است." : !(n > 0) ? "مقدار باید عددی بزرگ‌تر از صفر باشد." : ""; }
    if (s === 3) { e.name = validators.required(v.name); e.business = validators.required(v.business); e.phone = validators.phone(v.phone); e.email = validators.email(v.email); }
    if (s === 4) e.agree = agree ? "" : "برای ثبت، آگاهی از نمایشی بودن درخواست را تأیید کنید.";
    setErrs(e);
    return !Object.values(e).some(Boolean);
  };
  const next = () => { if (check(step)) { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); } else toast("لطفاً خطاهای مرحله را برطرف کنید.", "warn"); };
  const pick = (f?: File) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setErrs((e) => ({ ...e, file: "فقط فایل تصویری انتخاب کنید." })); return; }
    if (file) URL.revokeObjectURL(file.url);
    setFile({ name: f.name, size: f.size, url: URL.createObjectURL(f) }); setErrs((e) => ({ ...e, file: "" }));
  };
  const submit = () => {
    if (!check(4)) return;
    const r: Req = { id: nextId, customerId: memberId ?? "m3", product: v.product, category: v.category, qty: +toEnDigits(v.qty), unit: v.unit, origin: v.origin === "هر دو" ? "چین / امارات" : v.origin, date: TODAY, priority: v.delivery as Req["priority"], stage: 0, specialist: specialists[0], budget: v.budget };
    addRequest(r); setDone(r.id); toast(`درخواست ${r.id} (نمایشی) ثبت شد.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const track = () => { if (!role) login("standard"); router.push(`/portal/requests/${done}`); };

  if (done) return (
    <SuccessPanel title="درخواست شما ثبت شد" actions={<><button onClick={track} className="btn btn-primary">مشاهده وضعیت درخواست</button><button onClick={() => router.push("/products")} className="btn btn-ghost">بازگشت به کاتالوگ</button></>}>
      <p>شماره درخواست نمایشی شما:</p>
      <p className="my-3 inline-block rounded-2xl border border-bronze/40 bg-bronze/10 px-6 py-3 text-2xl font-bold tracking-wider text-bronze-deep"><span className="ltr">{done}</span></p>
      <p className="text-sm">برای دیدن روند پیگیری، دکمه بالا شما را به پنل نمایشی مشتری می‌برد.</p>
    </SuccessPanel>
  );

  return (
    <div className="mx-auto max-w-3xl">
      <ol className="mb-8 grid grid-cols-5 gap-1" aria-label="مراحل ثبت درخواست">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className="text-center">
            <span className={`mx-auto grid h-9 w-9 place-items-center rounded-full border text-sm font-bold transition ${i < step ? "border-bronze bg-bronze text-white" : i === step ? "border-charcoal bg-charcoal text-ivory" : "border-taupe text-muted"}`}>{i < step ? <Check size={16} /> : fa(i + 1)}</span>
            <span className={`mt-2 hidden text-[0.74rem] sm:block ${i === step ? "font-bold" : "text-muted"}`}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mb-3 text-center text-sm font-bold sm:hidden">{STEPS[step]}</p>
      <div className="card p-6 md:p-9">
        <div className="mb-6"><DemoNote>درخواست نمایشی است — هیچ داده‌ای به سرور ارسال نمی‌شود.</DemoNote></div>
        <div key={step} className="pop-in grid gap-5">
          {step === 0 && <>
            <Field id="w-product" label="نام کالا" required error={errs.product} help="نام یا مدل دقیق را بنویسید."><input id="w-product" className="field" value={v.product} onChange={(e) => set("product", e.target.value)} aria-invalid={!!errs.product} /></Field>
            <Field id="w-cat" label="دسته محصول" required error={errs.category}><select id="w-cat" className="field" value={v.category} onChange={(e) => set("category", e.target.value)} aria-invalid={!!errs.category}><option value="">انتخاب کنید…</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
            <Field id="w-desc" label="توضیح کالا" required error={errs.desc} help="کاربرد، صنعت مصرف‌کننده و ویژگی‌های مهم."><textarea id="w-desc" className="field" value={v.desc} onChange={(e) => set("desc", e.target.value)} aria-invalid={!!errs.desc} /></Field>
          </>}
          {step === 1 && <>
            <div className="grid grid-cols-[1fr_140px] gap-4">
              <Field id="w-qty" label="مقدار موردنیاز" required error={errs.qty}><input id="w-qty" inputMode="numeric" className="field" value={v.qty} onChange={(e) => set("qty", e.target.value)} aria-invalid={!!errs.qty} /></Field>
              <Field id="w-unit" label="واحد"><select id="w-unit" className="field" value={v.unit} onChange={(e) => set("unit", e.target.value)}>{["دستگاه", "عدد", "دست", "تن", "متر", "کارتن"].map((u) => <option key={u}>{u}</option>)}</select></Field>
            </div>
            <Field id="w-budget" label="بازه بودجه"><select id="w-budget" className="field" value={v.budget} onChange={(e) => set("budget", e.target.value)}>{BUDGETS.map((u) => <option key={u}>{u}</option>)}</select></Field>
            <Field id="w-specs" label="مشخصات فنی" help="ابعاد، ظرفیت، ولتاژ، استاندارد یا هر نیاز فنی دیگر (اختیاری)."><textarea id="w-specs" className="field" value={v.specs} onChange={(e) => set("specs", e.target.value)} /></Field>
          </>}
          {step === 2 && <>
            <fieldset><legend className="field-label">کشور مبدأ ترجیحی</legend><div className="grid grid-cols-3 gap-3">{["چین", "امارات", "هر دو"].map((o) => <label key={o} className={`cursor-pointer rounded-2xl border p-4 text-center font-semibold transition ${v.origin === o ? "border-bronze bg-bronze/10" : "border-taupe hover:border-bronze"}`}><input type="radio" name="origin" className="sr-only" checked={v.origin === o} onChange={() => set("origin", o)} />{o}</label>)}</div></fieldset>
            <fieldset><legend className="field-label">ترجیحات تأمین</legend><div className="grid gap-2 sm:grid-cols-2">{PREFS.map((p) => <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm ${prefs.includes(p) ? "border-bronze bg-bronze/10" : "border-taupe"}`}><input type="checkbox" className="accent-[#86683f]" checked={prefs.includes(p)} onChange={() => setPrefs((x) => (x.includes(p) ? x.filter((i) => i !== p) : [...x, p]))} />{p}</label>)}</div></fieldset>
            <Field id="w-del" label="اولویت زمانی"><select id="w-del" className="field" value={v.delivery} onChange={(e) => set("delivery", e.target.value)}><option>عادی</option><option>بالا</option><option>فوری</option></select></Field>
          </>}
          {step === 3 && <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="w-name" label="نام و نام خانوادگی" required error={errs.name}><input id="w-name" className="field" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errs.name} /></Field>
              <Field id="w-biz" label="نام کسب‌وکار" required error={errs.business}><input id="w-biz" className="field" autoComplete="organization" value={v.business} onChange={(e) => set("business", e.target.value)} aria-invalid={!!errs.business} /></Field>
              <Field id="w-phone" label="شماره تماس" required error={errs.phone}><input id="w-phone" inputMode="tel" className="field" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errs.phone} /></Field>
              <Field id="w-email" label="ایمیل" required error={errs.email}><input id="w-email" type="email" dir="ltr" className="field text-end" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errs.email} /></Field>
            </div>
            <div>
              <span className="field-label">تصویر مرجع کالا (اختیاری)</span>
              {file ? (
                <div className="flex items-center gap-4 rounded-2xl border border-taupe bg-soft p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={file.url} alt="پیش‌نمایش تصویر انتخاب‌شده" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1 text-sm"><p className="truncate font-semibold"><span className="ltr">{file.name}</span></p><p className="text-xs text-muted">{fa(Math.max(1, Math.round(file.size / 1024)))} کیلوبایت — فقط پیش‌نمایش محلی</p></div>
                  <button type="button" onClick={() => setFile(null)} aria-label="حذف فایل" className="rounded-full p-2 hover:bg-champagne"><X size={18} /></button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-taupe bg-soft/60 p-8 text-center text-sm text-muted hover:border-bronze">
                  <ImagePlus className="text-bronze-deep" /><span>برای انتخاب تصویر کلیک کنید</span>
                  <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
                </label>
              )}
              {errs.file && <p role="alert" className="field-error">{errs.file}</p>}
            </div>
            <Field id="w-notes" label="توضیحات تکمیلی"><textarea id="w-notes" className="field" value={v.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
          </>}
          {step === 4 && <>
            <h2 className="text-lg font-bold">بازبینی نهایی</h2>
            <dl className="divide-y divide-taupe/30 rounded-2xl border border-taupe/40 bg-ivory text-sm">
              {([["کالا", v.product], ["دسته", catName(v.category)], ["مقدار", `${fa(v.qty)} ${v.unit}`], ["بودجه", v.budget], ["مبدأ", v.origin], ["ترجیحات", prefs.join("، ") || "—"], ["اولویت", v.delivery], ["متقاضی", `${v.name} — ${v.business}`], ["تماس", `${v.phone} / ${v.email}`], ["تصویر مرجع", file?.name ?? "—"]] as const).map(([k, val]) => <div key={k} className="flex gap-4 px-4 py-3"><dt className="w-24 shrink-0 text-muted">{k}</dt><dd className="font-semibold">{val}</dd></div>)}
            </dl>
            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" className="mt-1.5 accent-[#86683f]" checked={agree} onChange={(e) => { setAgree(e.target.checked); setErrs((x) => ({ ...x, agree: "" })); }} />می‌دانم که این درخواست نمایشی است و هیچ سفارش یا تعهد واقعی ثبت نمی‌شود.</label>
              {errs.agree && <p role="alert" className="field-error">{errs.agree}</p>}
            </div>
          </>}
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-taupe/30 pt-6">
          <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowRight size={16} />مرحله قبل</button>
          {step < 4 ? <button type="button" className="btn btn-dark" onClick={next}>مرحله بعد<ArrowLeft size={16} /></button> : <button type="button" className="btn btn-primary" onClick={submit}>ثبت نهایی درخواست</button>}
        </div>
      </div>
    </div>
  );
}
