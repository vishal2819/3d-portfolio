import { motion } from "framer-motion";
import { useEffect } from "react";

export const SectionHeading = ({ title, number = "01" }) => {
  return (
    <motion.h2
      className="text-4xl font-bold tracking-wide text-text-primary mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
    >
      <span className="text-2xl font-semibold">{number}</span> {title}
    </motion.h2>
  );
};
