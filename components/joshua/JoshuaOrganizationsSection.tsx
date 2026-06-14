import SectionHeader from "@/components/ui/SectionHeader";
import { joshuaOrganizations } from "@/lib/data/joshua";

export default function JoshuaOrganizationsSection() {
  return (
    <section className="education-section">
      <div className="container">
        <SectionHeader
          label="Experience"
          title="Organizations"
          description="Editorial leadership and journalism roles at The Hillside Echo"
        />
        <div className="profile-page-list">
          {joshuaOrganizations.map((item) => (
            <div key={`${item.role}-${item.year}`} className="profile-page-list-item">
              <strong>{item.role}</strong>
              <span>
                {item.org} · {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
