import PersonSkillsPage from "@/components/portfolio/PersonSkillsPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joshua Quitoy | Skills",
  description: "Programming languages, frameworks, databases, and tools used by Joshua Quitoy.",
};

export default function JoshuaSkillsPage() {
  return <PersonSkillsPage profile={getPersonProfile("joshua")} />;
}
