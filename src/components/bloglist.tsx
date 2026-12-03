"use client";
import { useState } from "react";
import { ArticleCard } from "./cards";
import { Tabs } from "./ui";
import { articles } from "@/data/content";

export default function BlogList() {
  const cats = ["همه", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [c, setC] = useState("همه");
  const list = c === "همه" ? articles : articles.filter((a) => a.category === c);
  return (
    <div className="container-x py-16">
      <Tabs label="دسته مقالات" value={c} onChange={setC} items={cats.map((x) => ({ id: x, label: x }))} />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => <div key={a.slug} className="pop-in"><ArticleCard a={a} /></div>)}</div>
    </div>
  );
}
