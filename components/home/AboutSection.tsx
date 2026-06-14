import SectionHeader from "@/components/ui/SectionHeader";
import { highlights } from "@/lib/data/content";
import { site } from "@/lib/data/site";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="container">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          description="Get to know more about my background, passion, and dedication to technology"
        />
        <div className="about-content">
          <div className="about-text">
            <p>
              I&apos;m <strong>{site.fullName}</strong>, a 21-year-old professionally taught computer
              technician from Brgy. Cagay, Roxas City, Capiz. Currently pursuing my Bachelor of
              Science in Computer Science at Filamer Christian University, I combine academic
              excellence with hands-on technical expertise.
            </p>
            <p>
              My journey in technology began with curiosity and has evolved into a passion for
              solving complex technical challenges. As a self-taught technician, I&apos;ve developed
              comprehensive skills in hardware diagnostics, software troubleshooting, and device
              repair across multiple platforms.
            </p>
            <p>
              I&apos;m committed to delivering exceptional digital solutions and maintaining the
              highest standards of service quality. Whether it&apos;s repairing computers,
              troubleshooting devices, or providing technical support, I approach every project with
              professionalism and attention to detail.
            </p>
            <div className="about-actions">
              <Link href="/ricardo" className="button-lrn">
                Learn More About Me
              </Link>
            </div>
          </div>
          <div className="about-highlights">
            {highlights.map((item) => (
              <div key={item.title} className="highlight-card">
                <div className="highlight-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
