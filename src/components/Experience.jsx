import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Flyweis Technology",
    dates: "Jan 2026 – Mar 2026",
    stack: "React, TypeScript, Node.js, AWS",
    details: "Architecting scalable full-stack applications with a focus on performance and reliability.",
  },
  {
    role: "Senior Software Engineer",
    company: "Akula Quantum Imperial Private Limited",
    dates: "Apr 2025 – Jan 2026",
    stack: "React Native, Node.js, AWS, CI/CD",
    details: "Orchestrated full-stack mobile application development. Built intelligent mobile applications serving 1k+ active users with 99.9% uptime. Established AWS EC2 infrastructure with streamlined CI/CD pipelines.",
  },
  {
    role: "Backend Software Engineer",
    company: "Riverhouse Technologies",
    dates: "Apr 2024 – Nov 2024",
    stack: "Node.js, Express, OpenAI, AWS Lambda",
    details: "Crafted intelligent server-side applications handling 50k+ monthly requests with 99.9% uptime. Reduced API response time by 30% and infrastructure costs by 20%.",
  },
  {
    role: "Freelance Developer",
    company: "Independent",
    dates: "Aug 2023 – Apr 2024",
    stack: "React, TypeScript, Bootstrap",
    details: "Created AI-enhanced responsive web applications serving 10k+ active users. Partnered with cross-functional teams for rapid prototyping and user-centric delivery.",
  },
  {
    role: "Full Stack Developer",
    company: "Simpact Online Services",
    dates: "Jun 2023 – Mar 2024",
    stack: "React.js, TypeScript, Bootstrap",
    details: "Created AI-enhanced responsive web applications using React.js and TypeScript. Improved application speed by 40% through automated code splitting and lazy loading.",
  },
  {
    role: "Internship Trainee Developer",
    company: "Skill-Lync",
    dates: "Jan 2022 – Apr 2023",
    stack: "Node.js, Express, MongoDB, React",
    details: "Assembled AI-integrated blogging platform supporting 500+ users. Fashioned 'Keeper App' note management tool with React.js and intelligent search.",
  },
];

const Experience = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <section id="experience" className="relative">
      <motion.div
        className="max-w-4xl mx-auto px-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading title="Experience" number="02" />
        <motion.ul className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {experiences.map((exp, index) => (
            <motion.li
              key={index}
              className="bg-elevated border border-border-subtle rounded-lg p-6 overflow-hidden transition-colors duration-300"
              whileHover="border-border-strong"
            >
              <motion.button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex justify-between items-start"
                role="button"
                aria-expanded={expandedIndex === index}
              >
                <motion.div>
                  <motion.h3 className="text-lg font-bold text-text-primary mb-1">{exp.role}</motion.h3>
                  <motion.p className="text-sm font-mono text-text-secondary mb-2">{exp.company}</motion.p>
                  <motion.p className="text-xs font-mono text-text-muted mb-2">{exp.dates}</motion.p>
                  <motion.p className="text-xs font-mono uppercase tracking-widest text-text-muted">{exp.stack}</motion.p>
                </motion.div>
                <motion.div
                  className="text-accent transform transition-transform duration-300 ease-in-out"
                  style={{ transform: expandedIndex === index ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.div>
              </motion.button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: expandedIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <motion.div className="mt-4 border-l border-border-subtle pl-4">
                  <motion.p className="text-text-secondary leading-relaxed mb-2">{exp.details}</motion.p>
                </motion.div>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
};

export default Experience;