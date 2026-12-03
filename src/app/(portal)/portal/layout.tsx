import type { ReactNode } from "react";
import { DashShell } from "@/components/dash";

export const metadata = { title: "پنل مشتری (نمایشی)" };
export default function PortalLayout({ children }: { children: ReactNode }) {
  return <DashShell kind="portal">{children}</DashShell>;
}
