import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonProfile } from "@/lib/types/portfolio";

type PersonAboutPageProps = {
  profile: PersonProfile;
};

export default function PersonAboutPage({ profile }: PersonAboutPageProps) {
  const { about } = profile;

  return (
    <section className="person-page">
      <div className="container">
        <SectionHeader
          label="About"
          title={`About ${profile.fullName}`}
          description="Personal background, education, goals, and interests"
        />
        <div className="person-page-grid">
          <article className="profile-detail-card">
            <h3>Personal Background</h3>
            <p>{about.personalBackground}</p>
          </article>
          <article className="profile-detail-card">
            <h3>Educational Background</h3>
            <p>{about.educationalBackground}</p>
          </article>
          <article className="profile-detail-card">
            <h3>Career Goals</h3>
            <p>{about.careerGoals}</p>
          </article>
          <article className="profile-detail-card">
            <h3>Interests and Hobbies</h3>
            <ul className="person-bullet-list">
              {about.interestsAndHobbies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
