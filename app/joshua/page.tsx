import PersonHomePage from "@/components/portfolio/PersonHomePage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joshua Quitoy | Home",
  description: "Home page of Joshua Quitoy — computer science student and campus journalist.",
};

export default function JoshuaHomePage() {
  return <PersonHomePage profile={getPersonProfile("joshua")} />;
}
