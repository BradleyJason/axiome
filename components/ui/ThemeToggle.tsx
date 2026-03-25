"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme") as "dark" | "light" | null;
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const isDark = theme === "dark";

  return (
    <div className="group relative">
      <div
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 font-sans text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ backgroundColor: "#1a1a1a", border: "1px solid rgba(255,255,255,0.10)" }}
      >
        {isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      </div>
      <button
        suppressHydrationWarning
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
        className="flex h-[38px] w-[38px] items-center justify-center rounded-full border transition-all duration-300"
        style={isDark ? {
          backgroundColor: "rgba(255,255,255,0.08)",
          borderColor: "rgba(255,255,255,0.20)",
        } : {
          backgroundColor: "#F4F4F5",
          borderColor: "#D4D4D8",
        }}
      >
        {mounted && (isDark ? (
          <Sun size={18} style={{ color: "rgba(255,255,255,0.80)" }} />
        ) : (
          <Moon size={18} style={{ color: "#3F3F46" }} />
        ))}
      </button>
    </div>
  );
}
