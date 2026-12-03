"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { Photo } from "@/components/ui";
import { SortTh, useSorted } from "@/components/admin-bits";
import { useDemo } from "@/lib/store";
import { products, catName, availabilityLabel, type Availability } from "@/data/catalog";

export default function AdminProducts() {
  const { productAvail, setProductAvail, toast } = useDemo();
  const s = useSorted(products, { name: (p) => p.name, cat: (p) => p.category, origin: (p) => p.origin, pop: (p) => p.popularity });
  return (
    <>
      <PageHead title="مدیریت کاتالوگ" desc="تغییر وضعیت دسترس‌پذیری در کارت‌ها و صفحه محصول نیز اعمال می‌شود." crumbs={[["مدیریت", "/admin"], ["کاتالوگ"]]} />
      <Panel>
        <table className="data-table stack">
          <thead><tr><th>تصویر</th><SortTh k="name" label="محصول" s={s} /><SortTh k="cat" label="دسته" s={s} /><SortTh k="origin" label="مبدأ" s={s} /><th>حداقل استعلام</th><SortTh k="pop" label="محبوبیت" s={s} /><th>دسترس‌پذیری</th><th /></tr></thead>
          <tbody>{s.sorted.map((p) => <tr key={p.slug}>
            <td><Photo src={p.images[0]} alt="" className="h-12 w-16 rounded-lg object-cover" /></td>
            <td data-label="محصول" className="max-w-[240px] font-semibold">{p.name}</td><td data-label="دسته">{catName(p.category)}</td><td data-label="مبدأ">{p.origin}</td><td data-label="حداقل استعلام">{p.moq}</td><td data-label="محبوبیت">{p.popularity.toLocaleString("fa-IR")}</td>
            <td data-label="دسترس‌پذیری"><select aria-label={`دسترس‌پذیری ${p.name}`} value={productAvail[p.slug]} onChange={(e) => { setProductAvail(p.slug, e.target.value as Availability); toast("وضعیت محصول تغییر کرد.", "info"); }} className="field !min-h-[34px] !rounded-full !py-0.5 text-xs">{(Object.keys(availabilityLabel) as Availability[]).map((k) => <option key={k} value={k}>{availabilityLabel[k]}</option>)}</select></td>
            <td><Link href={`/products/${p.slug}`} className="btn btn-ghost btn-sm"><ExternalLink size={13} />صفحه عمومی</Link></td>
          </tr>)}</tbody>
        </table>
      </Panel>
    </>
  );
}
