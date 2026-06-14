import SectionHeader from "@/components/ui/SectionHeader";
import { homeSkills } from "@/lib/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionHeader
          label="My Skills"
          title="Technical Expertise"
          description="A comprehensive range of technical skills and competencies"
        />
        <div className="skills-grid">
          {homeSkills.map((skill) => (
            <div key={skill.title} className="skill-card">
              <div className="skill-header">
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
              </div>
              <ul className="skill-list">
                {skill.items.map((item) => (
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
