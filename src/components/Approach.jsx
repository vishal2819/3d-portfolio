import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";
import { BrainCircuit, ShieldCheck, Rocket } from "lucide-react";
import { engineeringApproach } from "../constants";
import { MagicCard } from "./magicui/magic-card";
import { FlickeringGrid } from "./magicui/flickering-grid";

const THEMES = [
  {
    color: "#A8FF2E",
    name: "accent",
    gradientFrom: "#A8FF2E",
    gradientTo: "#38BDF8",
    label: "[DATA-DRIVEN]",
    statValue: "99.9%",
    statLabel: "UPTIME TARGET",
  },
  {
    color: "#FBBF24",
    name: "amber-400",
    gradientFrom: "#FBBF24",
    gradientTo: "#A8FF2E",
    label: "[RESILIENCE]",
    statValue: "∞",
    statLabel: "FAIL-SAFES",
  },
  {
    color: "#38BDF8",
    name: "sky-400",
    gradientFrom: "#38BDF8",
    gradientTo: "#A8FF2E",
    label: "[ZERO-DOWNTIME]",
    statValue: "<2min",
    statLabel: "DEPLOY TIME",
  },
];

const ICONS = [BrainCircuit, ShieldCheck, Rocket];

// Staggered card entrance animation
function getCardVariant(i) {
  return {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 15,
        delay: i * 0.15,
        duration: 0.9,
      },
    },
  };
}

const ApproachCard = ({ item, index }) => {
  const theme = THEMES[index];
  const Icon = ICONS[index];

  return (
    <MagicCard
      gradientColor={theme.color + "18"}
      gradientFrom={theme.gradientFrom}
      gradientTo={theme.gradientTo}
      className="rounded-2xl min-h-[300px] flex flex-col"
    >
      {/* Watermark number */}
      <div className="absolute top-4 right-6 select-none pointer-events-none">
        <span
          className="font-display font-black text-6xl leading-none block"
          style={{ color: `${theme.color}12`, lineHeight: 0.85 }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative z-10 flex flex-col h-full p-7 pt-9">
        {/* Tag */}
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted/70 mb-4 inline-flex items-center gap-2"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15 + 0.3, duration: 0.4 }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{
              backgroundColor: theme.color,
              boxShadow: `0 0 6px ${theme.color}`,
            }}
          />
          {theme.label}
        </motion.span>

        {/* Icon badge */}
        <div className="relative w-12 h-12 mb-5">
          <motion.div
            className="absolute inset-0 rounded-xl opacity-40"
            style={{ backgroundColor: theme.color + "20" }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <div
            className="relative w-12 h-12 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: theme.color + "15",
              borderColor: theme.color + "30",
            }}
          >
            <Icon className="h-6 w-6" style={{ color: theme.color }} />
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-paper mb-2.5 leading-tight">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Bottom row */}
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="font-mono text-xs text-text-muted/40">
            0{index + 1}/03
          </span>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
            style={{
              backgroundColor: theme.color + "10",
              borderColor: theme.color + "25",
            }}
          >
            <span className="font-mono text-xs font-bold" style={{ color: theme.color }}>
              {theme.statValue}
            </span>
            <span className="font-mono text-[10px] text-text-muted/60 hidden sm:inline">
              {theme.statLabel}
            </span>
          </div>
        </div>
      </div>
    </MagicCard>
  );
};

const Approach = () => {
  return (
    <section id="approach" className="relative py-section overflow-hidden">
      {/* Flickering dot grid background */}
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        flickerChance={0.25}
        color="rgba(168, 255, 46, 0.2)"
        maxOpacity={0.4}
        className="pointer-events-none"
      />

      {/* Ambient glow blobs */}
      <div
        className="absolute top-10 left-1/4 w-72 h-72 rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: "rgba(168,255,46,0.05)" }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-64 h-64 rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: "rgba(56,189,248,0.04)" }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <SectionHeading title="Approach" number="03" />

        {/* Subtitle */}
        <motion.p
          className="text-body-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Engineering isn&apos;t about tools &mdash; it&apos;s about discipline.
          Three principles guide every decision I make.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {engineeringApproach.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={getCardVariant(idx)}
            >
              <ApproachCard item={item} index={idx} />
            </motion.div>
          ))}
        </div>

        {/* Bottom meta strip */}
        <motion.div
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono text-text-muted/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {[
            { color: "#A8FF2E", label: "Evidence-first mindset" },
            { color: "#FBBF24", label: "Design for failure" },
            { color: "#38BDF8", label: "Ship without fear" },
          ].map((tag, i) => (
            <span key={i} className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{
                  backgroundColor: tag.color,
                  boxShadow: `0 0 6px ${tag.color}`,
                }}
              />
              {tag.label}
              {i < 2 && <span className="text-border-subtle">·</span>}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;
