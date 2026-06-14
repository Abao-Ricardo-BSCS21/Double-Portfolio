import { getPersonHref } from "@/lib/portfolio";
import type { PersonProfile } from "@/lib/types/portfolio";
import Image from "next/image";
import Link from "next/link";

type PersonHomePageProps = {
  profile: PersonProfile;
};

export default function PersonHomePage({ profile }: PersonHomePageProps) {
  return (
    <section className="person-home">
      <div className="container">
        <div className="person-home-content">
          <div className="person-home-image">
            <div className="image-wrapper">
              <Image
                src={profile.profileImage}
                alt={profile.fullName}
                className="profile-img"
                width={320}
                height={400}
                priority
              />
              <div className="image-decoration" />
            </div>
          </div>
          <div className="person-home-text">
            <div className="hero-badge">
              <span>Portfolio</span>
            </div>
            <h1 className="person-home-title">
              {profile.fullName}
            </h1>
            <p className="person-home-role">{profile.title}</p>
            <p className="person-home-intro">{profile.intro}</p>
            <div className="person-home-buttons">
              <Link href={getPersonHref(profile.slug, "about")} className="button-hire">
                Learn About Me
              </Link>
              <Link href={getPersonHref(profile.slug, "contact")} className="button-lrn">
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
