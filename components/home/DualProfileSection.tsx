import { joshua } from "@/lib/data/joshua";
import { site } from "@/lib/data/site";
import Image from "next/image";
import Link from "next/link";

export default function DualProfileSection() {
  return (
    <section id="home" className="dual-profile main-home">
      <div className="container">
        <div className="dual-profile-intro">
          <div className="hero-badge">
            <span>Double Portfolio</span>
          </div>
          <h1 className="dual-profile-title">
            Two Creators, <span className="green">One Vision</span>
          </h1>
          <p className="dual-profile-description">
            A shared showcase of technical expertise and creative storytelling from Ricardo and
            Joshua.
          </p>
        </div>

        <div className="dual-profile-columns">
          <div className="profile-column profile-column-left">
            <div className="profile-image-block">
              <div className="image-wrapper">
                <Image
                  src={site.profileImage}
                  alt={site.fullName}
                  className="profile-img"
                  width={280}
                  height={280}
                  priority
                />
                <div className="image-decoration" />
              </div>
            </div>
            <div className="profile-identity">
              <h2>{site.fullName}</h2>
              <p>{site.title}</p>
              <span>{site.location}</span>
            </div>
            <p className="main-home-intro">
              Computer technician and BSCS student delivering hardware repair, troubleshooting, and
              web development solutions.
            </p>
            <Link href="/ricardo" className="button-hire">
              View Ricardo&apos;s Portfolio
            </Link>
          </div>

          <div className="profile-column profile-column-right">
            <div className="profile-image-block">
              <div className="image-wrapper">
                <Image
                  src={joshua.profileImage}
                  alt={joshua.name}
                  className="profile-img"
                  width={280}
                  height={280}
                  priority
                />
                <div className="image-decoration" />
              </div>
            </div>
            <div className="profile-identity">
              <h2>{joshua.name}</h2>
              <p>{joshua.degree}</p>
              <span>{joshua.location}</span>
            </div>
            <p className="main-home-intro">
              Computer Science student and campus journalist building technology-driven projects
              with strong communication and leadership.
            </p>
            <Link href="/joshua" className="button-hire">
              View Joshua&apos;s Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
