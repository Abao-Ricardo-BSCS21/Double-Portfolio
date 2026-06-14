import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { joshua } from "@/lib/data/joshua";
import { site } from "@/lib/data/site";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="home" className="hero dual-hero">
      <div className="dual-hero-photos">
        <div className="dual-hero-photo dual-hero-photo-left">
          <Image
            src={site.profileImage}
            alt={`${site.name} - Computer Technician`}
            fill
            priority
            sizes="50vw"
            className="dual-hero-img"
          />
          <div className="dual-hero-overlay" />
          <div className="dual-hero-label">
            <span className="dual-hero-name">{site.name}</span>
            <span className="dual-hero-role">{site.title}</span>
          </div>
        </div>
        <div className="dual-hero-photo dual-hero-photo-right">
          <Image
            src={joshua.profileImage}
            alt={`${joshua.name} - Computer Science Student`}
            fill
            priority
            sizes="50vw"
            className="dual-hero-img"
          />
          <div className="dual-hero-overlay" />
          <div className="dual-hero-label">
            <span className="dual-hero-name">{joshua.name}</span>
            <span className="dual-hero-role">{joshua.degree}</span>
          </div>
        </div>
      </div>

      <div className="dual-hero-details">
        <div className="container">
          <div className="dual-hero-badge">
            <span>Double Portfolio</span>
          </div>
          <h1 className="dual-hero-title">
            Two Creators, <span className="green">One Vision</span>
          </h1>
          <p className="dual-hero-description">
            A shared showcase of technical expertise and creative storytelling — from computer repair
            and web development to campus journalism and innovation.
          </p>
          <div className="dual-hero-buttons">
            <Link href="#about" className="button-hire">
              Ricardo&apos;s Profile
            </Link>
            <Link href="#joshua" className="button-lrn">
              Joshua&apos;s Profile
            </Link>
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
