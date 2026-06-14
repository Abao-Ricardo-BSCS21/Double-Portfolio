import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonProfile } from "@/lib/types/portfolio";

type PersonSkillsPageProps = {
  profile: PersonProfile;
};

const skillSections = [
  { key: "programmingLanguages", title: "Programming Languages" },
  { key: "frameworksAndLibraries", title: "Frameworks and Libraries" },
  { key: "databaseTechnologies", title: "Database Technologies" },
  { key: "developmentTools", title: "Development Tools" },
] as const;

export default function PersonSkillsPage({ profile }: PersonSkillsPageProps) {
  const { skillsPage } = profile;

  return (
    <section className="person-page">
      <div className="container">
        <SectionHeader
          label="Skills"
          title="Technical Skills"
          description="Programming languages, frameworks, databases, and development tools"
        />
        <div className="skills-grid">
          {skillSections.map((section) => (
            <div key={section.key} className="skill-category">
              <h3>{section.title}</h3>
              <ul className="skill-list">
                {skillsPage[section.key].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
