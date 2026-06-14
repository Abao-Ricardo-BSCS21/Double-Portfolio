import SectionHeader from "@/components/ui/SectionHeader";
import {
  joshua,
  joshuaAcademicWork,
  joshuaAwards,
  joshuaCertificates,
  joshuaMemberships,
  joshuaOrganizations,
  joshuaProjects,
  joshuaSkills,
} from "@/lib/data/joshua";

export default function JoshuaDetailsSection() {
  return (
    <section id="joshua" className="joshua-details">
      <div className="container">
        <SectionHeader
          label="Partner Portfolio"
          title={joshua.name}
          description={`${joshua.location} · ${joshua.degree}`}
        />

        <div className="joshua-details-grid">
          <div className="joshua-card joshua-card-wide">
            <h3>About</h3>
            <p>{joshua.about}</p>
          </div>

          <div className="joshua-card">
            <h3>Organizations</h3>
            <ul className="joshua-list">
              {joshuaOrganizations.map((item) => (
                <li key={`${item.role}-${item.year}`}>
                  <strong>{item.role}</strong>
                  <span>
                    {item.org} · {item.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="joshua-card">
            <h3>Beyond Coding</h3>
            {joshua.beyondCoding.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="joshua-card joshua-card-wide">
            <h3>Skills</h3>
            <div className="joshua-skills-grid">
              {joshuaSkills.map((category) => (
                <div key={category.title} className="joshua-skill-group">
                  <h4>{category.title}</h4>
                  <div className="joshua-tags">
                    {category.items.map((item) => (
                      <span key={item} className="joshua-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="joshua-card">
            <h3>Recent Projects</h3>
            <ul className="joshua-list">
              {joshuaProjects.map((project) => (
                <li key={project.title}>
                  <strong>{project.title}</strong>
                  <span>
                    {project.description} · {project.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="joshua-card">
            <h3>Certificates and Awards</h3>
            <ul className="joshua-list">
              {joshuaCertificates.map((cert) => (
                <li key={`${cert.title}-${cert.event}`}>
                  <strong>{cert.title}</strong>
                  <span>{cert.event}</span>
                </li>
              ))}
            </ul>
            <div className="joshua-awards">
              {joshuaAwards.map((award) => (
                <div key={award.title} className="joshua-award-badge">
                  <strong>{award.title}</strong>
                  <span>{award.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="joshua-card">
            <h3>Academic Work and Achievements</h3>
            {joshuaAcademicWork.map((work) => (
              <div key={work.title} className="joshua-academic-item">
                <div className="joshua-academic-header">
                  <strong>{work.title}</strong>
                  <span>{work.year}</span>
                </div>
                <p className="joshua-academic-subtitle">{work.subtitle}</p>
                <p className="joshua-academic-role">{work.role}</p>
                <p>{work.description}</p>
              </div>
            ))}
          </div>

          <div className="joshua-card">
            <h3>A Member Of</h3>
            <div className="joshua-tags">
              {joshuaMemberships.map((membership) => (
                <span key={membership} className="joshua-tag">
                  {membership}
                </span>
              ))}
            </div>
          </div>

          <div className="joshua-card joshua-card-wide joshua-contact-card">
            <h3>Get in Touch</h3>
            <div className="joshua-contact-links">
              <a href={`mailto:${joshua.email}`}>{joshua.email}</a>
              <a href={joshua.social.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={joshua.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={joshua.social.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={joshua.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={`tel:${joshua.phone}`}>{joshua.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
