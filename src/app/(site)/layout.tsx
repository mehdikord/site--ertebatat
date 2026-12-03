import type { ReactNode } from "react";
import { Header, Footer } from "@/components/site-chrome";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white">پرش به محتوای اصلی</a>
      <Header />
      <main id="main" className="page-in">{children}</main>
      <Footer />
    </>
  );
}
