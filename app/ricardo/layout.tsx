import PersonLayoutShell from "@/components/portfolio/PersonLayoutShell";
import type { ReactNode } from "react";

export default function RicardoLayout({ children }: { children: ReactNode }) {
  return <PersonLayoutShell person="ricardo">{children}</PersonLayoutShell>;
}
