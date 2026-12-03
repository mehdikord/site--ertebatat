"use client";
import { useParams } from "next/navigation";
import { Printer, CheckCheck } from "lucide-react";
import { PageHead } from "@/components/dash";
import { InvoiceView } from "@/components/invoice";
import { EmptyState, BackLink } from "@/components/ui";
import { useDemo } from "@/lib/store";

export default function AdminInvoiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { invoices, markInvoicePaid, toast } = useDemo();
  const inv = invoices.find((i) => i.id === id);
  if (!inv) return <EmptyState title="سند یافت نشد" />;
  return (
    <>
      <PageHead title={`سند ${inv.id}`} crumbs={[["مدیریت", "/admin"], ["فاکتورها", "/admin/invoices"], [inv.id]]} actions={<><BackLink href="/admin/invoices">بازگشت</BackLink>{inv.status !== "paid" && <button className="btn btn-sage btn-sm" onClick={() => { markInvoicePaid(inv.id); toast("پرداخت نمایشی ثبت شد.", "info"); }}><CheckCheck size={15} />ثبت پرداخت</button>}<button className="btn btn-dark btn-sm" onClick={() => window.print()}><Printer size={15} />چاپ</button></>} />
      <InvoiceView inv={inv} />
    </>
  );
}
