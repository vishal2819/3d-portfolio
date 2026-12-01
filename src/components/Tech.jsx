import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const TECH = [
  { title: "Backend & APIs", desc: "Node.js, Express, TypeScript, REST, GraphQL, microservices" },
  { title: "Frontend", desc: "React, Next.js, TypeScript, Tailwind, state management" },
  { title: "AI & ML", desc: "OpenAI API, LangChain, vector search, RAG, LLMs" },
  { title: "Cloud & DevOps", desc: "AWS, Docker, CI/CD, Kubernetes, serverless" },
  { title: "Data & Messaging", desc: "MongoDB, PostgreSQL, Redis, RabbitMQ, Kafka" },
];

const TECH_ACCENT = ["bg-accent/8 text-accent border-accent/20", "bg-amber-400/8 text-amber-400 border-amber-400/20", "bg-sky-400/8 text-sky-400 border-sky-400/20", "bg-violet-400/8 text-violet-400 border-violet-400/20", "bg-emerald-400/8 text-emerald-400 border-emerald-400/20"];
const HOVER_BORDER = ["hover:border-accent/40", "hover:border-amber-400/40", "hover:border-sky-400/40", "hover:border-violet-400/40", "hover:border-emerald-400/40"];

const Tech = () => {
  return (
    <section id="expertise" className="relative py-section">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading title="Expertise" number="03" />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {TECH.map((item, idx) => (
            <motion.div
              key={item.title}
              className={`rounded-2xl border bg-[#12121A]/60 backdrop-blur-sm p-6 ${HOVER_BORDER[idx]}`}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border mb-4 ${TECH_ACCENT[idx]}`}>
                <span className="font-display font-bold text-sm">{idx + 1}</span>
              </div>
              <h3 className="text-paper font-bold text-base mb-2">{item.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Tech;
