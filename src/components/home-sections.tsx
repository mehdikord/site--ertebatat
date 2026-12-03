"use client";
import { useEffect, useRef, useState } from "react";
import { Anchor, Clock3, MapPin } from "lucide-react";
import { fa } from "@/lib/format";
import { useCountUp } from "./ui";

const nodes = {
  shanghai: { x: 840, y: 150, n: "شانگهای / نینگبو", note: "مبدأ تولید" },
  shenzhen: { x: 790, y: 262, n: "شنژن / گوانگژو", note: "مبدأ تولید و قطعات" },
  jebel: { x: 430, y: 292, n: "جبل‌علی، دبی", note: "مرکز توزیع منطقه‌ای" },
  bandar: { x: 372, y: 214, n: "بندرعباس", note: "درگاه ورود" },
  tehran: { x: 322, y: 120, n: "تهران", note: "مقصد" },
} as const;
const routes = [
  { id: "cn-ir", label: "چین ← بندرعباس ← تهران", eta: "۳۵ تا ۵۰ روز (برآورد نمونه)", d: "M840 150 C700 250 560 300 430 270 C410 255 390 240 372 214 L322 120", pts: ["shanghai", "bandar", "tehran"] as const },
  { id: "cn-ae", label: "چین ← جبل‌علی (دبی)", eta: "۲۲ تا ۳۰ روز (برآورد نمونه)", d: "M790 262 C690 330 560 330 430 292", pts: ["shenzhen", "jebel"] as const },
  { id: "ae-ir", label: "دبی ← بندرعباس ← ایران", eta: "۵ تا ۱۰ روز (برآورد نمونه)", d: "M430 292 C405 265 385 240 372 214 L322 120", pts: ["jebel", "bandar", "tehran"] as const },
];

export function TradeRoute() {
  const [r, setR] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const route = routes[r];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <div role="tablist" aria-label="مسیرهای تجاری" className="space-y-3">
          {routes.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === r} onClick={() => setR(i)} className={`w-full rounded-2xl border p-4 text-start transition ${i === r ? "border-bronze bg-white/10" : "border-white/15 hover:border-white/40"}`}>
              <span className="flex items-center gap-2 font-bold text-soft"><Anchor size={16} className="text-bronze" />{x.label}</span>
              {i === r && <span className="fade-up mt-2 flex items-center gap-2 text-sm text-sand" style={{ ["--wd" as string]: "0s" }}><Clock3 size={14} />{x.eta}</span>}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-taupe">زمان‌ها صرفاً نمونه‌اند و به فصل، مسیر، ظرفیت حمل و قوانین روز بستگی دارند.</p>
      </div>
      <div
        className="relative [perspective:1200px]"
        onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY - b.top) / b.height - 0.5) * -6, y: ((e.clientX - b.left) / b.width - 0.5) * 8 }); }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#262524] shadow-2xl transition-transform duration-300" style={{ transform: `rotateX(${14 + tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <svg viewBox="0 0 1000 440" className="block w-full" role="img" aria-label={`نقشه مسیر ${route.label}`}>
            <defs>
              <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#E7D7C8" opacity=".14" /></pattern>
              <linearGradient id="land" x1="0" x2="1"><stop offset="0" stopColor="#A88765" stopOpacity=".05" /><stop offset="1" stopColor="#A88765" stopOpacity=".16" /></linearGradient>
            </defs>
            <rect width="1000" height="440" fill="url(#dots)" />
            {/* abstract landmasses */}
            <path d="M60 60 C200 20 300 40 340 90 C360 150 300 190 330 240 C350 290 410 330 460 330 C470 380 400 420 340 400 C260 360 200 300 120 270 C60 220 20 120 60 60Z" fill="url(#land)" stroke="#E7D7C8" strokeOpacity=".15" />
            <path d="M600 40 C760 10 940 30 980 110 C990 200 930 260 880 320 C820 360 740 340 700 290 C640 230 560 150 600 40Z" fill="url(#land)" stroke="#E7D7C8" strokeOpacity=".15" />
            {routes.map((x, i) => <path key={x.id} d={x.d} fill="none" stroke="#E7D7C8" strokeOpacity={i === r ? 0.0 : 0.15} strokeWidth="1.5" strokeDasharray="4 6" />)}
            <path key={route.id} d={route.d} fill="none" stroke="#A88765" strokeWidth="3" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" style={{ animation: "dash-draw 2.4s ease forwards" }} />
            <circle r="7" fill="#FFFDFC" key={`m${route.id}`}><animateMotion dur="5s" repeatCount="indefinite" path={route.d} /></circle>
            {Object.entries(nodes).map(([k, n]) => {
              const on = (route.pts as readonly string[]).includes(k);
              return (
                <g key={k} opacity={on ? 1 : 0.35}>
                  {on && <circle cx={n.x} cy={n.y} r="14" fill="none" stroke="#A88765" strokeOpacity=".6"><animate attributeName="r" values="8;22" dur="2.4s" repeatCount="indefinite" /><animate attributeName="stroke-opacity" values=".7;0" dur="2.4s" repeatCount="indefinite" /></circle>}
                  <circle cx={n.x} cy={n.y} r="6" fill={on ? "#A88765" : "#B3A092"} stroke="#FFFDFC" strokeWidth="2" />
                  <text x={n.x} y={n.y - 18} textAnchor="middle" fill="#FFFDFC" fontSize="17" fontWeight="600">{n.n}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2 text-xs text-sand">
          {route.pts.map((k) => <li key={k} className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1"><MapPin size={12} className="text-bronze" />{nodes[k].n} — {nodes[k].note}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function Stats({ items, light = false }: { items: { v: number; l: string; suffix?: string }[]; light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {items.map((s) => <Stat key={s.l} {...s} run={run} light={light} />)}
    </div>
  );
}
function Stat({ v, l, suffix = "", run, light }: { v: number; l: string; suffix?: string; run: boolean; light: boolean }) {
  const n = useCountUp(v, run);
  return (
    <div className={`border-s ps-5 ${light ? "border-white/20" : "border-taupe/50"}`}>
      <p className={`display text-4xl md:text-5xl ${light ? "text-soft" : "text-ink"}`}>{fa(n)}<span className="text-bronze">{suffix}</span></p>
      <p className={`mt-1 text-sm ${light ? "text-sand" : "text-muted"}`}>{l}</p>
    </div>
  );
}

export function Timeline({ items, light = false }: { items: [string, string, string?][]; light?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-flow-col md:auto-cols-fr md:gap-6">
      <span aria-hidden className={`absolute start-0 top-0 hidden h-px md:block ${light ? "bg-white/20" : "bg-taupe/50"}`} style={{ width: "100%" }} />
      <span aria-hidden className="absolute start-0 top-0 hidden h-px bg-bronze transition-[width] duration-[2200ms] ease-out md:block" style={{ width: on ? "100%" : "0%" }} />
      {items.map(([t, d, tag], i) => (
        <li key={t} className="relative md:pt-8" style={{ transition: "opacity .8s, transform .8s", transitionDelay: `${i * 250}ms`, opacity: on ? 1 : 0, transform: on ? "none" : "translateY(18px)" }}>
          <span className="absolute -top-[5px] start-0 hidden h-[11px] w-[11px] rounded-full border-2 border-bronze bg-ivory md:block" style={light ? { background: "#20201f" } : undefined} />
          <p className="brand-font text-sm font-bold text-bronze">{tag ?? fa(`0${i + 1}`)}</p>
          <h3 className={`mt-1 text-lg font-bold ${light ? "text-soft" : ""}`}>{t}</h3>
          <p className={`mt-2 text-sm leading-7 ${light ? "text-sand/85" : "text-muted"}`}>{d}</p>
        </li>
      ))}
    </ol>
  );
}
