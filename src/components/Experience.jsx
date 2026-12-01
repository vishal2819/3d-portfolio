import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "../constants";

const Experience = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <section id="experience" className="relative py-section">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading title="Experience" number="02" />
        <motion.ul
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {experiences.map((exp, index) => (
            <motion.li
              key={index}
              className="rounded-xl border border-border-subtle bg-[#12121A]/60 overflow-hidden transition-colors duration-200 hover:border-border-default"
            >
              <motion.button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex justify-between items-start p-5 text-left"
                role="button"
                aria-expanded={expandedIndex === index}
              >
                <div>
                  <h3 className="text-base font-bold text-paper mb-1">{exp.role}</h3>
                  <p className="text-xs font-mono text-text-secondary mb-1.5">{exp.company}</p>
                  <p className="text-xs font-mono text-text-muted mb-1.5">{exp.dates}</p>
                  <p className="text-xs font-mono uppercase tracking-widest text-text-muted">{exp.location || exp.stack}</p>
                </div>
                <motion.div
                  className="text-accent mt-1 flex-shrink-0 ml-4"
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.div>
              </motion.button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: expandedIndex === index ? "auto" : 0, opacity: expandedIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 border-l-2 border-border-subtle pl-4">
                  <p className="text-text-secondary text-sm leading-relaxed">{exp.summary}</p>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Experience;
