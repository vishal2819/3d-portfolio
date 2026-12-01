import { ArrowUpRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import { RESUME_URL } from "../constants";

const Hero = () => {
  return (
    <section id="top" className="min-h-screen flex flex-col justify-center pt-20 pb-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <motion.p
          className="font-mono text-sm uppercase tracking-widest text-text-muted mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Full-Stack Engineer · Bhilai · 5+ Years
        </motion.p>

        <motion.h1
          className="font-display font-extrabold text-display-lg md:text-display-xl leading-tight tracking-tight text-paper mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Vishal <span className="text-accent">Ramteke</span>
        </motion.h1>

        <motion.p
          className="text-body-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Senior Full-Stack Engineer specializing in cloud-native platforms, AI integration, and scalable systems. 
          Building production-grade solutions with TypeScript, React, and Node.js.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <button
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-ink font-bold rounded-lg hover:bg-accent-hover transition-colors duration-fast min-h-[44px]"
          >
            View Work <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={RESUME_URL}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-border-strong text-paper hover:border-accent hover:text-accent rounded-lg transition-colors duration-fast min-h-[44px]"
          >
            <Download className="h-4 w-4" /> Resume
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-border-subtle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { label: "Years Exp", value: "5+" },
            { label: "Users Served", value: "10k+" },
            { label: "Requests/Month", value: "50k+" },
            { label: "Uptime", value: "99.9%" },
          ].map((stat, i) => (
            <div key={i} className="border-r border-border-subtle last:border-r-0 px-6 py-4">
              <div className="text-2xl font-display font-bold text-paper">{stat.value}</div>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
