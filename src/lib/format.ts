const FA = "۰۱۲۳۴۵۶۷۸۹";
export const fa = (v: number | string) => String(v).replace(/\d/g, (d) => FA[+d]);
export const num = (n: number, digits = 0) =>
  n.toLocaleString("fa-IR", { maximumFractionDigits: digits, minimumFractionDigits: n % 1 && digits ? Math.min(digits, 2) : 0 });
const sym: Record<string, string> = { USD: "$", AED: "AED", CNY: "¥" };
export const money = (n: number, cur: string) => `${num(n, 2)} ${cur === "USD" ? "دلار" : cur === "AED" ? "درهم" : "یوان"}`;
export const moneyShort = (n: number, cur: string) => `${sym[cur] ?? cur} ${num(n, 2)}`;

const toEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)));
const mdays = (m: number) => (m <= 6 ? 31 : m <= 11 ? 30 : 29);
/** Add days to a Jalali date string (approximate, ignores leap years — demo only). */
export function addDays(date: string, days: number): string {
  let [y, m, d] = toEn(date).split("/").map(Number);
  d += days;
  while (d > mdays(m)) { d -= mdays(m); m++; if (m > 12) { m = 1; y++; } }
  return fa(`${y}/${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}`);
}
export const monthOf = (date: string) => +toEn(date).split("/")[1];
export const yearMonth = (date: string) => toEn(date).split("/").slice(0, 2).join("/");
export const monthNames = ["", "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];

/* ---- Shared element handoff between product card and product detail ---- */
export type SharedEl = { slug: string; src: string; rect: { top: number; left: number; width: number; height: number }; at: number };
export const sharedStore: { current: SharedEl | null } = { current: null };

export const trendMonths = ["1404/11", "1404/12", "1405/01", "1405/02", "1405/03"];
