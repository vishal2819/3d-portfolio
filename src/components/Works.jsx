import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { projects } from "../constants";
import { FlickeringGrid } from "./magicui/flickering-grid";
import { GlareHover } from "./magicui/index";

const STATUS_COLORS = {
  Featured: { bg: "bg-accent/10", text: "text-accent", border: "border-accent/30" },
  Archived: { bg: "bg-text-muted/10", text: "text-text-muted", border: "border-border-subtle" },
};

const TechPill = ({ label }) => (
  <span className="font-mono text-caption text-text-muted/70 border border-border-subtle rounded-md px-2 py-0.5">
    {label}
  </span>
);

const ProjectCard = ({ project, index, visible }) => {
  const statusStyle = STATUS_COLORS[project.status] ?? STATUS_COLORS.Archived;
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.6 }}
    >
      <GlareHover className="rounded-2xl border border-border-subtle bg-ink-elevated/80 overflow-hidden hover:border-border-default transition-colors">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-ink">
          {!imgLoaded && (
            <div className="absolute inset-0 bg-ink-elevated animate-pulse" />
          )}
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 ${imgLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          />
          {/* Status chip */}
          <div className={`absolute top-4 left-4 px-2.5 py-1 rounded-full border text-caption font-mono ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
            {project.status}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-display font-bold text-xl text-paper">{project.name}</h3>
              <p className="font-mono text-caption text-text-muted mt-1">{project.role}</p>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg border border-border-subtle flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/40 transition-colors shrink-0"
              aria-label={`View ${project.name}`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed mb-5">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <TechPill key={t} label={t} />
            ))}
          </div>
        </div>
      </GlareHover>
    </motion.div>
  );
};

const Works = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-section overflow-hidden"
    >
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(56,189,248,0.07)"
        maxOpacity={0.2}
        className="pointer-events-none"
      />

      <div className="max-w-viewport mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading title="Work" number="02" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="text-body-lg text-text-secondary max-w-xl mt-6 mb-14"
        >
          Selected projects where engineering meets product — each one solving a real problem at scale.
        </motion.p>

        {/* First project — full width feature */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <ProjectCard project={projects[0]} index={0} visible={visible} />
        </motion.div>

        {/* Grid of remaining projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.slice(1).map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i + 1} visible={visible} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-14 text-center"
        >
          <a
            href="https://github.com/vishal2819"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border border-border-subtle text-paper hover:border-accent/40 hover:text-accent transition-colors"
          >
            <GitBranch className="h-5 w-5" />
            <span className="font-mono text-sm">View all repos on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Works;
