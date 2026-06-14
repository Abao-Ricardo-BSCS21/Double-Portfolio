import { joshua } from "@/lib/data/joshua";
import Image from "next/image";

export default function JoshuaHeroSection() {
  return (
    <section className="about-hero">
      <div className="container">
        <div className="about-hero-content">
          <div className="about-hero-image">
            <div className="image-wrapper">
              <Image
                src={joshua.profileImage}
                alt={joshua.name}
                className="about-profile-img profile-img"
                width={280}
                height={350}
                priority
              />
              <div className="image-decoration" />
            </div>
          </div>
          <div className="about-hero-text">
            <h1 className="about-hero-title">
              About <span className="green">Joshua</span>
            </h1>
            <p className="about-hero-subtitle">{joshua.degree}</p>
            <p className="about-hero-subtitle">{joshua.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
