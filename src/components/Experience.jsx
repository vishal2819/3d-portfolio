import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { Building2, Calendar } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences, earlierExperience } from "../constants";
import { FlickeringGrid } from "./magicui/flickering-grid";

const TimelineDot = ({ active }) => (
  <span className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 transition-all duration-300" style={{
    borderColor: active ? "#A8FF2E" : "#2A2A3A",
    backgroundColor: active ? "rgba(168,255,46,0.3)" : "transparent",
  }} />
);

const ExpRow = ({ exp, index, visible, total }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative pl-8 group"
    >
      <TimelineDot active={hovered} />
      {/* Vertical line */}
      {index < total - 1 && (
        <div className="absolute left-[4px] top-8 bottom-[-12px] w-px bg-border-subtle group-hover:bg-accent/20 transition-colors" />
      )}

      <div className={`rounded-xl border transition-all duration-300 ${
        hovered
          ? "border-border-default bg-ink-elevated"
          : "border-border-subtle bg-transparent"
      }`}>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base md:text-lg text-paper">{exp.role}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Building2 className="h-3.5 w-3.5 text-text-muted shrink-0" />
                <span className="text-sm text-text-secondary font-mono">{exp.company}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-text-muted shrink-0">
              <Calendar className="h-3.5 w-3.5" />
              <span className="font-mono text-caption">{exp.dates}</span>
            </div>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed pl-0 pt-2">{exp.summary}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const allExps = [...experiences, ...earlierExperience];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-section overflow-hidden"
    >
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(251,191,36,0.06)"
        maxOpacity={0.15}
        className="pointer-events-none"
      />

      <div className="max-w-viewport mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading title="Experience" number="04" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="text-body-lg text-text-secondary max-w-xl mt-6 mb-14"
        >
          A linear progression — each role added depth, ownership, and a sharper lens for what actually ships.
        </motion.p>

        {/* Timeline */}
        <div className="relative space-y-2 max-w-3xl">
          {[...experiences, ...earlierExperience].map((exp, i) => (
            <ExpRow key={i} exp={exp} index={i} visible={visible} total={allExps.length} />
          ))}
        </div>

        {/* Education footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 pt-10 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-text-muted"
        >
          <span className="font-mono text-caption uppercase tracking-widest text-text-muted/60">Education</span>
          <span className="text-paper">B.Tech Computer Science</span>
          <span className="text-text-muted">·</span>
          <span>Chhattisgarh Institute of Technology</span>
          <span className="text-text-muted">·</span>
          <span className="font-mono">2018–2022</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
