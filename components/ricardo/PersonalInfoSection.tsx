import { personalInfo } from "@/lib/data/content";

export default function PersonalInfoSection() {
  return (
    <section className="personal-info-section">
      <div className="container">
        <h2 className="section-title">Personal Information</h2>
        <div className="personal-info-grid">
          {personalInfo.map((item) => (
            <div key={item.label} className="info-item">
              <span className="info-label">{item.label}</span>
              <span className="info-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
