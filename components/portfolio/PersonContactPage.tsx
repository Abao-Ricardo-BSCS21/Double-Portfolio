import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonProfile } from "@/lib/types/portfolio";

type PersonContactPageProps = {
  profile: PersonProfile;
};

export default function PersonContactPage({ profile }: PersonContactPageProps) {
  const phoneHref = profile.phoneHref ?? `tel:${profile.phone}`;

  return (
    <section className="person-page">
      <div className="container">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          description="Email, phone, social media, and GitHub profile"
        />
        <div className="contact-wrapper person-contact-wrapper">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email Address</h3>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h3>Mobile Number</h3>
              <a href={phoneHref}>{profile.phone}</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">💻</div>
              <h3>GitHub Profile</h3>
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                {profile.social.github.replace("https://", "")}
              </a>
            </div>
            <div className="contact-card contact-card-social">
              <div className="contact-icon">🔗</div>
              <h3>Social Media Links</h3>
              <div className="profile-contact-links">
                {profile.social.linkedin ? (
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                ) : null}
                {profile.social.facebook ? (
                  <a href={profile.social.facebook} target="_blank" rel="noopener noreferrer">
                    Facebook
                  </a>
                ) : null}
                {profile.social.instagram ? (
                  <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                ) : null}
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
