import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import { SectionHeading } from "./SectionHeading";
import { BrainCircuit, ShieldCheck, Rocket } from "lucide-react";
import { engineeringApproach } from "../constants";

const THEMES = [
  { color: "#A8FF2E", name: "accent" },
  { color: "#FBBF24", name: "amber-400" },
  { color: "#38BDF8", name: "sky-400" },
];

const ICONS = [BrainCircuit, ShieldCheck, Rocket];

// Dot-grid background
const DOT_BG =
  "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%232A2A3A' fill-opacity='0.5'%3E%3Ccircle cx='1' cy='1' r='0.8'/%3E%3C/g%3E%3C/svg%3E\")";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 70, damping: 15, duration: 0.8 },
  },
};

const ApproachCard = ({ item, index }) => {
  const theme = THEMES[index];
  const Icon = ICONS[index];
  const cardRef = useRef(null);

  // Track mouse for radial gradient sweep
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const handler = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    };
    el.addEventListener("mousemove", handler);
    return () => el.removeEventListener("mousemove", handler);
  }, []);

  const ringColor = theme.name === "accent" ? "rgba(168,255,46," : theme.name === "amber-400" ? "rgba(251,191,36," : "rgba(56,189,248,";
  const badgeText = ["DATA-DRIVEN", "RESILIENCE", "ZERO-DOWNTIME"][index];
  const statValue = ["99.9%", "∞ fail-safes", "< 2 min"][index];

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className="relative group rounded-2xl border border-border-subtle bg-[#0D0D16]/95 backdrop-blur-sm overflow-hidden min-h-[300px] flex flex-col cursor-default transition-all duration-500 hover:border-[var(--hover-border,#3A3A4A)]"
      style={{
        "--hover-border": theme.color,
        "--glow-color": theme.color,
      }}
    >
      {/* Top accent line */}
      <div
        className="h-px w-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)`,
        }}
      />

      {/* Ambient glow blob top-right */}
      <div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-700"
        style={{ backgroundColor: theme.color }}
      />

      {/* Giant watermark number */}
      <div className="absolute bottom-2 left-5 select-none pointer-events-none">
        <span
          className="font-display font-black text-[8rem] leading-none block"
          style={{
            color: "rgba(244,241,234,0.03)",
            lineHeight: 0.85,
            letterSpacing: "-0.04em",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Mouse-following radial gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), ${ringColor}0.07), transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 p-7 pt-9">
        {/* Tag */}
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mb-4 inline-flex items-center gap-2"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.18 + 0.3 }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ backgroundColor: theme.color, boxShadow: `0 0 6px ${theme.color}` }}
          />
          [{badgeText}]
        </motion.span>

        {/* Icon */}
        <div className="relative w-12 h-12 mb-5">
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{ backgroundColor: `${theme.color}14`, border: `1px solid ${theme.color}30` }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.15, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <div
            className="relative w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${theme.color}14`, border: `1px solid ${theme.color}25` }}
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
        <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
          <span className="font-mono text-xs text-text-muted/50">
            0{index + 1}/03
          </span>
          {/* Live stat pill */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
            style={{
              backgroundColor: `${theme.color}0d`,
              borderColor: `${theme.color}25`,
            }}
          >
            <span
              className="font-mono text-xs font-bold"
              style={{ color: theme.color }}
            >
              {statValue}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Approach = () => {
  return (
    <section id="approach" className="relative py-section overflow-hidden">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: DOT_BG, backgroundSize: "20px 20px" }}
      />

      {/* Ambient glow blobs */}
      <div
        className="absolute top-10 left-1/4 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: "rgba(168,255,46,0.06)" }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: "rgba(56,189,248,0.05)" }}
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
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {engineeringApproach.map((item, idx) => (
            <ApproachCard key={idx} item={item} index={idx} />
          ))}
        </motion.div>

        {/* Bottom meta strip */}
        <motion.div
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono text-text-muted/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {[
            { color: "#A8FF2E", label: "Evidence-first mindset" },
            { color: "#FBBF24", label: "Design for failure" },
            { color: "#38BDF8", label: "Ship without fear" },
          ].map((tag, i) => (
            <span key={i} className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: tag.color, boxShadow: `0 0 6px ${tag.color}` }}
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
