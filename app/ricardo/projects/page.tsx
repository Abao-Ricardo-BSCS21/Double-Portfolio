import PersonProjectsPage from "@/components/portfolio/PersonProjectsPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | Projects",
  description: "Projects by Ricardo Abao Jr. with descriptions, technologies, and screenshots.",
};

export default function RicardoProjectsPage() {
  return <PersonProjectsPage profile={getPersonProfile("ricardo")} />;
}
