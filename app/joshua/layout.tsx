import PersonLayoutShell from "@/components/portfolio/PersonLayoutShell";
import type { ReactNode } from "react";

export default function JoshuaLayout({ children }: { children: ReactNode }) {
  return <PersonLayoutShell person="joshua">{children}</PersonLayoutShell>;
}
