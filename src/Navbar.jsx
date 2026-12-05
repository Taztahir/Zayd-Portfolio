import React, { useState, useEffect } from "react";
import { ArrowUpRight, Copy, Download, Terminal } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useToast } from "./ToastContext";

const EMAIL_ADDRESS = "taztaz162004@gmail.com";

const MotionA = motion.a;
const MotionDiv = motion.div;
const MotionLi = motion.li;
const MotionSpan = motion.span;

const NAV_ITEMS = [
  { id: "hero", label: "Home", tag: "Start" },
  { id: "about", label: "About", tag: "Story" },
  { id: "skills", label: "Skills", tag: "Stack" },
  { id: "project", label: "Project", tag: "Works" },
  { id: "service", label: "Service", tag: "Offer" },
  { id: "resume", label: "Resume", tag: "Experience" },
  { id: "contact", label: "Contact", tag: "Connect" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { copyToClipboard } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = document.querySelectorAll("section");
      let current = "hero";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id") || "hero";
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /** Scroll to a section ID using Lenis when available, else native */
  const scrollTo = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -80, duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 motion-reduce:transition-none border-b-[3px] border-brutal-black ${
          isOpen
            ? "bg-brutal-white py-4"
            : scrolled
              ? "bg-primary py-2 shadow-brutal"
              : "bg-brutal-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <MotionA
            href="#hero"
            onClick={(e) => scrollTo(e, "hero")}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: -3 }}
            className="text-2xl sm:text-3xl font-black uppercase tracking-tighter bg-brutal-black text-brutal-white px-4 py-1 border-[3px] border-brutal-black shadow-[4px_4px_0px_0px_var(--color-secondary)]"
          >
            ZAYD.DEV
          </MotionA>

          {/* Right Controls: Copy Email + Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-4">

            <button
              type="button"
              onClick={() => copyToClipboard(EMAIL_ADDRESS, "Email copied!")}
              aria-label={`Copy email address ${EMAIL_ADDRESS}`}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 border-[3px] border-brutal-black bg-brutal-white hover:bg-accent font-mono text-xs font-bold uppercase tracking-wider text-brutal-black transition-colors motion-reduce:transition-none cursor-pointer"
            >
              <span
                className="w-2 h-2 bg-accent border border-brutal-black block"
                aria-hidden="true"
              />
              <span>Available</span>
              <Copy size={12} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="primary-navigation-drawer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`group flex items-center gap-4 px-4 md:px-6 py-2 border-[3px] border-brutal-black font-black uppercase text-sm tracking-wider transition-all motion-reduce:transition-none cursor-pointer ${
                isOpen
                  ? "bg-secondary text-brutal-white shadow-none translate-x-[2px] translate-y-[2px]"
                  : "bg-brutal-black text-brutal-white shadow-brutal hover:bg-accent hover:text-brutal-black hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px]"
              }`}
            >
              <span>{isOpen ? "Close" : "Menu"}</span>
              <span
                className="relative w-6 h-4 flex flex-col justify-between items-end"
                aria-hidden="true"
              >
                <MotionSpan
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : isOpen
                        ? { rotate: 45, y: 6.5, width: "24px" }
                        : { rotate: 0, y: 0, width: "24px" }
                  }
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="block h-[3px] w-6 bg-current origin-center"
                />
                <MotionSpan
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : isOpen
                        ? { opacity: 0, scaleX: 0 }
                        : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.2 }}
                  className="block h-[3px] w-4 bg-current group-hover:w-6 transition-all motion-reduce:transition-none"
                />
                <MotionSpan
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : isOpen
                        ? { rotate: -45, y: -6.5, width: "24px" }
                        : { rotate: 0, y: 0, width: "24px" }
                  }
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="block h-[3px] w-6 bg-current origin-center"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            id="primary-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReducedMotion ? false : { y: "-100%" }}
            animate={prefersReducedMotion ? undefined : { y: 0 }}
            exit={prefersReducedMotion ? undefined : { y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-brutal-white pt-24 pb-8 px-6 md:px-8 overflow-y-auto border-b-[4px] border-brutal-black"
          >
            <nav
              aria-label="Primary navigation"
              className="max-w-7xl mx-auto h-full flex flex-col justify-center py-4"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Compact Staggered Menu Links */}
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                  {NAV_ITEMS.map((item, index) => {
                    const isActive = activeSection === item.id;
                    const numberLabel = String(index + 1).padStart(2, "0");

                    return (
                      <MotionLi
                        key={item.id}
                        initial={prefersReducedMotion ? false : { x: -24, opacity: 0 }}
                        animate={prefersReducedMotion ? undefined : { x: 0, opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { x: -16, opacity: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: prefersReducedMotion ? 0 : 0.08 + index * 0.04,
                        }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => scrollTo(e, item.id)}
                          className={`group flex items-center justify-between px-4 py-2 sm:py-4 border-[3px] border-brutal-black transition-all motion-reduce:transition-none ${
                            isActive
                              ? "bg-primary text-brutal-black shadow-brutal"
                              : "bg-brutal-white text-brutal-black hover:bg-cyan-vivid hover:shadow-brutal hover:-translate-x-1 hover:-translate-y-1"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-xs sm:text-sm font-black text-brutal-black/60">
                              {numberLabel}
                            </span>
                            <span className="text-base sm:text-xl font-black uppercase tracking-tight">
                              {item.label}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {isActive && (
                              <span className="px-2 py-0.5 border-[2px] border-brutal-black bg-brutal-white text-[10px] font-black uppercase">
                                Active
                              </span>
                            )}
                            <ArrowUpRight
                              size={18}
                              aria-hidden="true"
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                            />
                          </div>
                        </a>
                      </MotionLi>
                    );
                  })}
                </ul>

                {/* Right Editorial Card */}
                <MotionDiv
                  initial={prefersReducedMotion ? false : { y: 20, opacity: 0 }}
                  animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { y: 12, opacity: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: prefersReducedMotion ? 0 : 0.2,
                  }}
                  className="lg:col-span-5 flex flex-col gap-4"
                >
                  <div className="bg-secondary text-brutal-white p-6 md:p-8 border-[3px] border-brutal-black shadow-brutal-lg">
                    <div className="hidden sm:inline-flex items-center gap-2 bg-brutal-black text-brutal-white px-4 py-1 text-xs font-black uppercase mb-4">
                      <Terminal size={14} aria-hidden="true" />
                      <span>Fullstack Developer</span>
                    </div>
                    <h2 className="text-xl sm:text-3xl font-black uppercase tracking-tight mb-2 sm:mb-4 text-brutal-white">
                      Let&apos;s Build Something Bold.
                    </h2>
                    <p className="hidden sm:block font-medium text-sm md:text-base leading-relaxed mb-6 text-brutal-white/90">
                      Exploring SaaS platforms, web applications, and high-impact digital products.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <a
                        href="/Zayd_Tahir_CV.pdf"
                        download
                        className="flex items-center justify-center gap-2 bg-accent text-brutal-black px-4 py-3 border-[3px] border-brutal-black shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all motion-reduce:transition-none motion-reduce:transform-none font-black uppercase text-xs sm:text-sm"
                      >
                        <span>Resume</span>
                        <Download size={16} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(EMAIL_ADDRESS, "Email copied!")}
                        className="flex items-center justify-center gap-2 bg-brutal-white text-brutal-black px-4 py-3 border-[3px] border-brutal-black shadow-brutal hover:bg-primary hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all motion-reduce:transition-none motion-reduce:transform-none font-black uppercase text-xs sm:text-sm cursor-pointer"
                      >
                        <span>Copy Email</span>
                        <Copy size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="hidden lg:flex bg-primary p-4 border-[3px] border-brutal-black shadow-brutal items-center justify-between">
                    <span className="font-black uppercase text-xs text-brutal-black">
                      Press ESC to close
                    </span>
                    <span className="font-mono font-bold text-xs uppercase px-2 py-1 bg-brutal-white border-[2px] border-brutal-black text-brutal-black">
                      ESC
                    </span>
                  </div>
                </MotionDiv>
              </div>
            </nav>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
