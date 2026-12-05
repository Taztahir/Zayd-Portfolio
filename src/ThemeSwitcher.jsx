import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Palette, Check } from "lucide-react";
import { useToast } from "./ToastContext";

const MotionDiv = motion.div;

const THEMES = [
  { id: "default", label: "Brutal Yellow", swatch: "#FACC15", accent: "#FF006E" },
  { id: "cyber-mint", label: "Cyber Mint", swatch: "#00F5D4", accent: "#7B2CBF" },
  { id: "solar-coral", label: "Solar Coral", swatch: "#FF5400", accent: "#3A0CA3" },
];

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("zayd-theme") || "default";
    }
    return "default";
  });
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();

  useEffect(() => {
    if (theme === "default") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
    localStorage.setItem("zayd-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (nextTheme) => {
    setTheme(nextTheme.id);
    setOpen(false);
    showToast(`Theme: ${nextTheme.label}`, "Color palette updated");
  };

  const activeTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

  return (
    <div ref={containerRef} className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {open && (
          <MotionDiv
            role="menu"
            aria-label="Select color theme"
            initial={prefersReducedMotion ? false : { y: 12, opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { y: 8, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-56 bg-brutal-white border-[3px] border-brutal-black shadow-brutal-lg p-2 flex flex-col gap-2"
          >
            <div className="px-2 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-brutal-black/60 border-b-[2px] border-brutal-black/15">
              Color Palette
            </div>
            {THEMES.map((item) => {
              const isSelected = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(item)}
                  className={`w-full flex items-center justify-between px-3 py-2 border-[2px] border-brutal-black font-black uppercase text-xs transition-colors motion-reduce:transition-none cursor-pointer ${
                    isSelected
                      ? "bg-primary text-brutal-black"
                      : "bg-brutal-white text-brutal-black hover:bg-cyan-vivid/25"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 border-[2px] border-brutal-black inline-block shrink-0"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {isSelected && <Check size={14} aria-hidden="true" />}
                </button>
              );
            })}
          </MotionDiv>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open theme switcher"
        className="flex items-center gap-2 px-4 py-3 bg-brutal-white border-[3px] border-brutal-black shadow-brutal hover:bg-primary hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all motion-reduce:transition-none motion-reduce:transform-none font-black uppercase text-xs text-brutal-black cursor-pointer"
      >
        <span
          className="w-3 h-3 border-[2px] border-brutal-black inline-block"
          style={{ backgroundColor: activeTheme.swatch }}
          aria-hidden="true"
        />
        <Palette size={16} aria-hidden="true" />
        <span className="hidden sm:inline">Theme</span>
      </button>
    </div>
  );
}
