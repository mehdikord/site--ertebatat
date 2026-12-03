"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "./product";
import { EmptyState } from "./ui";
import { categories, industries, productTypes, origins, products } from "@/data/catalog";
import { fa } from "@/lib/format";

type Sort = "pop" | "name" | "avail";

function Group({ title, value, set, items }: { title: string; value: string; set: (v: string) => void; items: { id: string; name: string }[] }) {
  return (
    <fieldset className="border-b border-taupe/30 pb-5">
      <legend className="mb-3 font-bold">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {[{ id: "", name: "همه" }, ...items].map((i) => (
          <button key={i.id} type="button" aria-pressed={value === i.id} onClick={() => set(i.id)} className={`rounded-full border px-3 py-1.5 text-[0.82rem] transition ${value === i.id ? "border-charcoal bg-charcoal text-ivory" : "border-taupe/60 bg-soft hover:border-bronze"}`}>{i.name}</button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Catalog() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [cat, setCat] = useState(sp.get("cat") ?? "");
  const [origin, setOrigin] = useState(sp.get("origin") ?? "");
  const [industry, setIndustry] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState<Sort>("pop");
  const [panel, setPanel] = useState(false);

  const list = useMemo(() => {
    const k = q.trim();
    const r = products.filter((p) =>
      (!cat || p.category === cat) && (!origin || p.origin === origin) && (!industry || p.industry === industry) && (!type || p.type === type) &&
      (!k || [p.name, p.summary, p.desc, p.supply].some((t) => t.includes(k))));
    const rank = { available: 0, limited: 1, "on-request": 2 } as const;
    return [...r].sort((a, b) => sort === "pop" ? b.popularity - a.popularity : sort === "name" ? a.name.localeCompare(b.name, "fa") : rank[a.availability] - rank[b.availability]);
  }, [q, cat, origin, industry, type, sort]);

  const active = [cat, origin, industry, type].filter(Boolean).length + (q ? 1 : 0);
  const reset = () => { setQ(""); setCat(""); setOrigin(""); setIndustry(""); setType(""); };

  const filters = (
    <div className="space-y-5">
      <Group title="دسته محصول" value={cat} set={setCat} items={categories} />
      <Group title="کشور مبدأ" value={origin} set={setOrigin} items={origins.map((o) => ({ id: o, name: o }))} />
      <Group title="صنعت" value={industry} set={setIndustry} items={industries.map((o) => ({ id: o, name: o }))} />
      <Group title="نوع محصول" value={type} set={setType} items={productTypes.map((o) => ({ id: o, name: o }))} />
      {active > 0 && <button onClick={reset} className="btn btn-ghost btn-sm w-full"><X size={14} />پاک کردن فیلترها</button>}
    </div>
  );

  return (
    <div className="container-x py-12 md:py-16">
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <label htmlFor="cq" className="sr-only">جست‌وجوی محصول</label>
          <Search size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
          <input id="cq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو در نام، توضیح و نوع تأمین…" className="field !ps-11" />
        </div>
        <label className="sr-only" htmlFor="cs">مرتب‌سازی</label>
        <select id="cs" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field md:w-56">
          <option value="pop">محبوب‌ترین</option><option value="name">نام (الفبایی)</option><option value="avail">بیشترین دسترس‌پذیری</option>
        </select>
        <button className="btn btn-dark md:hidden" onClick={() => setPanel(!panel)} aria-expanded={panel}><SlidersHorizontal size={16} />فیلترها {active > 0 && `(${fa(active)})`}</button>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside aria-label="فیلتر محصولات" className={`${panel ? "block" : "hidden"} lg:sticky lg:top-24 lg:block lg:self-start`}><div className="card p-5">{filters}</div></aside>
        <div>
          <p className="mb-5 text-sm text-muted" aria-live="polite">{fa(list.length)} محصول از {fa(products.length)} محصول نمونه</p>
          {list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{list.map((p, i) => <div key={p.slug} className="pop-in" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}><ProductCard p={p} priority={i < 3} /></div>)}</div>
          ) : (
            <EmptyState title="محصولی با این فیلترها یافت نشد" desc="عبارت جست‌وجو را کوتاه‌تر کنید یا فیلترها را پاک کنید." />
          )}
        </div>
      </div>
    </div>
  );
}
