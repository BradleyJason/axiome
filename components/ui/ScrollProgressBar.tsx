"use client";

import { useEffect, useState } from "react";

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const current = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      setProgress(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: "2px",
        width: `${progress}%`,
        background: "linear-gradient(to right, #4F7FFF, #7B61FF)",
        transition: "none",
        zIndex: 49,
      }}
    />
  );
}
