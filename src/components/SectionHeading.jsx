import { motion } from "motion/react";

export function SectionHeading({ title, number = "01" }) {
  return (
    <motion.h2
      className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl tracking-tight text-paper"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <span className="font-mono text-sm md:text-base font-normal text-accent/70 mr-3 md:mr-5">{number}.</span>
      {title}
    </motion.h2>
  );
}

// Legacy alias
export const SectionHeadingLegacy = SectionHeading;
