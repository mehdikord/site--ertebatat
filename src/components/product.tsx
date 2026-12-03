"use client";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, Boxes, Globe2 } from "lucide-react";
import { Photo, Badge } from "./ui";
import { catName, availabilityLabel, type Product } from "@/data/catalog";
import { useDemo } from "@/lib/store";
import { sharedStore } from "@/lib/format";

export function AvailBadge({ slug, base }: { slug: string; base: Product["availability"] }) {
  const { productAvail } = useDemo();
  const a = productAvail[slug] ?? base;
  return <Badge tone={a === "available" ? "sage" : a === "limited" ? "bronze" : "sand"}>{availabilityLabel[a]}</Badge>;
}

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const remember = () => {
    const el = cardRef.current?.querySelector("img");
    if (!el) return;
    const r = el.getBoundingClientRect();
    sharedStore.current = { slug: p.slug, src: el.currentSrc || el.src, rect: { top: r.top, left: r.left, width: r.width, height: r.height }, at: Date.now() };
  };
  const tilt = (e: React.MouseEvent) => {
    const c = cardRef.current;
    if (!c || window.matchMedia("(hover: none)").matches) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  };
  const reset = () => { if (cardRef.current) cardRef.current.style.transform = ""; };

  return (
    <Link ref={cardRef} href={`/products/${p.slug}`} onClick={remember} onMouseMove={tilt} onMouseLeave={reset} aria-label={`مشاهده ${p.name}`}
      className="tilt card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
        <Photo src={p.images[0]} alt={p.name} eager={priority} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/45 to-transparent" />
        <span className="absolute start-3 top-3"><AvailBadge slug={p.slug} base={p.availability} /></span>
        <span className="absolute bottom-3 end-3 flex items-center gap-1 rounded-full bg-soft/90 px-2.5 py-1 text-[0.72rem] font-semibold text-ink"><Globe2 size={12} />{p.origin}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-bronze-deep">{catName(p.category)}</p>
        <h3 className="mt-1 text-[1.02rem] font-bold leading-7">{p.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">{p.summary}</p>
        <div className="mt-auto flex items-center justify-between border-t border-taupe/30 pt-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><Boxes size={14} />حداقل: {p.moq}</span>
          <span className="flex items-center gap-1 font-semibold text-ink transition-all group-hover:gap-2">جزئیات <ArrowLeft size={14} /></span>
        </div>
      </div>
    </Link>
  );
}

/* Detail gallery with shared-element landing from the clicked card */
export function ProductGallery({ p }: { p: Product }) {
  const [idx, setIdx] = useState(0);
  const target = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const s = sharedStore.current;
    const el = target.current;
    sharedStore.current = null;
    if (!s || !el || s.slug !== p.slug || Date.now() - s.at > 5000) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = el.getBoundingClientRect();
    const clone = document.createElement("img");
    clone.src = s.src; clone.alt = ""; clone.className = "sharedclone";
    Object.assign(clone.style, { top: `${s.rect.top}px`, left: `${s.rect.left}px`, width: `${s.rect.width}px`, height: `${s.rect.height}px` });
    document.body.appendChild(clone);
    el.style.visibility = "hidden";
    const anim = clone.animate(
      [
        { top: `${s.rect.top}px`, left: `${s.rect.left}px`, width: `${s.rect.width}px`, height: `${s.rect.height}px`, borderRadius: "22px" },
        { top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: "28px" },
      ],
      { duration: 850, easing: "cubic-bezier(.77,0,.18,1)", fill: "forwards" },
    );
    const done = () => { el.style.visibility = ""; clone.remove(); };
    anim.onfinish = done; anim.oncancel = done;
    return () => { done(); };
  }, [p.slug]);

  return (
    <div>
      <div ref={target} className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10 bg-champagne shadow-[var(--shadow-lift)]">
        <Photo key={idx} src={p.images[idx]} alt={`${p.name} — تصویر ${idx + 1}`} eager className="h-full w-full object-cover" style={{ animation: "fadeIn .5s ease" }} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3" role="tablist" aria-label="گالری تصاویر">
        {p.images.map((im, i) => (
          <button key={im} role="tab" aria-selected={i === idx} aria-label={`نمایش تصویر ${i + 1}`} onClick={() => setIdx(i)} className={`aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${i === idx ? "border-bronze" : "border-transparent opacity-70 hover:opacity-100"}`}>
            <Photo src={im} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
