import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  BrainCircuit,
  ShieldCheck,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { engineeringApproach } from "../constants";

const ICONS = {
  brain: BrainCircuit,
  shield: ShieldCheck,
  rocket: Rocket,
};

// Variants for stagger animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 14, duration: 0.7 },
  },
};

const LINE_COLORS = [
  "from-accent/30",     // Card 1 – lime connection
  "from-[#FBBF24]/30",   // Card 2 – amber connection  
  "from-sky-400/30",     // Card 3 – blue connection
];

const ApproachCard = ({ item, index, isLast }) => {
  const Icon = Object.values(ICONS)[index];
  const accentColor = ["text-accent", "text-amber-400", "text-sky-400"][index];
  const bgAccent = ["bg-accent/8", "bg-amber-400/8", "bg-sky-400/8"][index];
  const borderColor = [
    "hover:border-accent/40",
    "hover:border-amber-400/40",
    "hover:border-sky-400/40",
  ][index];
  const iconSize = ["text-6xl", "text-5xl", "text-6xl"][index];

  return (
    <>
      <motion.div
        variants={cardVariants}
        className={`relative flex flex-col justify-between rounded-2xl border border-border-subtle bg-[#12121A]/80 p-8 md:p-10 backdrop-blur-sm overflow-hidden group ${borderColor} transition-colors duration-300 min-h-[280px]`}
        whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
      >
        {/* Large watermark icon */}
        <div className="absolute top-4 right-4 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-300">
          <Icon className={`h-24 w-24 text-paper ${iconSize}`} />
        </div>

        {/* Top row: number + accent dot */}
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <span className="font-display font-extrabold text-5xl text-paper/10 leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className={`w-2 h-2 rounded-full ${["bg-accent", "bg-amber-400", "bg-sky-400"][index]}`} />
        </div>

        {/* Icon badge */}
        <div
          className={`w-14 h-14 rounded-xl ${bgAccent} border border-white/5 flex items-center justify-center mb-6 relative z-10`}
        >
          <Icon className={`h-7 w-7 ${accentColor}`} />
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-xl text-paper mb-3 leading-tight relative z-10">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed relative z-10">
          {item.description}
        </p>

        {/* Bottom tag */}
        <div className="mt-6 pt-4 border-t border-border-subtle flex items-center gap-2 relative z-10">
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
            [{item.tag}]
          </span>
        </div>
      </motion.div>

      {/* Connector arrow between cards */}
      {!isLast && (
        <div className="hidden md:flex items-center justify-center self-stretch px-2">
          <ArrowRight className="h-5 w-5 text-text-muted/40" />
        </div>
      )}
    </>
  );
};

const Approach = () => {
  return (
    <section id="approach" className="relative py-section overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <SectionHeading title="Approach" number="03" />

        {/* Tagline */}
        <motion.p
          className="text-body-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          A systematic approach to building resilient systems — measure first,
          design for failure, ship without fear.
        </motion.p>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {engineeringApproach.map((item, idx) => (
            <ApproachCard
              key={idx}
              item={{
                ...item,
                tag: ["data-driven", "resilience", "delivery"][idx],
              }}
              index={idx}
              isLast={idx === engineeringApproach.length - 1}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;
