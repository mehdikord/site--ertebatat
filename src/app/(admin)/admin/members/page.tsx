"use client";
import { useMemo, useState } from "react";
import { Search, Pencil } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { Badge, Modal, EmptyState } from "@/components/ui";
import { Field, validators } from "@/components/forms";
import { useDemo } from "@/lib/store";
import { levelLabel, type Member, type Level } from "@/data/ops";

export default function Members() {
  const { members, patchMember, toast, requests } = useDemo();
  const [q, setQ] = useState(""); const [lv, setLv] = useState(""); const [edit, setEdit] = useState<Member | null>(null);
  const [f, setF] = useState<Member | null>(null); const [err, setErr] = useState<Record<string, string>>({});
  const list = useMemo(() => members.filter((m) => (!lv || m.level === lv) && (!q || [m.name, m.company, m.city, m.email].some((x) => x.includes(q)))), [members, q, lv]);
  const open = (m: Member) => { setEdit(m); setF({ ...m }); setErr({}); };
  const save = () => {
    if (!f) return;
    const e = { name: validators.required(f.name), email: validators.email(f.email), phone: validators.phone(f.phone) };
    setErr(e); if (Object.values(e).some(Boolean)) return;
    patchMember(f.id, f); setEdit(null); toast(`پروفایل ${f.name} (نمایشی) ویرایش شد.`);
  };
  return (
    <>
      <PageHead title="مدیریت اعضا" crumbs={[["مدیریت", "/admin"], ["اعضا"]]} />
      <Panel>
        <div className="flex flex-wrap gap-3 border-b border-taupe/30 p-4">
          <div className="relative min-w-[220px] flex-1"><label htmlFor="mq" className="sr-only">جست‌وجوی عضو</label><Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" /><input id="mq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="نام، شرکت، شهر یا ایمیل" className="field !min-h-[42px] !ps-9" /></div>
          <label className="sr-only" htmlFor="ml">سطح</label>
          <select id="ml" value={lv} onChange={(e) => setLv(e.target.value)} className="field !min-h-[42px] sm:w-48"><option value="">همه سطوح</option>{(["standard", "professional", "strategic"] as Level[]).map((l) => <option key={l} value={l}>{levelLabel[l]}</option>)}</select>
        </div>
        {list.length ? (
          <table className="data-table stack">
            <thead><tr><th>عضو</th><th>شرکت</th><th>سطح</th><th>وضعیت</th><th>تماس</th><th>درخواست‌ها</th><th>آخرین فعالیت</th><th /></tr></thead>
            <tbody>{list.map((m) => <tr key={m.id}>
              <td data-label="عضو" className="font-bold">{m.name}<span className="block text-xs font-normal text-muted">{m.city}</span></td>
              <td data-label="شرکت" className="max-w-[200px]">{m.company}</td>
              <td data-label="سطح"><Badge tone={m.level === "strategic" ? "dark" : m.level === "professional" ? "bronze" : "neutral"} dot={false}>{levelLabel[m.level]}</Badge></td>
              <td data-label="وضعیت"><Badge tone={m.status === "فعال" ? "sage" : m.status === "تعلیق" ? "clay" : "sand"}>{m.status}</Badge></td>
              <td data-label="تماس" className="text-xs"><span className="ltr">{m.email}</span><br />{m.phone}</td>
              <td data-label="درخواست‌ها">{requests.filter((r) => r.customerId === m.id).length.toLocaleString("fa-IR")}</td>
              <td data-label="آخرین فعالیت" className="max-w-[200px] text-xs text-muted">{m.lastActivity}</td>
              <td><button className="btn btn-ghost btn-sm" onClick={() => open(m)}><Pencil size={13} />ویرایش</button></td>
            </tr>)}</tbody>
          </table>
        ) : <div className="p-6"><EmptyState title="عضوی یافت نشد" /></div>}
      </Panel>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="ویرایش نمایشی پروفایل" footer={<><button className="btn btn-ghost btn-sm" onClick={() => setEdit(null)}>انصراف</button><button className="btn btn-primary btn-sm" onClick={save}>ذخیره</button></>}>
        {f && <div className="grid gap-4">
          <Field id="e-n" label="نام" error={err.name}><input id="e-n" className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <Field id="e-c" label="شرکت"><input id="e-c" className="field" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-4"><Field id="e-p" label="تلفن" error={err.phone}><input id="e-p" className="field" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field><Field id="e-e" label="ایمیل" error={err.email}><input id="e-e" dir="ltr" className="field text-end" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field></div>
          <div className="grid grid-cols-2 gap-4"><Field id="e-l" label="سطح"><select id="e-l" className="field" value={f.level} onChange={(e) => setF({ ...f, level: e.target.value as Level })}>{(["standard", "professional", "strategic"] as Level[]).map((l) => <option key={l} value={l}>{levelLabel[l]}</option>)}</select></Field><Field id="e-s" label="وضعیت"><select id="e-s" className="field" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as Member["status"] })}>{["فعال", "در انتظار تأیید", "تعلیق"].map((l) => <option key={l}>{l}</option>)}</select></Field></div>
        </div>}
      </Modal>
    </>
  );
}
