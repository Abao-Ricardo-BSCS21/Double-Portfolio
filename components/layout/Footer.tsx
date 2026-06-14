import Link from "next/link";
import { joshua } from "@/lib/data/joshua";
import { site } from "@/lib/data/site";

type FooterProps = {
  variant?: "home" | "profile";
};

export default function Footer({ variant = "home" }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Double Portfolio</h3>
            <p>{site.name} & {joshua.name}</p>
            <p>Technical expertise and creative storytelling</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/ricardo">Ricardo</Link>
              </li>
              <li>
                <Link href="/joshua">Joshua</Link>
              </li>
              <li>
                <Link href="/ricardo/projects">Ricardo Projects</Link>
              </li>
              <li>
                <Link href="/joshua/projects">Joshua Projects</Link>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <ul className="footer-links">
              <li>
                <Link href="/ricardo/contact">Ricardo — Contact</Link>
              </li>
              <li>
                <Link href="/joshua/contact">Joshua — Contact</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
