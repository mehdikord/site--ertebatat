"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { services } from "@/data/catalog";
import { iconMap } from "./icons";
import { fa } from "@/lib/format";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const STEPS = ["برداشت کانتینر با ریچ‌استکر", "انتقال کانتینر به سمت کامیون", "قرارگیری روی تریلر و آماده‌سازی حرکت"];
const five = services.slice(0, 5);
/* Optional scroll-scrubbed footage. Put an MP4 in public/video/ and set its path here
   (e.g. "/video/freight.mp4"); while null, the stacker photo is shown and no request is made. */
const FREIGHT_VIDEO: string | null = null;

export default function FreightScroll() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const giant = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [videoOk, setVideoOk] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const sec = section.current;
    if (!sec) return;
    let target = 0, cur = 0, raf = 0, running = false, lastStep = -1, lastPct = -1;
    const vid = video.current;

    const readTarget = () => {
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      target = clamp(-r.top / total);
    };
    const draw = (p: number) => {
      const vp = ease(clamp(p / 0.62));
      if (vid && vid.duration && Number.isFinite(vid.duration) && !vid.seeking) {
        const t = vp * (vid.duration - 0.05);
        if (Math.abs(vid.currentTime - t) > 0.03) vid.currentTime = t;
      }
      const pull = ease(clamp((p - 0.4) / 0.3));
      const rise = ease(clamp((p - 0.6) / 0.16));
      if (stage.current) stage.current.style.transform = `translate3d(0,${-rise * 9}%,0) scale(${1.22 - pull * 0.2})`;
      if (intro.current) {
        const f = clamp(p / 0.1);
        intro.current.style.opacity = String(1 - f);
        intro.current.style.transform = `translate3d(0,${-f * 60}px,0)`;
      }
      if (giant.current) {
        const g = clamp((p - 0.3) / 0.65);
        const vw = window.innerWidth;
        giant.current.style.transform = `translate3d(${vw * 0.55 - g * (vw * 1.9)}px,0,0)`;
        giant.current.style.opacity = String(clamp((p - 0.28) / 0.1) * (1 - clamp((p - 0.9) / 0.1)));
      }
      if (band.current) band.current.style.transform = `translate3d(0,${(1 - rise) * 102}%,0)`;
      if (track.current && band.current) {
        const t = ease(clamp((p - 0.72) / 0.27));
        const vw = window.innerWidth;
        const w = track.current.scrollWidth;
        const end = Math.min(0, vw - w);
        // RTL: track starts flush to the right edge; positive x pushes it off-screen to the right
        track.current.style.transform = `translate3d(${(1 - t) * vw * 0.9 + t * end}px,0,0)`;
        track.current.style.opacity = String(clamp((p - 0.7) / 0.08));
      }
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      const s = p < 0.2 ? 0 : p < 0.4 ? 0 : p < 0.55 ? 1 : 2;
      if (s !== lastStep) { lastStep = s; setStep(s); }
      const pc = Math.round(p * 100);
      if (pc !== lastPct) { lastPct = pc; setPct(pc); }
    };
    const loop = () => {
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0004) cur = target;
      draw(cur);
      if (cur !== target) raf = requestAnimationFrame(loop); else running = false;
    };
    const kick = () => { readTarget(); if (!running) { running = true; raf = requestAnimationFrame(loop); } };
    kick();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && vid) { vid.preload = "auto"; vid.load(); io.disconnect(); } }, { rootMargin: "100% 0px" });
    io.observe(sec);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    vid?.addEventListener("loadedmetadata", kick);
    return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); vid?.removeEventListener("loadedmetadata", kick); cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section ref={section} id="freight" className="dark-surface relative h-[560svh] bg-charcoal" aria-label="تجربه اسکرول: از تأمین کالا تا مسیر تجارت">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-charcoal text-white">
        {/* scroll-scrubbed footage (photo fallback underneath) */}
        <div ref={stage} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.22)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/stacker.jpg" alt="ریچ‌استکر در حال جابه‌جایی کانتینر در بندر" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          {FREIGHT_VIDEO && videoOk && (
            <video ref={video} className="absolute inset-0 h-full w-full object-cover" src={FREIGHT_VIDEO} muted playsInline preload="none" aria-hidden="true" onError={() => setVideoOk(false)} />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/10 to-charcoal/55" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent,rgba(32,32,31,.55))]" />

        {/* oversized type travelling behind the machinery band */}
        <div ref={giant} aria-hidden="true" className="pointer-events-none absolute start-0 top-[14%] opacity-0 will-change-transform">
          <span className="giant-type block text-[34vw] text-transparent md:text-[22vw]" style={{ WebkitTextStroke: "2px rgba(231,215,200,.55)" }}>فراتر از مرزها</span>
        </div>

        {/* intro title */}
        <div ref={intro} className="container-x absolute inset-x-0 top-0 z-10 pt-28 will-change-transform md:pt-32">
          <p className="eyebrow !text-sand">تجربه بارگیری — اسکرول کنید</p>
          <h2 className="display mt-3 max-w-3xl text-4xl md:text-6xl">از تأمین کالا تا مسیر تجارت</h2>
          <p className="mt-4 max-w-md text-sand">با پایین رفتن صفحه، کانتینر برداشته می‌شود، به کامیون منتقل می‌شود و مسیر تجارت شما آغاز می‌شود.</p>
        </div>

        {/* step captions + progress */}
        <div className="absolute end-4 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-3 md:flex md:end-8" aria-hidden="true">
          <div className="relative h-40 w-px bg-white/25"><div ref={bar} className="absolute inset-0 origin-top bg-bronze" style={{ transform: "scaleY(0)" }} /></div>
          <span className="text-xs text-sand">{fa(pct)}٪</span>
        </div>
        <div className="container-x pointer-events-none absolute inset-x-0 bottom-[calc(50svh-60px)] z-10 md:bottom-auto md:top-[44%]" style={{ opacity: pct > 8 && pct < 66 ? 1 : 0, transition: "opacity .5s" }}>
          <ol className="max-w-sm space-y-2">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 rounded-full border px-4 py-2 text-sm backdrop-blur-md transition-all duration-500 ${i === step ? "border-bronze bg-charcoal/70 text-white" : "border-white/15 bg-charcoal/30 text-sand/60"}`}>
                <b className={`grid h-6 w-6 place-items-center rounded-full text-xs ${i === step ? "bg-bronze" : "bg-white/15"}`}>{fa(i + 1)}</b>{s}
              </li>
            ))}
          </ol>
        </div>

        {/* dark cinematic ground band */}
        <div ref={band} className="absolute inset-x-0 bottom-0 z-20 flex h-[62svh] min-h-[430px] flex-col justify-end bg-gradient-to-b from-[#2a2826] to-charcoal pb-8 will-change-transform" style={{ transform: "translate3d(0,102%,0)", borderTop: "1px solid rgba(168,135,101,.45)" }}>
          <div className="container-x">
            <p className="eyebrow !text-bronze">خدمات بازرگانی</p>
            <h3 className="display mt-2 text-3xl md:text-5xl">فراتر از مرزها، همراه تجارت شما</h3>
          </div>
          <div className="relative mt-6 overflow-hidden">
            <div ref={track} className="flex w-max gap-4 ps-[max(1.1rem,calc((100vw-1320px)/2+3rem))] pe-8 will-change-transform" style={{ opacity: 0 }}>
              {five.map((s, i) => {
                const Icon = iconMap[s.icon];
                return (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="group relative flex h-[224px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-5 transition duration-500 hover:-translate-y-1 hover:border-bronze hover:bg-white/[0.09] sm:w-[340px]">
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-bronze/20 text-bronze transition group-hover:bg-bronze group-hover:text-white"><Icon size={24} /></span>
                      <span className="brand-font text-4xl font-bold text-white/15">{fa(`0${i + 1}`)}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-soft">{s.title}</h4>
                      <p className="mt-1 line-clamp-2 text-[0.82rem] leading-6 text-sand/80">{s.short}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-bronze transition-all group-hover:gap-2">جزئیات خدمت <ArrowLeft size={13} /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
