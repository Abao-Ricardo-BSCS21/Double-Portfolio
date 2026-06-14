import PersonAboutPage from "@/components/portfolio/PersonAboutPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joshua Quitoy | About",
  description: "Personal background, education, career goals, and interests of Joshua Quitoy.",
};

export default function JoshuaAboutPage() {
  return <PersonAboutPage profile={getPersonProfile("joshua")} />;
}
