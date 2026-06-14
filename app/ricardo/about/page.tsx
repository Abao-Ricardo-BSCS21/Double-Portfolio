import PersonAboutPage from "@/components/portfolio/PersonAboutPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | About",
  description: "Personal background, education, career goals, and interests of Ricardo Abao Jr.",
};

export default function RicardoAboutPage() {
  return <PersonAboutPage profile={getPersonProfile("ricardo")} />;
}
