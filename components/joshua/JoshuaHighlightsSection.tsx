import SectionHeader from "@/components/ui/SectionHeader";
import { joshuaHighlights } from "@/lib/data/joshua";

export default function JoshuaHighlightsSection() {
  return (
    <section className="achievements-section">
      <div className="container">
        <SectionHeader
          label="Highlights"
          title="Core Strengths"
          description="Key areas that define my work in technology, journalism, and leadership"
        />
        <div className="achievements-grid">
          {joshuaHighlights.map((item) => (
            <div key={item.title} className="achievement-card">
              <div className="achievement-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
