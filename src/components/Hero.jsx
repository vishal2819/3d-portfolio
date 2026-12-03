import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Download, MapPin, Mail, Phone } from "lucide-react";
import { profile, RESUME_URL } from "../constants";
import { FlickeringGrid } from "./magicui/flickering-grid";

// Floating tech badge data
const TECH_BADGES = [
  "React", "TypeScript", "Node.js", "AWS", "Kubernetes",
  "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Next.js",
];

const HERO_STAGGER = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const translateY = useTransform(scrollYProgress, [0, 0.6], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pb-24"
    >
      {/* Flickering grid background */}
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(168, 255, 46, 0.12)"
        maxOpacity={0.35}
        className="pointer-events-none"
      />

      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-accent/5 blur-[120px] pointer-events-none sm:w-[300px] sm:h-[300px] md:w-[600px] md:h-[600px]" />
      <div className="absolute bottom-0 left-0 w-[120px] h-[120px] rounded-full bg-sky-500/5 blur-[80px] pointer-events-none sm:w-[200px] sm:h-[200px] md:w-[400px] md:h-[400px]" />

      {/* Horizontal marquee strip */}
      <motion.div
        className="absolute top-28 left-0 right-0 overflow-hidden opacity-40 pointer-events-none hidden sm:block"
        style={{ y: translateY }}
      >
        <Marquee items={TECH_BADGES} speed={50} />
      </motion.div>

      <div className="max-w-viewport mx-auto px-6 md:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-end pt-16">
          {/* Left — editorial typography block */}
          <div>
            <motion.p
              custom={0}
              initial="hidden"
              animate={mounted ? "show" : "hidden"}
              variants={HERO_STAGGER}
              className="font-mono text-caption text-text-muted uppercase tracking-widest mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-border-subtle inline-block" />
              Senior Full-Stack AI Engineer · Bhilai, India
            </motion.p>

            <motion.h1
              custom={1}
              initial="hidden"
              animate={mounted ? "show" : "hidden"}
              variants={HERO_STAGGER}
              className="font-display font-extrabold text-display-xl md:text-display-lg leading-[0.95] tracking-tight text-paper mb-8"
            >
              Building systems
              <br />
              that{" "}
              <span className="text-accent">scale</span>
              <br />
              to millions.
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate={mounted ? "show" : "hidden"}
              variants={HERO_STAGGER}
              className="text-body-lg text-text-secondary max-w-md leading-relaxed mb-10"
            >
              5+ years shipping production-grade infrastructure: cloud-native platforms,
              AI pipelines, and microservices handling 50k+ requests daily with 99.9% uptime.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate={mounted ? "show" : "hidden"}
              variants={HERO_STAGGER}
              className="flex flex-wrap gap-4"
            >
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-ink font-semibold text-sm rounded-xl hover:bg-accent-hover transition-colors focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <button
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-3 border border-border-default text-paper font-medium text-sm rounded-xl hover:border-accent/50 hover:text-accent transition-colors focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
              >
                View Work
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>

          {/* Right — contact cards */}
          <motion.div
            custom={4}
            initial="hidden"
            animate={mounted ? "show" : "hidden"}
            variants={HERO_STAGGER}
            className="space-y-3 mb-4"
          >
            {[
              { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
              { icon: MapPin, label: "Location", value: profile.location, href: null },
            ].map((item, i) => (
              <ContactRow key={i} item={item} delay={0.4 + i * 0.06} />
            ))}

            <div className="pt-4 flex gap-3">
              <SocialLink href={profile.github} label="GitHub" />
              <SocialLink href={profile.linkedin} label="LinkedIn" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom line */}
      <motion.div
        className="absolute bottom-8 left-6 right-6 flex items-center justify-between text-caption text-text-muted/50"
        style={{ opacity }}
      >
        <span>( 00 / 06 ) Introduction</span>
        <span className="hidden sm:inline">Scroll to explore ↓</span>
      </motion.div>
    </section>
  );
};

/* ── Sub-components ─────────────────── */

function Marquee({ items, speed = 40 }) {
  return (
    <motion.div
      className="flex gap-8"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    >
      {[...items, ...items].map((item, i) => (
        <span key={i} className="font-mono text-caption text-text-muted whitespace-nowrap select-none">
          {item}
          <span className="mx-4 text-accent/30">·</span>
        </span>
      ))}
    </motion.div>
  );
}

function ContactRow({ item, delay }) {
  const Icon = item.icon;
  return (
    <motion.a
      href={item.href ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-border-subtle bg-ink-elevated/50 px-5 py-4 hover:border-border-default transition-colors group"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="flex items-center gap-4">
        <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
          <Icon className="h-4 w-4" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-mono text-caption text-text-muted uppercase tracking-wide">{item.label}</p>
          <p className="text-paper text-sm truncate">{item.value}</p>
        </div>
        {item.href && (
          <ArrowUpRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        )}
      </div>
    </motion.a>
  );
}

function SocialLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="px-4 py-2 rounded-lg border border-border-subtle text-text-muted text-sm hover:border-accent/40 hover:text-accent transition-colors"
    >
      {label}
    </a>
  );
}

export default Hero;
