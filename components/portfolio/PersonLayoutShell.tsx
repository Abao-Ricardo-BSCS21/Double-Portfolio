import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { PersonSlug } from "@/lib/types/portfolio";
import type { ReactNode } from "react";

type PersonLayoutShellProps = {
  person: PersonSlug;
  children: ReactNode;
};

export default function PersonLayoutShell({ person, children }: PersonLayoutShellProps) {
  return (
    <>
      <Navbar person={person} />
      {children}
      <Footer variant="profile" />
    </>
  );
}
