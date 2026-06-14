import SectionHeader from "@/components/ui/SectionHeader";
import { joshuaProjects } from "@/lib/data/joshua";

export default function JoshuaProjectsSection() {
  return (
    <section className="achievements-section">
      <div className="container">
        <SectionHeader
          label="Portfolio"
          title="Recent Projects"
          description="Web systems and digital solutions built for real-world use"
        />
        <div className="achievements-grid">
          {joshuaProjects.map((project) => (
            <div key={project.title} className="achievement-card">
              <div className="achievement-icon">🚀</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="profile-page-meta">{project.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
