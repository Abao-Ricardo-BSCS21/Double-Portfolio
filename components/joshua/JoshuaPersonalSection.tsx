import { joshuaMemberships, joshuaPersonalInfo } from "@/lib/data/joshua";

export default function JoshuaPersonalSection() {
  return (
    <section className="personal-info-section">
      <div className="container">
        <h2 className="section-title">Personal Information</h2>
        <div className="personal-info-grid">
          {joshuaPersonalInfo.map((item) => (
            <div key={item.label} className="info-item">
              <span className="info-label">{item.label}</span>
              <span className="info-value">{item.value}</span>
            </div>
          ))}
        </div>
        <div className="profile-page-memberships">
          <h3>A Member Of</h3>
          <div className="profile-tags">
            {joshuaMemberships.map((membership) => (
              <span key={membership} className="profile-tag">
                {membership}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
