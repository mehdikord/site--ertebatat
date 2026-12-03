"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import {
  demoAccounts, invoices as baseInvoices, levels as baseLevels, members as baseMembers, notices as baseNotices,
  orders as baseOrders, quotes as baseQuotes, requests as baseRequests,
  type Invoice, type Member, type Notice, type OStatus, type Order, type QStatus, type Quote, type Req,
} from "@/data/ops";
import { products as baseProducts, type Availability } from "@/data/catalog";

export type Role = "standard" | "professional" | "strategic" | "admin";
type Tone = "success" | "info" | "warn";
type ToastItem = { id: number; msg: string; tone: Tone };

type Store = {
  ready: boolean;
  role: Role | null;
  memberId: string | null;
  login: (r: Role) => void;
  logout: () => void;
  requests: Req[];
  addRequest: (r: Req) => void;
  patchRequest: (id: string, p: Partial<Req>) => void;
  quotes: Quote[];
  addQuote: (q: Quote) => void;
  setQuoteStatus: (id: string, s: QStatus) => void;
  orders: Order[];
  setOrderStatus: (id: string, s: OStatus) => void;
  invoices: Invoice[];
  markInvoicePaid: (id: string) => void;
  notices: Notice[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  members: Member[];
  patchMember: (id: string, p: Partial<Member>) => void;
  productAvail: Record<string, Availability>;
  setProductAvail: (slug: string, a: Availability) => void;
  oppPublished: Record<string, boolean>;
  toggleOpp: (slug: string) => void;
  inquired: string[];
  inquire: (slug: string) => void;
  levels: typeof baseLevels;
  patchLevel: (id: string, p: Partial<(typeof baseLevels)[number]>) => void;
  toast: (msg: string, tone?: Tone) => void;
};

const Ctx = createContext<Store | null>(null);
export const useDemo = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("DemoProvider missing");
  return c;
};

export function DemoProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const [requests, setRequests] = useState(baseRequests);
  const [quotes, setQuotes] = useState(baseQuotes);
  const [orders, setOrders] = useState(baseOrders);
  const [invoices, setInvoices] = useState(baseInvoices);
  const [notices, setNotices] = useState(baseNotices);
  const [members, setMembers] = useState(baseMembers);
  const [levels, setLevels] = useState(baseLevels);
  const [productAvail, setPA] = useState<Record<string, Availability>>(() => Object.fromEntries(baseProducts.map((p) => [p.slug, p.availability])));
  const [oppPublished, setOP] = useState<Record<string, boolean>>({});
  const [inquired, setInquired] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const tid = useRef(0);

  useEffect(() => {
    const r = sessionStorage.getItem("meridian-demo-role") as Role | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (r) setRole(r);
    setReady(true);
  }, []);

  const toast = useCallback((msg: string, tone: Tone = "success") => {
    const id = ++tid.current;
    setToasts((t) => [...t, { id, msg, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  const value = useMemo<Store>(() => ({
    ready, role,
    memberId: role && role !== "admin" ? demoAccounts.find((a) => a.role === role)?.memberId ?? null : null,
    login: (r) => { setRole(r); sessionStorage.setItem("meridian-demo-role", r); },
    logout: () => { setRole(null); sessionStorage.removeItem("meridian-demo-role"); },
    requests,
    addRequest: (r) => setRequests((x) => [r, ...x]),
    patchRequest: (id, p) => setRequests((x) => x.map((r) => (r.id === id ? { ...r, ...p } : r))),
    quotes,
    addQuote: (q) => setQuotes((x) => [q, ...x]),
    setQuoteStatus: (id, s) => setQuotes((x) => x.map((q) => (q.id === id ? { ...q, status: s } : q))),
    orders,
    setOrderStatus: (id, s) => setOrders((x) => x.map((o) => (o.id === id ? { ...o, status: s, done: s === "delivered" ? 6 : s === "shipping" ? 5 : 3 } : o))),
    invoices,
    markInvoicePaid: (id) => setInvoices((x) => x.map((i) => (i.id === id ? { ...i, status: "paid", paidPct: 100 } : i))),
    notices,
    markRead: (id) => setNotices((x) => x.map((n) => (n.id === id ? { ...n, read: true } : n))),
    markAllRead: () => setNotices((x) => x.map((n) => ({ ...n, read: true }))),
    members,
    patchMember: (id, p) => setMembers((x) => x.map((m) => (m.id === id ? { ...m, ...p } : m))),
    productAvail,
    setProductAvail: (slug, a) => setPA((x) => ({ ...x, [slug]: a })),
    oppPublished,
    toggleOpp: (slug) => setOP((x) => ({ ...x, [slug]: !(x[slug] ?? true) })),
    inquired,
    inquire: (slug) => setInquired((x) => (x.includes(slug) ? x : [...x, slug])),
    levels,
    patchLevel: (id, p) => setLevels((x) => x.map((l) => (l.id === id ? { ...l, ...p } : l))),
    toast,
  }), [ready, role, requests, quotes, orders, invoices, notices, members, productAvail, oppPublished, inquired, levels, toast]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="no-print pointer-events-none fixed bottom-4 start-4 z-[300] flex w-[min(92vw,380px)] flex-col gap-2" aria-live="polite" role="status">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-bronze/40 bg-charcoal px-4 py-3 text-sm text-ivory shadow-2xl" style={{ animation: "toast-in .4s ease both" }}>
            {t.tone === "success" ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sage" /> : t.tone === "warn" ? <AlertTriangle size={18} className="mt-0.5 shrink-0 text-bronze" /> : <Info size={18} className="mt-0.5 shrink-0 text-sand" />}
            <span className="flex-1 leading-7">{t.msg}</span>
            <button aria-label="بستن" onClick={() => setToasts((x) => x.filter((i) => i.id !== t.id))} className="text-taupe hover:text-white"><X size={16} /></button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
