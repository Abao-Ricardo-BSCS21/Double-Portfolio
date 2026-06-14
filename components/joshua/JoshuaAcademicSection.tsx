import SectionHeader from "@/components/ui/SectionHeader";
import { joshuaAcademicWork } from "@/lib/data/joshua";

export default function JoshuaAcademicSection() {
  return (
    <section className="about-intro">
      <div className="container">
        <SectionHeader
          label="Academics"
          title="Academic Work and Achievements"
          description="Venture development and research-driven innovation"
        />
        {joshuaAcademicWork.map((work) => (
          <div key={work.title} className="profile-academic-item profile-page-academic">
            <div className="profile-academic-header">
              <strong>{work.title}</strong>
              <span>{work.year}</span>
            </div>
            <p className="profile-academic-subtitle">{work.subtitle}</p>
            <p className="profile-academic-role">{work.role}</p>
            <p>{work.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
