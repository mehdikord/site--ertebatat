"use client";
import { useMemo, useState } from "react";
import { ChevronsUpDown, ArrowDown, ArrowUp } from "lucide-react";
import type { Currency } from "@/data/ops";

export const toUsd = (n: number, c: Currency) => (c === "USD" ? n : c === "AED" ? n / 3.67 : n / 7.2);
export function useSorted<T>(list: T[], getters: Record<string, (x: T) => string | number>, initial?: string) {
  const [key, setKey] = useState<string | null>(initial ?? null);
  const [dir, setDir] = useState<1 | -1>(-1);
  const sorted = useMemo(() => {
    if (!key) return list;
    const g = getters[key];
    return [...list].sort((a, b) => { const x = g(a), y = g(b); return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "fa")) * dir; });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, key, dir]);
  const toggle = (k: string) => { if (k === key) setDir((d) => (d === 1 ? -1 : 1)); else { setKey(k); setDir(1); } };
  return { sorted, key, dir, toggle };
}
export function SortTh({ k, label, s }: { k: string; label: string; s: { key: string | null; dir: 1 | -1; toggle: (k: string) => void } }) {
  const on = s.key === k;
  return <th aria-sort={on ? (s.dir === 1 ? "ascending" : "descending") : "none"}><button onClick={() => s.toggle(k)} className="inline-flex items-center gap-1 font-semibold hover:text-ink">{label}{on ? (s.dir === 1 ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ChevronsUpDown size={12} className="opacity-50" />}</button></th>;
}
