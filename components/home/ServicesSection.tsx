import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/lib/data/services";

export default function ServicesSection() {
  return (
    <section id="services" className="services">
      <div className="container">
        <SectionHeader
          label="Services"
          title="What We Offer"
          description="Combined expertise from Ricardo and Joshua — technical repair, development, content, and innovation under one portfolio"
        />
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
