import ContactForm from "@/components/ui/ContactForm";
import RicardoSocialLinks from "@/components/ui/RicardoSocialLinks";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/lib/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <SectionHeader
          label="Get In Touch"
          title="Contact Me"
          description="Let's discuss how I can help with your technical needs"
        />
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email</h3>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h3>Phone</h3>
              <a href={site.phoneHref}>{site.phone}</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Location</h3>
              <p>{site.location}</p>
            </div>
            <div className="contact-card contact-card-social">
              <div className="contact-icon">🔗</div>
              <h3>Social Links</h3>
              <RicardoSocialLinks />
            </div>
          </div>
          <div className="contact-form-wrapper">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
