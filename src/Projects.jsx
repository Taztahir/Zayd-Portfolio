import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, Monitor, X, ArrowUpRight, CheckCircle2 } from "lucide-react";
import CeddrInfraImage from "./assets/CeddrInfra.webp";
import ClipfyImage1 from "./assets/Clipfy1.webp";
import SparkcodeImage from "./assets/Sparkcode.webp";
import FootflexImage from "./assets/FootFlex.webp";
import TechondemandImage from "./assets/TechOnDemand.webp";
import FormleeImage from "./assets/Formlee.webp";
import OnduwaImage from "./assets/onduwa.webp";
import LucemMaritimeImage from "./assets/LucemMaritime.webp";
import ZedProjectImage from "./assets/ZedProject.webp";
import AstonAutoStoreImage from "./assets/AstonAutoStore.webp";
import GravityLabNgImage from "./assets/GravityLabNg.webp";
import IGSLImage from "./assets/IGSL.webp";
import RYDAImage from "./assets/RYDA.webp";
import GroveImage from "./assets/Grove.webp";
import TwaleImage from "./assets/Twale.webp";

const MotionArticle = motion.article;
const MotionH2 = motion.h2;
const MotionDiv = motion.div;

const HEADER_COLOR_MAP = {
  "bg-primary": "bg-brutal-black",
  "bg-secondary": "bg-secondary",
  "bg-accent": "bg-brutal-black",
  "bg-cyan-vivid": "bg-brutal-black",
};

const TAG_ACCENT_MAP = {
  "bg-primary": "bg-primary",
  "bg-secondary": "bg-secondary text-brutal-white",
  "bg-accent": "bg-accent",
  "bg-cyan-vivid": "bg-cyan-vivid",
};

const WindowHeader = ({ title, index, color = "bg-primary" }) => {
  const headerBg = HEADER_COLOR_MAP[color] || "bg-brutal-black";
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`${headerBg} px-4 py-2 border-b-[3px] border-brutal-black flex justify-between items-center`}
    >
      <span className="text-brutal-white font-black uppercase text-xs tracking-wider flex items-center gap-2">
        <Monitor size={14} aria-hidden="true" />
        <span>
          {numberLabel} // {title}
        </span>
      </span>
      <div className="flex gap-2" aria-hidden="true">
        <span className="w-3 h-3 bg-brutal-white border-[2px] border-brutal-black block" />
        <span className="w-3 h-3 bg-brutal-white border-[2px] border-brutal-black block" />
        <span className="w-3 h-3 bg-brutal-white border-[2px] border-brutal-black block" />
      </div>
    </div>
  );
};

const ProjectCard = ({
  project,
  index,
  prefersReducedMotion,
  onSelect,
}) => {
  const { image, category, title, description, tags, links, color = "bg-primary" } = project;
  const buttonBg = TAG_ACCENT_MAP[color] || "bg-accent";

  return (
    <MotionArticle
      initial={prefersReducedMotion ? false : { y: 32, opacity: 0 }}
      whileInView={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.08 }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -4, x: -4, boxShadow: "10px 10px 0px 0px var(--color-brutal-black)" }
      }
      className="border-[3px] border-brutal-black shadow-brutal flex flex-col h-full bg-brutal-white group motion-reduce:transition-none"
    >
      <WindowHeader title={category} index={index} color={color} />

      <div className="p-6 flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open ${title} case study`}
          className="border-[3px] border-brutal-black mb-6 overflow-hidden aspect-[16/10] bg-brutal-white block w-full cursor-pointer text-left"
        >
          <img
            src={image}
            alt={`${title} website preview`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </button>

        <h3 className="text-2xl font-black uppercase mb-2 tracking-tight text-brutal-black">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left hover:text-secondary transition-colors motion-reduce:transition-none cursor-pointer uppercase"
          >
            {title}
          </button>
        </h3>
        <p className="font-medium text-base mb-6 leading-relaxed flex-1 text-brutal-black/85">
          {description}
        </p>

        <ul className="flex flex-wrap gap-2 mb-6" aria-label={`${title} technologies`}>
          {tags.map((tag, i) => (
            <li
              key={i}
              className="bg-brutal-black text-brutal-white px-2 py-1 text-xs font-black uppercase tracking-wide"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 border-[3px] border-brutal-black bg-brutal-white hover:bg-primary font-black uppercase text-xs sm:text-sm shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all motion-reduce:transition-none motion-reduce:transform-none cursor-pointer"
          >
            <span>Case Study</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>

          <a
            href={links}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} live project`}
            className={`inline-flex items-center justify-center gap-2 py-3 px-4 border-[3px] border-brutal-black font-black uppercase text-xs sm:text-sm shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all motion-reduce:transition-none motion-reduce:transform-none ${buttonBg}`}
          >
            <span>Live Site</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </MotionArticle>
  );
};

const CaseStudyModal = ({ project, onClose, prefersReducedMotion }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    if (window.__lenis) {
      window.__lenis.stop();
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [onClose]);

  return (
    <MotionDiv
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-lenis-prevent
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-brutal-black/70 backdrop-blur-xs p-4 sm:p-6 md:p-8 flex items-center justify-center"
    >
      <MotionDiv
        initial={prefersReducedMotion ? false : { y: 32, scale: 0.96, opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { y: 0, scale: 1, opacity: 1 }}
        exit={prefersReducedMotion ? undefined : { y: 16, scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-brutal-white border-[4px] border-brutal-black shadow-brutal-lg max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="bg-brutal-black text-brutal-white px-6 py-4 border-b-[3px] border-brutal-black flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <Monitor size={18} aria-hidden="true" className="shrink-0" />
            <span className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider truncate">
              Case Study // {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="p-2 bg-secondary text-brutal-white border-[2px] border-brutal-white hover:bg-primary hover:text-brutal-black transition-colors motion-reduce:transition-none cursor-pointer shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 p-6 md:p-8 overflow-y-auto overscroll-contain space-y-8"
        >
          <div className="border-[3px] border-brutal-black shadow-brutal overflow-hidden aspect-[16/10] bg-brutal-white">
            <img
              src={project.image}
              alt={`${project.title} full preview`}
              className="w-full h-full object-contain object-center"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-primary text-brutal-black px-3 py-1 border-[2px] border-brutal-black text-xs font-black uppercase">
                  {project.role}
                </span>
                <span className="bg-cyan-vivid text-brutal-black px-3 py-1 border-[2px] border-brutal-black text-xs font-black uppercase">
                  {project.year}
                </span>
              </div>
              <h3
                id="case-study-title"
                className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-brutal-black"
              >
                {project.title}
              </h3>
            </div>

            <a
              href={project.links}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn bg-accent text-brutal-black inline-flex items-center justify-center gap-2 text-sm shrink-0 motion-reduce:transition-none motion-reduce:transform-none"
            >
              <span>Visit Live Site</span>
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          </div>

          <p className="text-base sm:text-lg font-medium leading-relaxed text-brutal-black/90">
            {project.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border-[3px] border-brutal-black bg-primary/20">
              <h4 className="font-black uppercase text-sm mb-2 text-brutal-black">
                The Challenge
              </h4>
              <p className="font-medium text-sm sm:text-base leading-relaxed text-brutal-black/85">
                {project.challenge}
              </p>
            </div>
            <div className="p-6 border-[3px] border-brutal-black bg-cyan-vivid/20">
              <h4 className="font-black uppercase text-sm mb-2 text-brutal-black">
                The Solution
              </h4>
              <p className="font-medium text-sm sm:text-base leading-relaxed text-brutal-black/85">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <h4 className="font-black uppercase text-sm mb-4 text-brutal-black">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm sm:text-base font-medium text-brutal-black">
                    <CheckCircle2
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-secondary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase text-sm mb-4 text-brutal-black">
                Tech Stack
              </h4>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <li
                    key={i}
                    className="bg-brutal-black text-brutal-white px-4 py-2 text-xs font-black uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </MotionDiv>
    </MotionDiv>
  );
};

const FILTER_GROUPS = [
  { id: "all", label: "All Projects" },
  { id: "platforms", label: "Platforms & Web" },
  { id: "saas", label: "SaaS & Apps" },
  { id: "commerce", label: "E-Commerce & Auto" },
];

const FEATURED_PROJECT = {
  image: GroveImage,
  category: "Social Gifting",
  title: "Grove",
  role: "Fullstack Developer",
  year: "2026",
  description:
    "Social gifting platform where friends and family send monetary gifts and personal wishes that hang as ornaments on an interactive tree.",
  challenge:
    "Making online gifting feel personal, celebratory, and shareable rather than a plain bank transfer.",
  solution:
    "Built an interactive tree-planting and ornament gifting experience with custom tree links, leaderboards, and seamless payment flows.",
  highlights: [
    "Custom shareable tree links (grove.gifts/yourname)",
    "Interactive ornament wishes and live tree previews",
    "Leaderboard, pricing tiers, and secure payment flows",
  ],
  tags: ["Next.js", "Tailwind", "Fullstack"],
  links: "https://www.grove.ng/",
  color: "bg-accent",
};

export default function RecentProjects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const projects = [
    {
      image: ZedProjectImage,
      category: "Youth Platform",
      filterGroup: "platforms",
      title: "Zed Project",
      role: "Fullstack Lead",
      year: "2026",
      description:
        "An all-in-one digital platform for Nigerian youth featuring civil guides, skill acquisition, safe trading, and daily rewards.",
      challenge:
        "Nigerian youth often navigate fragmented portals for civic processes, skill learning, and peer-to-peer commerce on low-bandwidth mobile connections.",
      solution:
        "Built a unified, fast-loading web platform combining step-by-step civic guides, structured skill tracks, safe trading workflows, and daily $ZED reward tracking.",
      highlights: [
        "Unified civic guides, skill hub, and marketplace in one dashboard",
        "Optimized for low-data mobile performance and offline-friendly flows",
        "Clean onboarding with active session and tier tracking",
      ],
      tags: ["Next.js", "Tailwind", "Fullstack"],
      links: "https://www.zedproject.ng/",
      color: "bg-cyan-vivid",
    },
    {
      image: TwaleImage,
      category: "Logistics & Escrow",
      filterGroup: "saas",
      title: "Twale",
      role: "Frontend Developer",
      year: "2026",
      description:
        "Escrow-backed package delivery and logistics platform where payments stay protected until your package arrives safely.",
      challenge:
        "Building trust between senders, riders, and recipients in last-mile delivery where payment-on-delivery risks often cause friction.",
      solution:
        "Created a bold, trust-first landing experience showcasing pay-on-arrival escrow protection, interactive delivery demo, and mobile app onboarding.",
      highlights: [
        "Escrow-protected 'Paid on arrival' delivery workflow",
        "Interactive product demo and safety-first messaging",
        "Mobile app download flows for Google Play and App Store",
      ],
      tags: ["React", "Tailwind", "Logistics"],
      links: "https://twale-landing.vercel.app/",
      color: "bg-primary",
    },
    {
      image: GravityLabNgImage,
      category: "Tech Agency",
      filterGroup: "platforms",
      title: "GravityLabNg",
      role: "Fullstack Developer",
      year: "2026",
      description:
        "Digital agency and technology company building custom products, enterprise digital solutions, and tech academy programs.",
      challenge:
        "Showcasing three distinct pillars—product engineering, digital transformation, and tech education—in one cohesive agency presence.",
      solution:
        "Crafted a crisp, modern agency site with clear navigation across Products, Education Technology, and Academy offerings.",
      highlights: [
        "Unified presentation for products, agency solutions, and academy",
        "Clear conversion paths (Build, Digitise, Learn with us)",
        "Fast, responsive layout with modern typography",
      ],
      tags: ["React", "Tailwind", "Agency"],
      links: "https://gravitylab.com.ng/",
      color: "bg-accent",
    },
    {
      image: LucemMaritimeImage,
      category: "Maritime & Energy",
      filterGroup: "platforms",
      title: "Lucem Maritime",
      role: "Frontend Architect",
      year: "2026",
      description:
        "Corporate maritime and energy services platform showcasing marine logistics, chemical solutions, asset reliability, and offshore engineering.",
      challenge:
        "Presenting technical oil, gas, and maritime engineering capabilities with executive clarity and immediate trust for enterprise clients.",
      solution:
        "Designed a clean, high-authority corporate web experience with structured service breakdowns, HSE & quality highlights, and direct inquiry paths.",
      highlights: [
        "Clear service taxonomy across marine, chemical, and reliability divisions",
        "Responsive layout tailored for enterprise procurement teams",
        "Fast static asset delivery and accessible typography",
      ],
      tags: ["React", "Tailwind", "Corporate"],
      links: "https://lucemglobal.com/",
      color: "bg-cyan-vivid",
    },
    {
      image: AstonAutoStoreImage,
      category: "Automotive",
      filterGroup: "commerce",
      title: "ASTON AUTO STORE",
      role: "Fullstack Developer",
      year: "2026",
      description:
        "A curated automotive dealership platform showcasing performance, luxury, and everyday vehicles with transparent pricing and nationwide delivery.",
      challenge:
        "Online car buyers struggle with cluttered listings, hidden fees, and slow filtering when comparing performance and luxury inventory.",
      solution:
        "Engineered a minimalist, high-contrast vehicle showcase with transparent pricing, test-drive booking, and clean inventory browsing.",
      highlights: [
        "Streamlined inventory discovery with transparent pricing",
        "Direct test-drive scheduling and consultation flow",
        "Crisp editorial presentation focused on vehicle details",
      ],
      tags: ["React", "Tailwind", "E-Commerce"],
      links: "https://astonautostore.com/",
      color: "bg-accent",
    },
    {
      image: CeddrInfraImage,
      category: "FinTech & Property",
      filterGroup: "platforms",
      title: "CEDDR Infrastructure",
      role: "Fullstack Developer",
      year: "2025",
      description:
        "AI-powered bridging finance and property-backed lending platform helping homeowners and businesses unlock liquidity.",
      challenge:
        "Bridging finance and property-backed lending can feel intimidating and opaque to everyday property owners and small businesses.",
      solution:
        "Built a modern dual-track experience separating Business and Finance solutions with clear eligibility flows and AI-assisted guidance.",
      highlights: [
        "Dedicated Business & Finance sections for tailored user journeys",
        "High-contrast, trust-building visual hierarchy",
        "Responsive multi-section architecture in React and TypeScript",
      ],
      tags: ["React", "TypeScript", "TailwindCSS"],
      links: "https://ceddrinfra.com/",
      color: "bg-primary",
    },
    {
      image: IGSLImage,
      category: "Systems & GovTech",
      filterGroup: "platforms",
      title: "IGSL",
      role: "Fullstack Developer",
      year: "2026",
      description:
        "Inspired Global Systems Limited — technology-enabled infrastructure, geospatial systems, data platforms, and complex programme delivery.",
      challenge:
        "Communicating large-scale government, institutional, and enterprise systems engineering in an accessible, modern digital experience.",
      solution:
        "Built a high-impact corporate platform organizing IGSL's solutions, geospatial infrastructure, ventures, and delivery track record.",
      highlights: [
        "Structured showcase for Solutions, Platforms, Ventures, and Insights",
        "High-contrast editorial hierarchy tailored for institutional partners",
        "Responsive, performance-optimized React and Tailwind architecture",
      ],
      tags: ["React", "Tailwind", "Enterprise"],
      links: "https://igsl-limited.vercel.app/",
      color: "bg-secondary",
    },
    {
      image: RYDAImage,
      category: "Campus Mobility",
      filterGroup: "saas",
      title: "RYDA",
      role: "Frontend Developer",
      year: "2026",
      description:
        "Campus transit and bicycle mobility platform built for university grounds in Lagos, making daily student commutes faster and accessible.",
      challenge:
        "Students on large university campuses face long walks and stressful transit; RYDA needed an energetic web launch to drive app and fleet adoption.",
      solution:
        "Designed a bold, motion-driven landing experience highlighting the bike fleet, how-it-works flow, and direct app onboarding.",
      highlights: [
        "Visual-first storytelling showcasing campus transit and bike fleet",
        "Clear step-by-step onboarding and app download CTAs",
        "Mobile-first responsive layout built with React and Tailwind",
      ],
      tags: ["React", "Tailwind", "Mobility"],
      links: "https://ryda-app.vercel.app/",
      color: "bg-accent",
    },
    {
      image: FormleeImage,
      category: "SaaS Platform",
      filterGroup: "saas",
      title: "Formlee",
      role: "Creator & Fullstack",
      year: "2025",
      description:
        "Embed secure, spam-proof forms into any website with one line of code. Collect submissions and manage everything from one place.",
      challenge:
        "Developers repeatedly waste time building backend endpoints, validation, and spam protection for simple contact and lead forms.",
      solution:
        "Created a drop-in form backend and dashboard with one-line embed snippets, spam filtering, and instant submission management.",
      highlights: [
        "One-line embed integration for static and dynamic sites",
        "Centralized submission inbox and management dashboard",
        "Built with Next.js, TypeScript, Tailwind, and Shadcn UI",
      ],
      tags: ["Next.js", "Tailwind", "Shadcn", "TypeScript"],
      links: "https://formlee.vercel.app/",
      color: "bg-secondary",
    },
    {
      image: OnduwaImage,
      category: "E-Commerce",
      filterGroup: "commerce",
      title: "Onduwa",
      role: "Fullstack Developer",
      year: "2025",
      description:
        "A modern supermarket and grocery e-commerce platform offering seamless product discovery, fast order processing, and express delivery.",
      challenge:
        "Managing large grocery catalogs with real-time cart state and quick checkout on mobile devices.",
      solution:
        "Paired a snappy React + Zustand storefront with a Django REST backend for fast search, category browsing, and order tracking.",
      highlights: [
        "Instant cart state updates powered by Zustand",
        "Category-first grocery discovery and express checkout",
        "Scalable Django API integration",
      ],
      tags: ["React", "Tailwind", "Django", "Zustand"],
      links: "https://onduwa-frontend.vercel.app/",
      color: "bg-primary",
    },
    {
      image: TechondemandImage,
      category: "IT Solutions",
      filterGroup: "platforms",
      title: "Tech on demand",
      role: "Web Developer",
      year: "2024",
      description:
        "A forward-thinking IT and software solutions provider, empowering businesses with scalable and secure digital systems.",
      challenge:
        "Communicating diverse IT consulting, infrastructure, and custom software capabilities in a cohesive digital presence.",
      solution:
        "Delivered a structured corporate platform highlighting core IT services, client solutions, and fast consultation intake.",
      highlights: [
        "Clear service breakdown for enterprise IT buyers",
        "Responsive layout across desktop and mobile",
        "SEO-friendly semantic page structure",
      ],
      tags: ["IT Services", "Software Solutions", "Web Dev"],
      links: "https://techondemandltd.com/",
      color: "bg-cyan-vivid",
    },
    {
      image: FootflexImage,
      category: "E-Commerce",
      filterGroup: "commerce",
      title: "Footflexng",
      role: "Frontend Developer",
      year: "2024",
      description:
        "Premium footwear e-commerce platform focusing on quality, curated collections, and accessibility in the Nigerian market.",
      challenge:
        "Showcasing footwear collections visually while keeping product browsing fast and checkout frictionless.",
      solution:
        "Built a visually rich React storefront with clean product cards, size selection, and mobile-first navigation.",
      highlights: [
        "Visual-first product merchandising",
        "Mobile-optimized shopping experience",
        "Fast page transitions and clean layout",
      ],
      tags: ["React", "E-Commerce", "Fashion"],
      links: "https://footflexng.com/",
      color: "bg-accent",
    },
    {
      image: ClipfyImage1,
      category: "SaaS App",
      filterGroup: "saas",
      title: "Clipfy",
      role: "Fullstack Developer",
      year: "2024",
      description:
        "Precision-driven AI video orchestration platform with full-stack execution and real-time processing feedback.",
      challenge:
        "Keeping users informed during asynchronous video processing pipelines without confusing UI states.",
      solution:
        "Implemented real-time status feedback with Firebase and Node.js wrapped in a clean React + Tailwind workspace.",
      highlights: [
        "Real-time job status and progress feedback",
        "Full-stack Firebase + Node.js orchestration",
        "Intuitive creator workflow",
      ],
      tags: ["React", "Firebase", "Node.js", "Tailwind"],
      links: "https://clipfy-omega.vercel.app/",
      color: "bg-secondary",
    },
    {
      image: SparkcodeImage,
      category: "Web Platform",
      filterGroup: "platforms",
      title: "Sparkcode",
      role: "Fullstack Developer",
      year: "2024",
      description:
        "A high-performance educational platform for modern developers built with clean architecture and seamless UX.",
      challenge:
        "Structuring coding curriculum, student onboarding, and course resources into an engaging learning portal.",
      solution:
        "Built an accessible React + Firebase academy platform with clear course pathways and responsive lesson views.",
      highlights: [
        "Clean curriculum structure for aspiring developers",
        "Firebase-backed authentication and data sync",
        "Fast, distraction-free learning interface",
      ],
      tags: ["React", "Firebase", "Tailwind"],
      links: "https://sparkcodeacademy.vercel.app/",
      color: "bg-primary",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="project"
      aria-labelledby="projects-heading"
      className="bg-brutal-white py-24 px-6 md:px-8 border-b-[3px] border-brutal-black"
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <MotionH2
              id="projects-heading"
              className="text-4xl sm:text-6xl md:text-8xl font-black uppercase leading-none text-brutal-black"
              initial={prefersReducedMotion ? false : { x: -64, opacity: 0 }}
              whileInView={prefersReducedMotion ? undefined : { x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              SELECTED <br /> <span className="text-secondary">WORKS</span>
            </MotionH2>
          </div>
          <MotionDiv
            className="bg-primary p-6 border-[3px] border-brutal-black shadow-brutal -rotate-3 hidden lg:block"
            animate={prefersReducedMotion ? undefined : { rotate: [-3, 3, -3] }}
            transition={
              prefersReducedMotion ? undefined : { duration: 5, repeat: Infinity }
            }
          >
            <div className="font-black text-xl uppercase text-brutal-black">
              Fullstack Proof
            </div>
          </MotionDiv>
        </header>

        {/* Featured Project */}
        <MotionArticle
          aria-label="Featured project: Grove"
          className="border-[4px] border-brutal-black shadow-brutal-lg mb-16 bg-brutal-white overflow-hidden flex flex-col lg:flex-row"
          initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
          whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="lg:w-1/2 border-b-[4px] lg:border-b-0 lg:border-r-[4px] border-brutal-black bg-cyan-vivid p-8 md:p-12 flex flex-col justify-center">
            <div className="inline-block bg-brutal-black text-brutal-white px-4 py-2 font-black uppercase mb-6 w-fit text-xs tracking-wider">
              Featured // {FEATURED_PROJECT.category}
            </div>
            <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-6 text-brutal-black">
              GROVE
            </h3>
            <p className="text-lg md:text-xl font-medium mb-8 leading-relaxed text-brutal-black">
              {FEATURED_PROJECT.description}
            </p>

            <ul className="flex flex-wrap gap-2 mb-8" aria-label="Grove technologies">
              {FEATURED_PROJECT.tags.map((tag) => (
                <li
                  key={tag}
                  className="bg-brutal-white border-[2px] border-brutal-black px-4 py-1 font-black uppercase text-xs md:text-sm text-brutal-black"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={FEATURED_PROJECT.links}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn bg-brutal-black text-brutal-white inline-flex items-center gap-2 text-sm md:text-base motion-reduce:transition-none motion-reduce:transform-none"
              >
                <span>Live Demo</span>
                <ExternalLink size={20} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(FEATURED_PROJECT)}
                className="bg-brutal-white border-[3px] border-brutal-black px-6 py-3 shadow-brutal hover:bg-primary hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all motion-reduce:transition-none motion-reduce:transform-none inline-flex items-center gap-2 font-black uppercase text-sm md:text-base text-brutal-black cursor-pointer"
              >
                <span>Case Study</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </button>
              <a
                href="https://github.com/Taztahir"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub profile"
                className="bg-brutal-white border-[3px] border-brutal-black p-4 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all motion-reduce:transition-none motion-reduce:transform-none inline-flex items-center justify-center text-brutal-black"
              >
                <Github size={24} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 bg-brutal-white p-6 md:p-8 relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => setSelectedProject(FEATURED_PROJECT)}
              aria-label="Open Grove case study"
              className="w-full aspect-[16/10] border-[3px] border-brutal-black shadow-brutal overflow-hidden bg-brutal-white cursor-pointer block"
            >
              <img
                src={FEATURED_PROJECT.image}
                alt="Grove website preview"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain object-center"
              />
            </button>
            <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 bg-accent px-4 py-2 border-[3px] border-brutal-black shadow-brutal font-black uppercase -rotate-6 z-20 text-xs md:text-sm text-brutal-black pointer-events-none">
              100% Impact
            </div>
          </div>
        </MotionArticle>

        {/* Category Filter Bar */}
        <nav
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-between gap-4 mb-12"
        >
          <div className="flex flex-wrap gap-4" role="tablist" aria-label="Project categories">
            {FILTER_GROUPS.map((group) => {
              const isActive = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(group.id)}
                  className={`px-4 py-2 border-[3px] border-brutal-black font-black uppercase text-xs md:text-sm transition-all motion-reduce:transition-none cursor-pointer ${
                    isActive
                      ? "bg-primary text-brutal-black shadow-brutal"
                      : "bg-brutal-white text-brutal-black hover:bg-cyan-vivid/20"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono font-bold text-sm uppercase text-brutal-black/70">
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </nav>

        {/* Spacious 3-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            prefersReducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
