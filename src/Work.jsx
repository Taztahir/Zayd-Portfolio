import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const MotionH2 = motion.h2;
const MotionDiv = motion.div;

const sections = [
  {
    title: "EDUCATION",
    icon: <GraduationCap size={32} aria-hidden="true" />,
    color: "bg-cyan-vivid",
    items: [
      {
        role: "Dervac Hub",
        position: "Fullstack Development",
        date: "July 2023 - December 2023",
      },
      {
        role: "Udemy",
        position: "Backend Development",
        date: "January 2024 - April 2024",
      },
      {
        role: "Udemy",
        position: "Mobile Development",
        date: "April 2024 - August 2024",
      },
      {
        role: "Lagos State University of Education (LASUED)",
        position: "B.Sc. Statistics (Year 2 / 200 Level)",
        date: "Present",
      },
    ],
  },
  {
    title: "EXPERIENCE",
    icon: <Briefcase size={32} aria-hidden="true" />,
    color: "bg-primary",
    items: [
      {
        role: "GravityLab",
        position: "Internship",
        date: "January 2024 - December 2024",
      },
      {
        role: "Yabatech",
        position: "Fullstack Tutor",
        date: "June 2025 - August 2025",
      },
      {
        role: "Dervac Hub",
        position: "Fullstack Tutor & Developer",
        date: "June 2025 - August 2025",
      },
      {
        role: "Freelancer",
        position: "FullStack Developer",
        date: "January 2025 - Date",
      },
      {
        role: "SparkCode Academy",
        position: "Co-Founder · Remote",
        date: "May 2025 - Present",
      },
      {
        role: "Ramhaaz Research & Policy Analysis",
        position: "Web Developer · Full-time (Hybrid)",
        date: "September 2026 - Present",
      },
    ],
  },
];

const ExperienceSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-24 bg-brutal-white border-b-[3px] border-brutal-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <MotionH2
            id="resume-heading"
            className="text-4xl sm:text-6xl md:text-9xl font-black uppercase leading-none mb-6"
            initial={prefersReducedMotion ? false : { x: -100, opacity: 0 }}
            whileInView={prefersReducedMotion ? undefined : { x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            MY <br />{" "}
            <span className="text-brutal-white bg-brutal-black px-2 md:px-4 shadow-[5px_5px_0px_0px_var(--color-primary)] md:shadow-[8px_8px_0px_0px_var(--color-primary)]">
              JOURNEY
            </span>
          </MotionH2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-8">
              <div
                className={`flex items-center gap-4 p-4 border-[3px] border-brutal-black shadow-brutal ${section.color} w-fit -rotate-2`}
              >
                {section.icon}
                <h3 className="text-3xl font-black uppercase">{section.title}</h3>
              </div>

              <div className="relative pl-8 border-l-[4px] border-brutal-black space-y-12 ml-4">
                {section.items.map((item, idx) => (
                  <MotionDiv
                    key={idx}
                    initial={prefersReducedMotion ? false : { x: 50, opacity: 0 }}
                    whileInView={prefersReducedMotion ? undefined : { x: 0, opacity: 1 }}
                    transition={{ delay: prefersReducedMotion ? 0 : idx * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[46px] top-2 w-8 h-8 bg-brutal-white border-[4px] border-brutal-black rounded-full z-10"
                    />

                    <article className="brutal-card p-6 rotate-[1deg] hover:rotate-0 motion-reduce:transition-none motion-reduce:transform-none">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                        <h4 className="text-2xl font-black uppercase leading-tight">
                          {item.role}
                        </h4>
                        <span className="bg-brutal-black text-brutal-white px-3 py-1 text-xs font-black uppercase whitespace-nowrap w-fit">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-xl font-bold text-secondary uppercase">
                        {item.position}
                      </p>
                    </article>
                  </MotionDiv>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
