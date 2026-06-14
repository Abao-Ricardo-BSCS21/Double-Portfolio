import PersonContactPage from "@/components/portfolio/PersonContactPage";
import { getPersonProfile } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joshua Quitoy | Contact",
  description: "Contact Joshua Quitoy via email, phone, social media, and GitHub.",
};

export default function JoshuaContactPage() {
  return <PersonContactPage profile={getPersonProfile("joshua")} />;
}
