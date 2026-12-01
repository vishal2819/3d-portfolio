import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { projects } from "../constants";

const Works = () => {
  return (
    <section id="work" className="relative">
      <motion.div
        className="max-w-4xl mx-auto px-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading title="Work" number="04" />
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="bg-[#12121A] border border-border-subtle rounded-2xl p-6 overflow-hidden transition-colors duration-200 hover:border-border-default"
            >
              <motion.div
                className="w-full h-48 rounded-xl mb-4 flex items-center justify-center overflow-hidden"
              >
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" loading="lazy" />
              </motion.div>
              <motion.h3 className="text-lg font-bold text-text-primary mb-1">{project.name}</motion.h3>
              <motion.p className="text-xs font-mono text-text-secondary mb-3">{project.role}</motion.p>
              <motion.p className="text-sm text-text-secondary mb-4 leading-relaxed">{project.description}</motion.p>
              <motion.div className="flex items-center justify-between">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-accent font-mono text-sm hover:text-accent-hover transition-colors"
                >
                  View Project <ArrowUpRight className="h-3 w-3" />
                </a>
                <span className="text-xs font-mono uppercase tracking-widest text-text-muted">{project.status}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Works;