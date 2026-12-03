"use client";
import { useState } from "react";
import { PageHead, Panel } from "@/components/dash";
import { Field } from "@/components/forms";
import { Badge } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { fa } from "@/lib/format";

export default function AdminLevels() {
  const { levels, patchLevel, members, toast } = useDemo();
  const [draft, setDraft] = useState<Record<string, { desc: string; benefits: string }>>({});
  return (
    <>
      <PageHead title="مدیریت سطوح همکاری" desc="متن مزایا نمونه است و تا تأیید نهایی مجموعه نباید به‌عنوان تعهد واقعی استفاده شود." crumbs={[["مدیریت", "/admin"], ["سطوح همکاری"]]} />
      <div className="grid gap-6 xl:grid-cols-3">
        {levels.map((l) => {
          const d = draft[l.id] ?? { desc: l.desc, benefits: l.benefits.join("\n") };
          return (
            <Panel key={l.id} title={`${l.name} — ${l.en}`} action={<Badge tone="bronze" dot={false}>{fa(members.filter((m) => m.level === l.id).length)} عضو</Badge>}>
              <div className="grid gap-4 p-5">
                <Field id={`d-${l.id}`} label="توضیح سطح"><textarea id={`d-${l.id}`} className="field" value={d.desc} onChange={(e) => setDraft({ ...draft, [l.id]: { ...d, desc: e.target.value } })} /></Field>
                <Field id={`b-${l.id}`} label="مزایا (هر خط یک مزیت)"><textarea id={`b-${l.id}`} className="field !min-h-[160px]" value={d.benefits} onChange={(e) => setDraft({ ...draft, [l.id]: { ...d, benefits: e.target.value } })} /></Field>
                <button className="btn btn-dark btn-sm" onClick={() => { patchLevel(l.id, { desc: d.desc, benefits: d.benefits.split("\n").map((x) => x.trim()).filter(Boolean) }); toast(`سطح «${l.name}» به‌روزرسانی شد (نمایشی).`); }}>ذخیره تغییرات</button>
              </div>
            </Panel>
          );
        })}
      </div>
    </>
  );
}
