import { joshuaAboutParagraphs } from "@/lib/data/joshua";

export default function JoshuaIntroSection() {
  return (
    <section className="about-intro">
      <div className="container">
        <div className="intro-content">
          <h2 className="section-title">Who I Am</h2>
          <div className="intro-text">
            {joshuaAboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
