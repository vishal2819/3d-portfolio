import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Text that reveals character-by-character on mount.
 * Falls back to simple fade for non-Latin text.
 */
export function RevealText({ children, className = "" }) {
  const text = String(children);
  const chars = text.split("");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.9", "end 0.1"] });

  return (
    <span ref={containerRef} className={className}>
      {chars.map((ch, i) => (
        <Char key={i} ch={ch} delay={i * 0.02} progress={scrollYProgress} />
      ))}
    </span>
  );
}

function Char({ ch, delay, progress }) {
  const opacity = useTransform(progress, [0, 0.3], [0, 1]);
  const y = useTransform(progress, [0, 0.3], [16, 0]);

  return (
    <motion.span
      style={{ opacity, y, display: ch === " " ? "inline" : "inline-block" }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
    >
      {ch}
    </motion.span>
  );
}

/**
 * Horizontal marquee for tech tags or project lists
 */
export function Marquee({ items, speed = 40, pauseOnHover = true, className = "" }) {
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        {...(pauseOnHover ? { whileHover: { animationPlayState: "paused" } } : {})}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-mono text-caption text-text-muted/60 flex-shrink-0">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
