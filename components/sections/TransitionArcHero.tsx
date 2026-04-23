"use client";

export default function TransitionArcHero() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        height: "clamp(48px, 6vw, 72px)",
        background: "linear-gradient(180deg, #FAF6EE 0%, #FAFAF8 100%)",
      }}
    />
  );
}
