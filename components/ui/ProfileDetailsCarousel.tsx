"use client";

import { useState, type ReactNode } from "react";

export type ProfileSlide = {
  title: string;
  content: ReactNode;
};

type ProfileDetailsCarouselProps = {
  slides: ProfileSlide[];
};

export default function ProfileDetailsCarousel({ slides }: ProfileDetailsCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const goTo = (next: number) => {
    setIndex((next + total) % total);
  };

  return (
    <div className="profile-carousel">
      <div className="profile-carousel-viewport">
        <div className="profile-detail-card profile-carousel-slide">
          <h3>{slides[index].title}</h3>
          <div className="profile-carousel-content">{slides[index].content}</div>
        </div>
      </div>

      <div className="profile-carousel-controls">
        <button
          type="button"
          className="profile-carousel-btn"
          onClick={() => goTo(index - 1)}
          aria-label="Previous detail"
        >
          ‹
        </button>
        <div className="profile-carousel-dots" role="tablist" aria-label="Profile details">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${slide.title}`}
              className={`profile-carousel-dot${i === index ? " active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="profile-carousel-btn"
          onClick={() => goTo(index + 1)}
          aria-label="Next detail"
        >
          ›
        </button>
      </div>
    </div>
  );
}
