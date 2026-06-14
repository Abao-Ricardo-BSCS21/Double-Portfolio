import type { Metadata } from "next";
import "@/styles/portfolio.css";

export const metadata: Metadata = {
  title: "Ricardo Abao Jr. | Portfolio - Computer Technician & BSCS Student",
  description:
    "Ricardo B. Abao Jr. - Professional Portfolio | BSCS Student & Computer Technician | Digital Solutions Expert",
  keywords: [
    "Computer Technician",
    "BSCS Student",
    "IT Services",
    "Computer Repair",
    "Ricardo Abao",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
