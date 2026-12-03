import { fa, money } from "@/lib/format";
import { quoteTotal, type Quote } from "@/data/ops";
export { fa, money };
export const quoteMoney = (q: Quote) => money(quoteTotal(q), q.currency);
