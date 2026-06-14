import { site } from "@/lib/data/site";

export default function AboutIntroSection() {
  return (
    <section className="about-intro">
      <div className="container">
        <div className="intro-content">
          <h2 className="section-title">Who I Am</h2>
          <div className="intro-text">
            <p>
              Hey! I&apos;m <strong>{site.fullName}</strong>, a 21-year-old professionally taught
              technician from Brgy. Cagay, Roxas City, Capiz. Currently, I&apos;m pursuing my
              Bachelor of Science in Computer Science (BSCS) at Filamer Christian University,
              where I&apos;m in my 3rd year of studies.
            </p>
            <p>
              My passion for technology started at a young age, and I&apos;ve been honing my skills
              in computer repair and maintenance ever since. As a professionally taught technician,
              I&apos;ve gained hands-on experience in diagnosing and fixing various hardware and
              software issues across different devices.
            </p>
            <p>
              I&apos;m dedicated to bringing digital computer solutions to those in need, combining my
              technical expertise with a commitment to excellence and customer satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
