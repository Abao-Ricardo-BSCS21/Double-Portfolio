import PersonSkillsPage from "@/components/portfolio/PersonSkillsPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | Skills",
  description: "Programming languages, frameworks, databases, and tools used by Ricardo Abao Jr.",
};

export default function RicardoSkillsPage() {
  return <PersonSkillsPage profile={getPersonProfile("ricardo")} />;
}
