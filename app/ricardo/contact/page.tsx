import PersonContactPage from "@/components/portfolio/PersonContactPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | Contact",
  description: "Contact Ricardo Abao Jr. via email, phone, social media, and GitHub.",
};

export default function RicardoContactPage() {
  return <PersonContactPage profile={getPersonProfile("ricardo")} />;
}
