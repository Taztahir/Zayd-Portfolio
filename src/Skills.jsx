import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiThreedotjs,
  SiNodedotjs,
  SiPython,
  SiDjango,
  SiMongodb,
  SiSupabase,
  SiFirebase,
  SiWordpress,
  SiGithub,
  SiVercel
} from "react-icons/si";

const skills = [
  { name: "React", category: "Frontend", icon: SiReact, color: "text-[#61DAFB]", bg: "bg-primary" },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs, color: "text-black", bg: "bg-accent" },
  { name: "TypeScript", category: "Frontend", icon: SiTypescript, color: "text-[#3178C6]", bg: "bg-cyan-vivid" },
  { name: "JavaScript", category: "Frontend", icon: SiJavascript, color: "text-[#F7DF1E]", bg: "bg-primary" },
  { name: "TailwindCSS", category: "Frontend", icon: SiTailwindcss, color: "text-[#06B6D4]", bg: "bg-accent" },
  { name: "HTML5", category: "Frontend", icon: SiHtml5, color: "text-[#E34F26]", bg: "bg-primary" },
  { name: "CSS3", category: "Frontend", icon: SiCss3, color: "text-[#1572B6]", bg: "bg-cyan-vivid" },
  { name: "Three.js", category: "Frontend", icon: SiThreedotjs, color: "text-black", bg: "bg-secondary" },
  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "text-[#339933]", bg: "bg-accent" },
  { name: "Python", category: "Backend", icon: SiPython, color: "text-[#3776AB]", bg: "bg-primary" },
  { name: "Django", category: "Backend", icon: SiDjango, color: "text-[#092E20]", bg: "bg-cyan-vivid" },
  { name: "MongoDB", category: "Database", icon: SiMongodb, color: "text-[#47A248]", bg: "bg-secondary" },
  { name: "Supabase", category: "Database", icon: SiSupabase, color: "text-[#3ECF8E]", bg: "bg-accent" },
  { name: "Firebase", category: "Database", icon: SiFirebase, color: "text-[#FFCA28]", bg: "bg-secondary" },
  { name: "React Native", category: "Mobile", icon: SiReact, color: "text-[#61DAFB]", bg: "bg-cyan-vivid" },
  { name: "WordPress", category: "CMS", icon: SiWordpress, color: "text-[#21759B]", bg: "bg-secondary" },
  { name: "GitHub", category: "DevOps", icon: SiGithub, color: "text-black", bg: "bg-accent" },
  { name: "Vercel", category: "DevOps", icon: SiVercel, color: "text-black", bg: "bg-primary" },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Mobile",
  "CMS",
  "DevOps"
];

const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills = selectedCategory === "All"
    ? skills
    : skills.filter((s) => s.category === selectedCategory);

  return (
    <section 
      id="skills" 
      aria-labelledby="skills-heading" 
      className="py-12 md:py-16 bg-white border-y-[3px] border-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Compact Header + Filter Row */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <motion.h2 
              id="skills-heading" 
              initial={shouldReduceMotion ? {} : { x: -60, opacity: 0 }}
              whileInView={shouldReduceMotion ? {} : { x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tight leading-none"
            >
              MY{" "}
              <motion.span 
                className="text-white bg-black px-2 py-0.5 shadow-[4px_4px_0px_0px_#3AEE1E] inline-block"
                whileHover={shouldReduceMotion ? {} : { scale: 1.05, rotate: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                ARSENAL
              </motion.span>
            </motion.h2>
          </div>

          {/* Compact Category Navigation */}
          <nav 
            role="tablist" 
            aria-label="Filter skills by domain"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat, i) => {
              const isActive = selectedCategory === cat;
              return (
                <motion.button
                  key={cat}
                  role="tab"
                  id={`tab-${cat}`}
                  aria-selected={isActive}
                  aria-controls="skills-compact-grid"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setSelectedCategory(cat)}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: -10 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.2 }}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.06, y: -2 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.94, y: 1 }}
                  className={`px-3 py-1.5 border-[2px] border-black font-black uppercase text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-black text-white shadow-[3px_3px_0px_0px_#3AEE1E]"
                      : "bg-white text-black hover:bg-primary/20 shadow-brutal-hover"
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </nav>
        </header>

        {/* Compact Neo-Brutalist Grid with Staggered & Tactile Spring Animations */}
        <div 
          id="skills-compact-grid" 
          role="tabpanel" 
          aria-labelledby={`tab-${selectedCategory}`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4 mb-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.article
                  key={skill.name}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  exit={shouldReduceMotion ? {} : { opacity: 0, scale: 0.85 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : {
                          type: "spring",
                          stiffness: 350,
                          damping: 22,
                          delay: (index % 12) * 0.03
                        }
                  }
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: 1.05,
                          y: -4,
                          rotate: index % 2 === 0 ? 2 : -2,
                          zIndex: 20,
                          transition: { type: "spring", stiffness: 450, damping: 18 }
                        }
                  }
                  whileTap={shouldReduceMotion ? {} : { scale: 0.95, y: 0, rotate: 0 }}
                  className="p-2 md:p-3 border-[2px] border-black bg-white shadow-brutal-hover hover:shadow-brutal transition-shadow flex items-center gap-2 md:gap-3 cursor-pointer group select-none relative"
                >
                  <motion.div 
                    className={`w-8 h-8 md:w-10 md:h-10 shrink-0 border-[2px] border-black ${skill.bg} flex items-center justify-center shadow-[2px_2px_0px_0px_black]`}
                    whileHover={shouldReduceMotion ? {} : { rotate: [0, -15, 15, 0], scale: 1.15 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon size={16} className={skill.color} />
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-black text-xs sm:text-md uppercase tracking-tight truncate leading-tight group-hover:text-secondary transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-black/60 uppercase block leading-none mt-0.5">
                      {skill.category}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        

      </div>
    </section>
  );
};

export default SkillsSection;
