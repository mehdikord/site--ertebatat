import type { ReactNode } from "react";
import { DashShell } from "@/components/dash";

export const metadata = { title: "مدیریت (نمایشی)" };
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <DashShell kind="admin">{children}</DashShell>;
}
