import PersonProjectsPage from "@/components/portfolio/PersonProjectsPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joshua Quitoy | Projects",
  description: "Projects by Joshua Quitoy with descriptions, technologies, and screenshots.",
};

export default function JoshuaProjectsPage() {
  return <PersonProjectsPage profile={getPersonProfile("joshua")} />;
}
