import { site } from "@/lib/data/site";
import Image from "next/image";

export default function AboutHeroSection() {
  return (
    <section className="about-hero">
      <div className="container">
        <div className="about-hero-content">
          <div className="about-hero-image">
            <Image
              src={site.profileImage}
              alt={site.name}
              className="about-profile-img"
              width={280}
              height={350}
              priority
            />
          </div>
          <div className="about-hero-text">
            <h1 className="about-hero-title">
              About <span className="green">Me</span>
            </h1>
            <p className="about-hero-subtitle">{site.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
