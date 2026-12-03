import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { DemoProvider } from "@/lib/store";

/* Self-hosted fonts (no external requests).
   Estedad — Persian variable font by Amin Abedi (SIL OFL 1.1), weights 100–900.
   Cormorant Garamond — Latin display face for the brand wordmark (SIL OFL 1.1). */
const estedad = localFont({
  src: "./fonts/Estedad-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-estedad",
  fallback: ["Tahoma", "system-ui", "sans-serif"],
});

const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/CormorantGaramond-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-cormorant",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const metadata: Metadata = {
  title: {
    default: "مریدین تجارت بین‌الملل | MERIDIAN GLOBAL TRADE",
    template: "%s | مریدین تجارت بین‌الملل",
  },
  description:
    "پلتفرم نمایشی تأمین کالا، واردات و توسعه همکاری‌های تجاری با بازارهای چین و امارات. تمام داده‌های این وب‌سایت نمونه و آزمایشی است.",
};

export const viewport: Viewport = {
  themeColor: "#F8F5F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth" className={`${estedad.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
