import { joshuaSkills } from "@/lib/data/joshua";

export default function JoshuaSkillsSection() {
  return (
    <section className="skills-section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {joshuaSkills.map((category) => (
            <div key={category.title} className="skill-category">
              <h3>{category.title}</h3>
              <ul className="skill-list">
                {category.items.map((item) => (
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
