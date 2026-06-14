import { joshua } from "@/lib/data/joshua";
import Link from "next/link";

export default function JoshuaCtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2>Let&apos;s Work Together</h2>
          <p>Reach out for collaborations in development, journalism, or project leadership.</p>
          <div className="profile-contact-links profile-page-contact">
            <a href={`mailto:${joshua.email}`}>{joshua.email}</a>
            <a href={joshua.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={joshua.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={joshua.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href={joshua.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={`tel:${joshua.phone}`}>{joshua.phone}</a>
          </div>
          <div className="cta-buttons">
            <Link href="/" className="button-lrn">
              BACK TO HOME
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
