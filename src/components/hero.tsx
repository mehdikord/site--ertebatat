"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Search } from "lucide-react";
import { categories } from "@/data/catalog";
import { fa } from "@/lib/format";

const SLIDES = [
  { img: "/img/port-hero.jpg", thumb: "/img/port-hero.jpg", tag: "تجارت بین‌الملل", place: "بندر بین‌المللی — طلوع طلایی",
    title: "از ارتباطات جهانی تا فرصت‌های بزرگ تجاری",
    copy: "راهکارهای تخصصی تأمین کالا، واردات و توسعه همکاری‌های تجاری با بازارهای چین و امارات.",
    cta: ["ثبت درخواست تأمین کالا", "/sourcing-request"], cta2: ["آشنایی با مجموعه", "/about"] },
  { img: "/img/factory-hero.jpg", thumb: "/img/factory-hero.jpg", tag: "تأمین از چین", place: "مجتمع تولیدی — شرق چین",
    title: "دسترسی هوشمند به بازار چین",
    copy: "از شناسایی کالا تا بررسی تأمین‌کنندگان و پیگیری فرآیند سفارش.",
    cta: ["مشاهده محصولات قابل تأمین", "/products"], cta2: null },
  { img: "/img/dubai-hero.jpg", thumb: "/img/dubai-hero.jpg", tag: "فرصت‌های امارات", place: "منطقه تجاری مرکزی — دبی",
    title: "ارتباطات تجاری فراتر از مرزها",
    copy: "مسیرهای تازه همکاری و تأمین کالا در بازار امارات و شبکه تجارت بین‌الملل.",
    cta: ["فرصت‌های همکاری", "/opportunities"], cta2: null },
] as const;
const DUR = 7500;

export default function Hero() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const [wipeKey, setWipeKey] = useState(0);
  const [hold, setHold] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const resumeAt = useRef(0);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mq.matches);
  }, []);

  const go = useCallback((i: number, manual = false) => {
    const n = (i + SLIDES.length) % SLIDES.length;
    setActive((cur) => {
      if (n === cur) return cur;
      setPrev(cur);
      setDir(n > cur || (cur === SLIDES.length - 1 && n === 0) ? 1 : -1);
      setWipeKey((k) => k + 1);
      return n;
    });
    if (manual) resumeAt.current = Date.now() + 9000;
  }, []);

  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 1800);
    return () => clearTimeout(t);
  }, [prev, wipeKey]);

  const paused = hold || userPaused || reduced;
  useEffect(() => {
    if (paused) return;
    const wait = Math.max(DUR, resumeAt.current - Date.now() + 3000);
    const t = setTimeout(() => go(active + 1), wait);
    return () => clearTimeout(t);
  }, [active, paused, go]);

  /* parallax: pointer + scroll */
  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    let raf = 0, mx = 0, my = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--px", `${mx * -14}px`);
      el.style.setProperty("--py", `${my * -10}px`);
      el.style.setProperty("--sy", `${Math.min(window.scrollY, 900) * 0.18}px`);
    };
    const sched = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const move = (e: MouseEvent) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; sched(); };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("scroll", sched, { passive: true });
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("scroll", sched); cancelAnimationFrame(raf); };
  }, [reduced]);

  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [origin, setOrigin] = useState("");
  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (cat) p.set("cat", cat);
    if (origin) p.set("origin", origin);
    router.push(`/products${p.toString() ? `?${p}` : ""}`);
  };

  return (
    <section
      ref={root}
      className="dark-surface relative h-[100svh] min-h-[660px] overflow-hidden bg-charcoal text-white"
      aria-roledescription="carousel" aria-label="اسلایدهای معرفی مجموعه"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; setHold(true); }}
      onTouchEnd={(e) => {
        setHold(false);
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current; touch.current = null;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1), true);
      }}
    >
      {SLIDES.map((s, i) => {
        const isActive = i === active;
        const isPrev = i === prev;
        return (
          <div key={i} className={`hero-slide ${isActive ? "is-active" : ""} ${isPrev ? "is-prev" : ""} ${isActive && prev !== null ? `wipe ${dir < 0 ? "rev" : ""}` : ""}`} role="group" aria-roledescription="اسلاید" aria-label={`${fa(i + 1)} از ${fa(3)}`} aria-hidden={!isActive}>
            <div className="absolute -inset-[5%]" style={{ transform: "translate3d(var(--px,0),calc(var(--py,0px) + var(--sy,0px)),0)", transition: "transform .5s ease-out" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" className={`h-full w-full object-cover ${isActive || isPrev ? "kenburns" : ""}`} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-l from-charcoal/80 via-charcoal/35 to-charcoal/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/40" />
            {isActive && (
              <div key={`${i}-${wipeKey}`} className="container-x relative z-10 flex h-full flex-col justify-center pb-44 pt-24 md:pb-36">
                <p className="fade-up mb-5 flex items-center gap-3 text-sm font-semibold tracking-wider text-sand" style={{ ["--wd" as string]: "0.7s" }}>
                  <span className="h-px w-10 bg-bronze" />{fa(`0${i + 1}`)} — {s.tag}
                </p>
                <h1 className="display max-w-4xl text-[2.2rem] leading-[1.35] sm:text-5xl md:text-6xl lg:text-[4.4rem] lg:leading-[1.3]" aria-live="off">
                  {s.title.split(" ").map((w, k) => (
                    <span key={k} className="word-mask ms-[0.22em]"><span style={{ ["--wd" as string]: `${0.75 + k * 0.09}s` }}>{w}</span></span>
                  ))}
                </h1>
                <p className="fade-up mt-6 max-w-xl text-base leading-8 text-ivory/90 md:text-lg" style={{ ["--wd" as string]: "1.35s" }}>{s.copy}</p>
                <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ ["--wd" as string]: "1.55s" }}>
                  <Link href={s.cta[1]} className="btn btn-primary">{s.cta[0]}</Link>
                  {s.cta2 && <Link href={s.cta2[1]} className="btn btn-light">{s.cta2[0]}</Link>}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* volumetric haze (kept subtle, never over text) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[45%] overflow-hidden" aria-hidden="true">
        <div className="cloud drift-a -bottom-24 start-[-10%] h-72 w-[55%] opacity-70" />
        <div className="cloud drift-b -bottom-32 end-[-15%] h-80 w-[60%] opacity-60" />
        <div className="cloud drift-a -bottom-40 start-[30%] h-72 w-[50%] opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory/10 to-transparent" />
      </div>
      {wipeKey > 0 && !reduced && <div key={wipeKey} className={`mist-sweep ${dir < 0 ? "rev" : ""}`} aria-hidden="true" />}

      {/* controls: thumbnails + rings */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-6 md:pb-9">
        <div className="container-x flex flex-col-reverse items-stretch gap-5 md:flex-row md:items-end md:justify-between">
          <form onSubmit={search} role="search" aria-label="جست‌وجوی سریع محصولات" className="hidden w-full max-w-[640px] items-center gap-2 rounded-[28px] border border-white/25 bg-soft/92 p-2 text-ink shadow-2xl backdrop-blur-xl md:flex">
            <label className="sr-only" htmlFor="hq">نام کالا</label>
            <input id="hq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="چه کالایی می‌خواهید تأمین کنید؟" className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-muted" />
            <label className="sr-only" htmlFor="hc">دسته</label>
            <select id="hc" value={cat} onChange={(e) => setCat(e.target.value)} className="w-36 rounded-full border-s border-taupe/40 bg-transparent px-3 py-2.5 text-sm outline-none">
              <option value="">همه دسته‌ها</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <label className="sr-only" htmlFor="ho">مبدأ</label>
            <select id="ho" value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-28 rounded-full border-s border-taupe/40 bg-transparent px-3 py-2.5 text-sm outline-none">
              <option value="">هر مبدأ</option><option>چین</option><option>امارات</option>
            </select>
            <button className="btn btn-dark !min-h-[44px]"><Search size={16} />جست‌وجو</button>
          </form>

          <div className="flex items-center justify-between gap-5 md:justify-end">
            <div className="flex items-center" role="tablist" aria-label="انتخاب اسلاید">
              {SLIDES.map((s, i) => (
                <div key={i} className="flex items-center">
                  <button role="tab" aria-selected={i === active} aria-label={`اسلاید ${fa(i + 1)}: ${s.tag}`} onClick={() => go(i, true)} className="group relative h-[68px] w-[68px] shrink-0 rounded-full">
                    {i === active && !reduced && <><i className="ring-pulse" /><i className="ring-pulse r2" /><i className="ring-pulse r3" /></>}
                    <svg viewBox="0 0 76 76" className="absolute -inset-[5px] h-[78px] w-[78px] -rotate-90" aria-hidden="true">
                      <circle cx="38" cy="38" r="34" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
                      {i === active && <circle key={`${active}-${wipeKey}`} cx="38" cy="38" r="34" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="214" strokeDashoffset="214" style={{ animation: `ring-progress ${DUR}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }} />}
                    </svg>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.thumb} alt="" className={`h-full w-full rounded-full border-2 object-cover transition duration-500 ${i === active ? "scale-100 border-white" : "scale-90 border-white/40 opacity-70 group-hover:opacity-100"}`} loading="lazy" />
                  </button>
                  {i < SLIDES.length - 1 && <div className={`connector mx-2 w-8 sm:w-12 ${i === active && !paused ? "run" : ""}`} style={{ ["--dur" as string]: `${DUR}ms` }}><i key={`${active}-${wipeKey}`} style={i < active ? { transform: "scaleX(1)" } : undefined} /></div>}
                </div>
              ))}
            </div>
            <div className="hidden min-w-[150px] text-sm sm:block">
              <p key={active} className="fade-up text-xs text-sand" style={{ ["--wd" as string]: "0.9s" }}>{SLIDES[active].place}</p>
              <p className="mt-1 flex items-center gap-2 text-sand">
                <span className="text-lg font-bold text-white">{fa(`0${active + 1}`)}</span><span className="opacity-60">/ {fa("03")}</span>
                <button onClick={() => setUserPaused(!userPaused)} aria-label={userPaused ? "پخش خودکار" : "توقف پخش خودکار"} className="ms-2 rounded-full border border-white/30 p-1.5 hover:bg-white/15">{userPaused ? <Play size={12} /> : <Pause size={12} />}</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
