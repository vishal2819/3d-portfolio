import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { SectionHeading } from "./SectionHeading";
import { FlickeringGrid } from "./magicui/flickering-grid";
import { GlareHover } from "./magicui/index";

const STATS = [
  { value: "5+",  label: "Years shipping code" },
  { value: "50K+", label: "Requests / month" },
  { value: "99.9%", label: "Uptime sustained" },
  { value: "10K+", label: "Active users served" },
];

const About = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-section overflow-hidden"
    >
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(168,255,46,0.08)"
        maxOpacity={0.25}
        className="pointer-events-none"
      />

      <div className="max-w-viewport mx-auto px-6 md:px-10 relative z-10">
        {/* Decorative image block */}
        <div className="absolute top-0 right-0 w-[40%] max-w-xs h-64 rounded-2xl overflow-hidden opacity-20 pointer-events-none sm:w-[30%] xs:w-[35%]">
          <div
            className="w-full h-full"
            style={{
              background: "radial-gradient(circle at 70% 40%, rgba(168,255,46,0.3), transparent 60%), radial-gradient(circle at 30% 80%, rgba(56,189,248,0.2), transparent 50%)",
            }}
          />
        </div>

        <SectionHeading title="About" number="01" />

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-start mt-12">
          {/* Left — narrative */}
          <div className="space-y-6">
            <StoryBlock visible={visible} delay={0} text="I'm Vishal Ramteke." />
            <StoryBlock visible={visible} delay={0.1} text="Senior Full-Stack AI Engineer based in Bhilai, Chhattisgarh." />
            <StoryBlock visible={visible} delay={0.2} text="Over the past five years, I've moved from building monolithic apps to architecting distributed systems on AWS — microservices backed by Kafka event streams, zero-downtime deployments on Kubernetes, and AI pipelines serving 50,000+ monthly requests at 99.9% uptime." />
            <StoryBlock visible={visible} delay={0.3} text="I care about engineering decisions that hold up under scale. Every architecture I design is measured before it's shipped, documented before it's committed, and built to degrade gracefully when things go wrong." />
          </div>

          {/* Right — stats panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:sticky lg:top-28 space-y-3"
          >
            <p className="font-mono text-caption text-text-muted uppercase tracking-widest mb-6">By the numbers</p>
            {STATS.map((stat) => (
              <GlareHover key={stat.label} className="rounded-xl border border-border-subtle bg-ink-elevated/60 p-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-display font-bold text-display-md text-paper">{stat.value}</span>
                  <span className="font-mono text-caption text-text-muted text-right">{stat.label}</span>
                </div>
              </GlareHover>
            ))}

            {/* Certifications mini-list */}
            <div className="mt-8 pt-6 border-t border-border-subtle">
              <p className="font-mono text-caption text-text-muted uppercase tracking-widest mb-4">Credentials</p>
              {[
                { name: "AWS Solutions Architect", year: "2023" },
                { name: "Google Cloud Developer", year: "2023" },
                { name: "Meta React Dev", year: "2022" },
              ].map((c) => (
                <div key={c.name} className="flex items-center gap-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  <span className="text-sm text-text-secondary">{c.name}</span>
                  <span className="ml-auto font-mono text-caption text-text-muted">{c.year}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

function StoryBlock({ visible, delay, text }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ delay, duration: 0.5 }}
      className="text-body-lg text-text-secondary leading-relaxed"
    >
      {text}
    </motion.p>
  );
}

export default About;
