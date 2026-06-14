import { education, site } from "@/lib/data/site";
import Image from "next/image";

export default function EducationSection() {
  return (
    <section className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          <div className="education-card">
            <div className="education-image">
              <Image
                src={site.universityImage}
                alt={education.school}
                width={600}
                height={200}
                unoptimized
              />
            </div>
            <div className="education-content">
              <h3>{education.school}</h3>
              <p className="education-degree">{education.degree}</p>
              <p className="education-year">{education.year}</p>
              <p className="education-location">{education.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
