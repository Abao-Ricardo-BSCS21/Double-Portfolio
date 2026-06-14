import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonProfile } from "@/lib/types/portfolio";
import Image from "next/image";

type PersonProjectsPageProps = {
  profile: PersonProfile;
};

export default function PersonProjectsPage({ profile }: PersonProjectsPageProps) {
  return (
    <section className="person-page">
      <div className="container">
        <SectionHeader
          label="Portfolio"
          title="Projects"
          description="Selected projects with descriptions, technologies, and screenshots"
        />
        <div className="person-projects-grid">
          {profile.projects.map((project) => (
            <article key={project.title} className="person-project-card">
              <div className="person-project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={640}
                  height={360}
                  unoptimized
                />
              </div>
              <div className="person-project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {"year" in project && project.year ? (
                  <p className="profile-page-meta">{project.year}</p>
                ) : null}
                <div className="profile-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="profile-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
