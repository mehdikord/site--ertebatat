"use client";
import { useState } from "react";
import { fa, num } from "@/lib/format";

export const palette = ["#A88765", "#20201F", "#799783", "#B3A092", "#B4694F", "#7A6A5C", "#D9C4AE", "#4F6F5A"];

export function LineChart({ data, labels, unit = "", height = 220 }: { data: number[]; labels: string[]; unit?: string; height?: number }) {
  const [h, setH] = useState<number | null>(null);
  const W = 560, H = height, pad = 28;
  const max = Math.max(...data, 1) * 1.15;
  const pts = data.map((v, i) => [pad + (i * (W - pad * 2)) / Math.max(1, data.length - 1), H - 30 - (v / max) * (H - 50)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`نمودار خطی: ${labels.map((l, i) => `${l} ${fa(data[i])}`).join("، ")}`}>
        <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#A88765" stopOpacity=".35" /><stop offset="1" stopColor="#A88765" stopOpacity="0" /></linearGradient></defs>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => <line key={t} x1={pad} x2={W - pad} y1={H - 30 - t * (H - 50)} y2={H - 30 - t * (H - 50)} stroke="#B3A092" strokeOpacity=".3" />)}
        <path d={`${line} L${pts[pts.length - 1][0]},${H - 30} L${pts[0][0]},${H - 30}Z`} fill="url(#lg)" />
        <path d={line} fill="none" stroke="#86683F" strokeWidth="2.5" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" style={{ animation: "dash-draw 1.6s ease forwards" }} />
        {pts.map(([x, y], i) => (
          <g key={i} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} onFocus={() => setH(i)} onBlur={() => setH(null)} tabIndex={0}>
            <rect x={x - 24} y={0} width={48} height={H} fill="transparent" />
            <circle cx={x} cy={y} r={h === i ? 7 : 4.5} fill="#FFFDFC" stroke="#86683F" strokeWidth="2.5" />
            <text x={x} y={H - 10} textAnchor="middle" fontSize="12" fill="#71655D">{labels[i]}</text>
            {h === i && <g><rect x={x - 38} y={y - 40} width="76" height="26" rx="8" fill="#20201F" /><text x={x} y={y - 22} textAnchor="middle" fontSize="12.5" fill="#fff" fontWeight="700">{fa(data[i])} {unit}</text></g>}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function BarChart({ items, unit = "", fmt }: { items: { label: string; value: number; color?: string }[]; unit?: string; fmt?: (n: number) => string }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const f = fmt ?? ((n: number) => num(n));
  return (
    <ul className="space-y-3" role="list">
      {items.map((it, i) => (
        <li key={it.label}>
          <div className="mb-1 flex justify-between text-sm"><span>{it.label}</span><b>{f(it.value)} {unit}</b></div>
          <div className="h-3 overflow-hidden rounded-full bg-champagne" role="img" aria-label={`${it.label}: ${f(it.value)} ${unit}`}><div className="bar-grow h-full rounded-full" style={{ width: `${(it.value / max) * 100}%`, background: it.color ?? palette[i % palette.length], animationDelay: `${i * 80}ms` }} /></div>
        </li>
      ))}
    </ul>
  );
}

export function ColumnChart({ items, unit = "", height = 200, fmt }: { items: { label: string; value: number }[]; unit?: string; height?: number; fmt?: (n: number) => string }) {
  const [h, setH] = useState<number | null>(null);
  const max = Math.max(...items.map((i) => i.value), 1);
  const f = fmt ?? ((n: number) => num(n));
  return (
    <div className="flex items-end gap-3" style={{ height }} role="img" aria-label={items.map((i) => `${i.label} ${f(i.value)} ${unit}`).join("، ")}>
      {items.map((it, i) => (
        <div key={it.label} className="relative flex h-full flex-1 flex-col justify-end text-center" onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)}>
          {h === i && <span className="absolute -top-1 start-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-charcoal px-2 py-1 text-xs text-white">{f(it.value)} {unit}</span>}
          <div className="mx-auto w-full max-w-[44px] origin-bottom rounded-t-xl transition-all" style={{ height: `${Math.max(4, (it.value / max) * 82)}%`, background: h === i ? "#86683F" : "#A88765", animation: "pop .6s both", animationDelay: `${i * 70}ms` }} />
          <span className="mt-2 text-[0.72rem] text-muted">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ items, center }: { items: { label: string; value: number }[]; center?: string }) {
  const [h, setH] = useState<number | null>(null);
  const total = items.reduce((s, i) => s + i.value, 0) || 1;
  const R = 54, C = 2 * Math.PI * R;
  const segs = items.map((it, i) => {
    const len = (it.value / total) * C;
    const off = -items.slice(0, i).reduce((s, x) => s + (x.value / total) * C, 0);
    return { len, off };
  });
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0 -rotate-90" role="img" aria-label={items.map((i) => `${i.label} ${fa(i.value)}`).join("، ")}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="#EEE4D9" strokeWidth="18" />
        {items.map((it, i) => {
          const { len, off } = segs[i];
          return <circle key={it.label} cx="70" cy="70" r={R} fill="none" stroke={palette[i % palette.length]} strokeWidth={h === i ? 22 : 18} strokeDasharray={`${Math.max(0, len - 2)} ${C}`} strokeDashoffset={off} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} style={{ transition: "stroke-width .2s" }} />;
        })}
        <g className="rotate-90" style={{ transformOrigin: "70px 70px" }}><text x="70" y="68" textAnchor="middle" fontSize="22" fontWeight="800" fill="#292521">{h !== null ? fa(items[h].value) : fa(total)}</text><text x="70" y="86" textAnchor="middle" fontSize="9.5" fill="#71655D">{h !== null ? items[h].label : center ?? "مجموع"}</text></g>
      </svg>
      <ul className="min-w-[150px] flex-1 space-y-2 text-sm">
        {items.map((it, i) => <li key={it.label} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} className="flex items-center gap-2"><i className="h-3 w-3 shrink-0 rounded-full" style={{ background: palette[i % palette.length] }} /><span className="flex-1">{it.label}</span><b>{fa(it.value)}</b><span className="w-10 text-xs text-muted">{fa(Math.round((it.value / total) * 100))}٪</span></li>)}
      </ul>
    </div>
  );
}
