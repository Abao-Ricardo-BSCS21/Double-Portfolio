"use client";

export default function ScrollIndicator() {
  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div
      className="scroll-indicator"
      onClick={scrollDown}
      onKeyDown={(e) => e.key === "Enter" && scrollDown()}
      role="button"
      tabIndex={0}
    >
      <span>Scroll Down</span>
      <div className="scroll-arrow" />
    </div>
  );
}
