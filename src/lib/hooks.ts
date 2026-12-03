"use client";
import { useMemo } from "react";
import { useDemo } from "./store";

export function useMine() {
  const s = useDemo();
  return useMemo(() => {
    const id = s.memberId;
    return {
      ...s,
      requests: s.requests.filter((r) => r.customerId === id),
      quotes: s.quotes.filter((q) => q.customerId === id),
      orders: s.orders.filter((o) => o.customerId === id),
      invoices: s.invoices.filter((i) => i.customerId === id),
      notices: s.notices.filter((n) => n.customerId === id),
    };
  }, [s]);
}
