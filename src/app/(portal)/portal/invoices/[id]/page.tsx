"use client";
import { useParams } from "next/navigation";
import { CreditCard, Printer } from "lucide-react";
import { PageHead } from "@/components/dash";
import { InvoiceView } from "@/components/invoice";
import { EmptyState, BackLink } from "@/components/ui";
import { useDemo } from "@/lib/store";

export default function InvoiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { invoices, markInvoicePaid, toast } = useDemo();
  const inv = invoices.find((i) => i.id === id);
  if (!inv) return <EmptyState title="سند یافت نشد" />;
  return (
    <>
      <PageHead title={`مشاهده ${inv.type === "invoice" ? "فاکتور" : "پیش‌فاکتور"}`} crumbs={[["پنل", "/portal"], ["فاکتورها", "/portal/invoices"], [inv.id]]}
        actions={<><BackLink href="/portal/invoices">بازگشت</BackLink>{inv.status !== "paid" && <button className="btn btn-sage btn-sm" onClick={() => { markInvoicePaid(inv.id); toast("پرداخت نمایشی ثبت شد؛ هیچ تراکنش واقعی انجام نشد.", "info"); }}><CreditCard size={15} />پرداخت نمایشی</button>}<button className="btn btn-dark btn-sm" onClick={() => window.print()}><Printer size={15} />چاپ / ذخیره PDF</button></>} />
      <InvoiceView inv={inv} />
    </>
  );
}
