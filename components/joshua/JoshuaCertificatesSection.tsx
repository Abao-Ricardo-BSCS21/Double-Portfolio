import SectionHeader from "@/components/ui/SectionHeader";
import { joshuaAwards, joshuaCertificates } from "@/lib/data/joshua";

export default function JoshuaCertificatesSection() {
  return (
    <section className="education-section">
      <div className="container">
        <SectionHeader
          label="Recognition"
          title="Certificates and Awards"
          description="Competition wins, academic honors, and journalism achievements"
        />
        <div className="profile-page-list">
          {joshuaCertificates.map((cert) => (
            <div key={`${cert.title}-${cert.event}`} className="profile-page-list-item">
              <strong>{cert.title}</strong>
              <span>{cert.event}</span>
            </div>
          ))}
        </div>
        <div className="profile-awards profile-page-awards">
          {joshuaAwards.map((award) => (
            <div key={award.title} className="profile-award-badge">
              <strong>{award.title}</strong>
              <span>{award.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
