"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { Panel, PageHead } from "@/components/dash";
import { QBadge } from "@/components/badges";
import { Modal, EmptyState, BackLink } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { currencyLabel, quoteTotal } from "@/data/ops";
import { fa, money, num } from "@/lib/format";

export default function QuotationDetail() {
  const { id } = useParams<{ id: string }>();
  const { quotes, setQuoteStatus, toast, orders } = useDemo();
  const [modal, setModal] = useState<null | "approve" | "reject">(null);
  const q = quotes.find((x) => x.id === id);
  if (!q) return <EmptyState title="پیشنهاد یافت نشد" />;
  const total = quoteTotal(q);
  const order = orders.find((o) => o.quoteId === q.id);
  const confirm = () => {
    setQuoteStatus(q.id, modal === "approve" ? "approved" : "rejected");
    toast(modal === "approve" ? `پیشنهاد ${q.id} تأیید شد (نمایشی). هیچ خریدی انجام نشده است.` : `پیشنهاد ${q.id} رد شد (نمایشی).`, modal === "approve" ? "success" : "info");
    setModal(null);
  };
  return (
    <>
      <PageHead title={`پیشنهاد قیمت ${q.id}`} crumbs={[["پنل", "/portal"], ["پیشنهادها", "/portal/quotations"], [q.id]]} actions={<BackLink href="/portal/quotations">بازگشت</BackLink>} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="اطلاعات پیشنهاد" action={<QBadge s={q.status} />}>
          <div className="p-6">
            <p className="text-xs text-muted">محصول</p><h2 className="text-xl font-bold">{q.product}</h2>
            <p className="mt-1 text-sm text-muted">تأمین‌کننده: {q.supplier} • درخواست: <Link href={`/portal/requests/${q.requestId}`} className="ltr font-semibold text-bronze-deep underline">{q.requestId}</Link></p>
            <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-taupe/30 bg-taupe/30 text-sm sm:grid-cols-2">
              {[["مقدار پیشنهادی", `${num(q.qty)} ${q.unit}`], ["قیمت واحد", money(q.unitPrice, q.currency)], ["واحد پول", currencyLabel[q.currency]], ["تاریخ صدور", q.issued], ["شرایط تحویل", q.delivery], ["شرایط پرداخت", q.payment], ["اعتبار پیشنهاد تا", q.expiry], ["یادداشت‌های تجاری", q.notes]].map(([k, v]) => <div key={k} className="bg-soft p-4"><dt className="text-xs text-muted">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}
            </dl>
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel title="جمع‌بندی مالی"><div className="space-y-3 p-6 text-sm"><div className="flex justify-between text-muted"><span>{fa(q.qty.toLocaleString("en"))} × {money(q.unitPrice, q.currency)}</span></div><p className="text-3xl font-extrabold">{money(total, q.currency)}</p><p className="text-xs text-muted">قیمت کل بدون هزینه حمل و بیمه (نمونه).</p></div></Panel>
          <Panel title="تصمیم شما">
            <div className="space-y-3 p-6">
              {q.status === "pending" ? (<>
                <p className="flex items-center gap-2 text-sm text-bronze-deep"><Clock size={16} />در انتظار تصمیم تا {q.expiry}</p>
                <button className="btn btn-sage w-full" onClick={() => setModal("approve")}><CheckCircle2 size={17} />تأیید پیشنهاد</button>
                <button className="btn btn-ghost w-full" onClick={() => setModal("reject")}><XCircle size={17} />رد پیشنهاد</button>
              </>) : (<>
                <p className={`flex items-center gap-2 font-bold ${q.status === "approved" ? "text-sage-deep" : "text-clay"}`}>{q.status === "approved" ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{q.status === "approved" ? "این پیشنهاد تأیید شده است." : q.status === "rejected" ? "این پیشنهاد رد شده است." : ""}</p>
                {order && <Link href={`/portal/orders/${order.id}`} className="btn btn-dark w-full">مشاهده سفارش {order.id}</Link>}
                {q.status !== "draft" && !order && <button className="btn btn-ghost btn-sm w-full" onClick={() => { setQuoteStatus(q.id, "pending"); toast("وضعیت به «در انتظار تصمیم» بازگشت.", "info"); }}>بازگرداندن به حالت انتظار (نمایشی)</button>}
              </>)}
              <p className="text-xs leading-6 text-muted">تأیید یا رد فقط در همین نشست مرورگر اثر می‌گذارد و هیچ خرید واقعی انجام نمی‌شود.</p>
            </div>
          </Panel>
        </div>
      </div>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === "approve" ? "تأیید پیشنهاد قیمت" : "رد پیشنهاد قیمت"} footer={<><button className="btn btn-ghost btn-sm" onClick={() => setModal(null)}>انصراف</button><button className={`btn btn-sm ${modal === "approve" ? "btn-sage" : "btn-danger"}`} onClick={confirm}>{modal === "approve" ? "بله، تأیید می‌کنم" : "بله، رد می‌کنم"}</button></>}>
        {modal === "approve" ? "با تأیید، وضعیت پیشنهاد در این نمایش به «تأیید شده» تغییر می‌کند." : "با رد پیشنهاد، وضعیت آن در این نمایش به «رد شده» تغییر می‌کند."}
        <p className="mt-3 font-semibold text-ink">{q.product} — {money(total, q.currency)}</p>
      </Modal>
    </>
  );
}
