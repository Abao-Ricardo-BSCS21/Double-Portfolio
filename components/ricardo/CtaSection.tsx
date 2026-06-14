import RicardoSocialLinks from "@/components/ui/RicardoSocialLinks";
import { site } from "@/lib/data/site";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2>Let&apos;s Work Together</h2>
          <p>I&apos;m always open to new opportunities and projects. Feel free to reach out!</p>
          <div className="profile-contact-links profile-page-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
          </div>
          <RicardoSocialLinks className="profile-page-contact" />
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
