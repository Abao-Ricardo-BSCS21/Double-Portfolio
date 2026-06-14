import PersonHomePage from "@/components/portfolio/PersonHomePage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | Home",
  description: "Home page of Ricardo B. Abao Jr. — computer technician and BSCS student.",
};

export default function RicardoHomePage() {
  return <PersonHomePage profile={getPersonProfile("ricardo")} />;
}
