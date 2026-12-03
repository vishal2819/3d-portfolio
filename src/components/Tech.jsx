import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { Cpu, Server, Globe, ShieldCheck, Zap, Layers } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { capabilities } from "../constants";
import { FlickeringGrid } from "./magicui/flickering-grid";
import { GlareHover } from "./magicui/index";

const CAPABILITY_ICONS = [Server, Globe, Cpu, ShieldCheck, Zap, Layers];

const ACCENT_PALETTE = [
  { accent: "#A8FF2E", border: "rgba(168,255,46,0.2)", glow: "rgba(168,255,46,0.08)" },
  { accent: "#38BDF8", border: "rgba(56,189,248,0.2)", glow: "rgba(56,189,248,0.08)" },
  { accent: "#FBBF24", border: "rgba(251,191,36,0.2)", glow: "rgba(251,191,36,0.08)" },
  { accent: "#A78BFA", border: "rgba(167,139,250,0.2)", glow: "rgba(167,139,250,0.08)" },
  { accent: "#34D399", border: "rgba(52,211,153,0.2)", glow: "rgba(52,211,153,0.08)" },
  { accent: "#FB7185", border: "rgba(251,113,133,0.2)", glow: "rgba(251,113,133,0.08)" },
];

const DetailRow = ({ label, tags }) => (
  <div className="py-3 border-t border-border-subtle/50 flex items-baseline gap-4">
    <span className="font-mono text-caption text-text-muted w-[72px] shrink-0">{label}</span>
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="text-xs font-mono text-text-secondary bg-ink border border-border-subtle rounded px-2 py-0.5">
          {t}
        </span>
      ))}
    </div>
  </div>
);

const CapabilityCard = ({ cap, idx, visible }) => {
  const palette = ACCENT_PALETTE[idx % ACCENT_PALETTE.length];
  const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];

  // Detailed tag lists per capability
  const TAG_MAP = {
    backend: { role: ["Node.js", "Express", "Fastify"], protocols: ["REST", "GraphQL", "WebSocket"], patterns: ["Microservices", "Event-driven", "CQRS"] },
    frontend: { role: ["React", "Next.js", "TypeScript"], frameworks: ["Tailwind CSS", "Shadcn/ui"], state: ["Zustand", "Redux", "React Query"] },
    ai: { role: ["OpenAI API", "LangChain"], architectures: ["RAG pipelines", "Vector search"], models: ["LLMs", "Embeddings"] },
    cloud: { role: ["AWS (EC2, ECS, EKS)"], cicd: ["GitHub Actions", "Jenkins"], infra: ["Terraform", "CloudFormation"] },
    data: { role: ["PostgreSQL", "MongoDB"], cache: ["Redis"], queues: ["RabbitMQ", "Kafka"] },
    devops: { role: ["Docker", "Kubernetes"], monitoring: ["Prometheus", "Grafana"], logging: ["ELK Stack", "Datadog"] },
  };

  const tags = TAG_MAP[cap.id] ?? {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: idx * 0.08, duration: 0.5 }}
    >
      <GlareHover
        className="rounded-2xl border bg-ink-elevated/60 overflow-hidden"
        color={palette.accent}
        opacity={0.04}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${palette.accent}, transparent)` }} />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0"
              style={{ backgroundColor: palette.glow, borderColor: palette.border }}
            >
              <Icon className="h-5 w-5" style={{ color: palette.accent }} />
            </div>
            <div>
              <p className="font-mono text-caption text-text-muted uppercase tracking-wider mb-0.5">
                0{idx + 1}
              </p>
              <h3 className="font-display font-bold text-lg text-paper">{cap.title}</h3>
            </div>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed mb-5">{cap.description}</p>

          {/* Detail rows */}
          <div className="space-y-0">
            {Object.entries(tags).map(([label, values]) => (
              <DetailRow key={label} label={label} tags={values} />
            ))}
          </div>
        </div>
      </GlareHover>
    </motion.div>
  );
};

const Tech = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-section overflow-hidden"
    >
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(168,255,46,0.06)"
        maxOpacity={0.15}
        className="pointer-events-none"
      />

      <div className="max-w-viewport mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading title="Expertise" number="03" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-body-lg text-text-secondary max-w-xl mt-6 mb-14"
        >
          A structured view of where deep expertise lives — each domain has its own language, tools, and constraints.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((cap, idx) => (
            <CapabilityCard key={cap.id} cap={cap} idx={idx} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
