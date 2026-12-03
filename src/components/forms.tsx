"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown, CheckCircle2, Send } from "lucide-react";
import { Modal, DemoNote, Badge } from "./ui";
import { useDemo } from "@/lib/store";
import { levels, levelLabel, type Level } from "@/data/ops";
import { faqs } from "@/data/content";
import { fa } from "@/lib/format";

export const toEnDigits = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
export const validators = {
  required: (v: string) => (v.trim() ? "" : "این فیلد الزامی است."),
  email: (v: string) => (!v.trim() ? "ایمیل الزامی است." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "ایمیل واردشده معتبر نیست."),
  phone: (v: string) => (!v.trim() ? "شماره تماس الزامی است." : /^(\+?\d{8,15}|0\d{9,10})$/.test(toEnDigits(v).replace(/[\s-]/g, "")) ? "" : "شماره تماس معتبر نیست (مثال: ۰۹۱۲۰۰۰۰۰۰۰)."),
  min: (n: number) => (v: string) => (v.trim().length >= n ? "" : `حداقل ${fa(n)} نویسه وارد کنید.`),
};

export function Field({ id, label, error, help, children, required }: { id: string; label: string; error?: string; help?: string; children: ReactNode; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}{required && <span className="ms-1 text-clay" aria-hidden="true">*</span>}</label>
      {children}
      {error ? <p id={`${id}-err`} role="alert" className="field-error">{error}</p> : help ? <p className="field-help">{help}</p> : null}
    </div>
  );
}

export function SuccessPanel({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="card pop-in p-8 text-center md:p-12">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage/20 text-sage-deep"><CheckCircle2 size={34} /></span>
      <h2 className="display mt-5 text-2xl md:text-3xl">{title}</h2>
      <div className="mx-auto mt-3 max-w-lg text-muted">{children}</div>
      <div className="mt-6"><DemoNote /></div>
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}

/* ---------- FAQ ---------- */
export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-taupe/40 rounded-3xl border border-taupe/40 bg-soft">
      {faqs.map(([q, a], i) => (
        <div key={q}>
          <h3>
            <button id={`faq-b-${i}`} aria-expanded={open === i} aria-controls={`faq-p-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start font-bold hover:text-bronze-deep">
              {q}<ChevronDown size={20} className={`shrink-0 transition ${open === i ? "rotate-180 text-bronze" : ""}`} />
            </button>
          </h3>
          <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className={`grid transition-[grid-template-rows] duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden"><p className="px-6 pb-6 leading-8 text-muted">{a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Contact ---------- */
export function ContactForm() {
  const { toast } = useDemo();
  const [v, setV] = useState({ name: "", phone: "", email: "", subject: "استعلام تأمین کالا", msg: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const set = (k: string, val: string) => { setV((x) => ({ ...x, [k]: val })); if (errs[k]) setErrs((e) => ({ ...e, [k]: "" })); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = { name: validators.required(v.name), phone: validators.phone(v.phone), email: validators.email(v.email), msg: validators.min(10)(v.msg) };
    setErrs(er);
    if (Object.values(er).some(Boolean)) { toast("لطفاً خطاهای فرم را برطرف کنید.", "warn"); return; }
    setSent(true); toast("پیام نمایشی شما ثبت شد.");
  };
  if (sent) return <SuccessPanel title="پیام شما ثبت شد" actions={<button className="btn btn-ghost" onClick={() => { setSent(false); setV({ ...v, msg: "" }); }}>ارسال پیام دیگر</button>}>پیام شما فقط در همین صفحه ثبت شد و جایی ارسال نشده است. در نسخه واقعی، کارشناس ظرف یک روز کاری پاسخ می‌دهد.</SuccessPanel>;
  return (
    <form onSubmit={submit} noValidate className="card grid gap-5 p-6 md:grid-cols-2 md:p-9">
      <Field id="c-name" label="نام و نام خانوادگی" required error={errs.name}><input id="c-name" className="field" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errs.name} aria-describedby={errs.name ? "c-name-err" : undefined} autoComplete="name" /></Field>
      <Field id="c-phone" label="شماره تماس" required error={errs.phone}><input id="c-phone" inputMode="tel" className="field" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errs.phone} autoComplete="tel" /></Field>
      <Field id="c-email" label="ایمیل" required error={errs.email}><input id="c-email" type="email" dir="ltr" className="field text-end" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errs.email} autoComplete="email" /></Field>
      <Field id="c-sub" label="موضوع"><select id="c-sub" className="field" value={v.subject} onChange={(e) => set("subject", e.target.value)}>{["استعلام تأمین کالا", "همکاری تجاری", "پیگیری سفارش", "سایر موارد"].map((s) => <option key={s}>{s}</option>)}</select></Field>
      <div className="md:col-span-2"><Field id="c-msg" label="پیام شما" required error={errs.msg}><textarea id="c-msg" className="field" value={v.msg} onChange={(e) => set("msg", e.target.value)} aria-invalid={!!errs.msg} /></Field></div>
      <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2"><DemoNote /><button className="btn btn-primary"><Send size={16} />ارسال پیام</button></div>
    </form>
  );
}

/* ---------- Opportunity inquiry ---------- */
export function OppInquiry({ slug, title, locked }: { slug: string; title: string; locked?: Level | "all" }) {
  const { inquire, inquired, toast, role } = useDemo();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(""); const [phone, setPhone] = useState(""); const [err, setErr] = useState<{ n?: string; p?: string }>({});
  const done = inquired.includes(slug);
  const order: Record<string, number> = { all: 0, standard: 0, professional: 1, strategic: 2, admin: 3 };
  const blocked = locked && locked !== "all" && (role ? order[role] < order[locked] : true);
  const submit = () => {
    const e = { n: validators.required(name), p: validators.phone(phone) };
    setErr({ n: e.n, p: e.p });
    if (e.n || e.p) return;
    inquire(slug); setOpen(false); toast("درخواست استعلام فرصت (نمایشی) ثبت شد.");
  };
  return (
    <>
      {blocked && <p className="mb-3 rounded-2xl border border-bronze/40 bg-bronze/10 p-3 text-sm text-bronze-deep">این فرصت در سطح «{levelLabel[locked as Level]}» نمایش داده می‌شود. برای تجربه آن، از صفحه <Link href="/login" className="font-bold underline">ورود آزمایشی</Link> با حساب مناسب وارد شوید؛ با این حال می‌توانید استعلام نمایشی ثبت کنید.</p>}
      <button className={`btn w-full ${done ? "btn-sage" : "btn-primary"}`} onClick={() => !done && setOpen(true)} disabled={false}>{done ? <><Check size={16} />استعلام ثبت شد</> : "ثبت استعلام همکاری"}</button>
      <Modal open={open} onClose={() => setOpen(false)} title="استعلام همکاری" footer={<><button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>انصراف</button><button className="btn btn-primary btn-sm" onClick={submit}>ثبت استعلام</button></>}>
        <p className="mb-4 font-semibold text-ink">{title}</p>
        <div className="grid gap-4">
          <Field id="oi-n" label="نام و نام خانوادگی" required error={err.n}><input id="oi-n" className="field" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field id="oi-p" label="شماره تماس" required error={err.p}><input id="oi-p" inputMode="tel" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
          <DemoNote />
        </div>
      </Modal>
    </>
  );
}

/* ---------- Club levels ---------- */
export function ClubLevels() {
  const { role, levels: lv, toast } = useDemo();
  const current = role && role !== "admin" ? role : null;
  const [pick, setPick] = useState<Level | null>(null);
  const [chosen, setChosen] = useState<Level | null>(null);
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-3">
        {lv.map((l, i) => {
          const featured = l.id === "professional";
          return (
            <article key={l.id} className={`relative flex flex-col rounded-[28px] p-8 ${featured ? "dark-surface bg-charcoal text-soft shadow-[var(--shadow-lift)] lg:-translate-y-4" : "card"}`}>
              {featured && <span className="absolute -top-3 start-8 rounded-full bg-bronze px-3 py-1 text-xs font-bold text-white">پیشنهادی (نمونه)</span>}
              <p className="brand-font text-sm font-bold tracking-widest text-bronze">{fa(`0${i + 1}`)} — {l.en.toUpperCase()}</p>
              <h3 className="display mt-2 text-3xl">{l.name}</h3>
              <p className={`mt-3 text-sm leading-7 ${featured ? "text-sand" : "text-muted"}`}>{l.desc}</p>
              <ul className="mt-6 space-y-3 text-sm">{l.benefits.map((b) => <li key={b} className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-bronze" />{b}</li>)}</ul>
              <p className={`mt-6 border-t pt-4 text-xs ${featured ? "border-white/15 text-taupe" : "border-taupe/40 text-muted"}`}>شرط ورود: {l.condition}</p>
              <button onClick={() => setPick(l.id)} disabled={chosen === l.id || current === l.id} className={`btn mt-5 ${featured ? "btn-primary" : "btn-dark"}`}>{current === l.id ? "سطح فعلی شما (نمونه)" : chosen === l.id ? "درخواست ثبت شد" : "درخواست این سطح"}</button>
            </article>
          );
        })}
      </div>
      <Modal open={!!pick} onClose={() => setPick(null)} title="درخواست سطح همکاری" footer={<><button className="btn btn-ghost btn-sm" onClick={() => setPick(null)}>انصراف</button><button className="btn btn-primary btn-sm" onClick={() => { setChosen(pick); toast(`درخواست سطح «${levelLabel[pick!]}» به‌صورت نمایشی ثبت شد.`); setPick(null); }}>تأیید درخواست</button></>}>
        درخواست شما برای سطح <b className="text-ink">{pick && levelLabel[pick]}</b> ثبت می‌شود. در نسخه واقعی، ارزیابی و تأیید توسط مجموعه انجام خواهد شد. <div className="mt-3"><DemoNote /></div>
      </Modal>
    </>
  );
}

/* ---------- Partnership request ---------- */
export function PartnershipForm() {
  const { toast } = useDemo();
  const [v, setV] = useState({ company: "", kind: "تولیدکننده", volume: "کمتر از ۵۰ هزار دلار", name: "", phone: "", email: "", note: "" });
  const [mk, setMk] = useState<string[]>(["چین"]);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [ref, setRef] = useState("");
  const set = (k: string, val: string) => { setV((x) => ({ ...x, [k]: val })); setErrs((e) => ({ ...e, [k]: "" })); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = { company: validators.required(v.company), name: validators.required(v.name), phone: validators.phone(v.phone), email: validators.email(v.email), note: validators.min(15)(v.note), mk: mk.length ? "" : "حداقل یک بازار را انتخاب کنید." };
    setErrs(er);
    if (Object.values(er).some(Boolean)) { toast("لطفاً خطاهای فرم را برطرف کنید.", "warn"); return; }
    setRef("PRT-2026-0207"); toast("درخواست همکاری نمایشی ثبت شد.");
  };
  if (ref) return <SuccessPanel title="درخواست همکاری ثبت شد" actions={<><Link href="/club" className="btn btn-dark">آشنایی با باشگاه</Link><Link href="/login" className="btn btn-ghost">ورود آزمایشی</Link></>}>شماره پیگیری نمایشی شما: <b className="ltr text-ink">{ref}</b></SuccessPanel>;
  return (
    <form onSubmit={submit} noValidate className="card grid gap-5 p-6 md:grid-cols-2 md:p-9">
      <Field id="p-co" label="نام شرکت یا کسب‌وکار" required error={errs.company}><input id="p-co" className="field" value={v.company} onChange={(e) => set("company", e.target.value)} aria-invalid={!!errs.company} /></Field>
      <Field id="p-kind" label="نوع فعالیت"><select id="p-kind" className="field" value={v.kind} onChange={(e) => set("kind", e.target.value)}>{["تولیدکننده", "توزیع‌کننده", "خرده‌فروش", "پیمانکار", "بازرگان"].map((s) => <option key={s}>{s}</option>)}</select></Field>
      <fieldset className="md:col-span-1"><legend className="field-label">بازارهای موردعلاقه</legend><div className="flex gap-3">{["چین", "امارات"].map((m) => <label key={m} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm ${mk.includes(m) ? "border-bronze bg-bronze/10" : "border-taupe"}`}><input type="checkbox" className="accent-[#86683f]" checked={mk.includes(m)} onChange={() => setMk((x) => (x.includes(m) ? x.filter((i) => i !== m) : [...x, m]))} />{m}</label>)}</div>{errs.mk && <p role="alert" className="field-error">{errs.mk}</p>}</fieldset>
      <Field id="p-vol" label="حجم خرید سالانه (برآورد)"><select id="p-vol" className="field" value={v.volume} onChange={(e) => set("volume", e.target.value)}>{["کمتر از ۵۰ هزار دلار", "۵۰ تا ۲۵۰ هزار دلار", "۲۵۰ هزار تا ۱ میلیون دلار", "بیش از ۱ میلیون دلار"].map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field id="p-name" label="نام رابط" required error={errs.name}><input id="p-name" className="field" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errs.name} /></Field>
      <Field id="p-phone" label="شماره تماس" required error={errs.phone}><input id="p-phone" inputMode="tel" className="field" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errs.phone} /></Field>
      <div className="md:col-span-2"><Field id="p-email" label="ایمیل" required error={errs.email}><input id="p-email" type="email" dir="ltr" className="field text-end" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errs.email} /></Field></div>
      <div className="md:col-span-2"><Field id="p-note" label="زمینه همکاری مدنظر" required error={errs.note} help="هدف، کالاها و انتظار خود از همکاری را شرح دهید."><textarea id="p-note" className="field" value={v.note} onChange={(e) => set("note", e.target.value)} aria-invalid={!!errs.note} /></Field></div>
      <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2"><DemoNote /><button className="btn btn-primary"><Send size={16} />ثبت درخواست همکاری</button></div>
    </form>
  );
}

export { Badge, levels };
