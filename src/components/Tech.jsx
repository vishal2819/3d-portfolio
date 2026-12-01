import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const Tech = () => {
  return (
    <section id="expertise" className="relative">
      <motion.div
        className="max-w-4xl mx-auto px-4 py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading title="Expertise" number="03" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Backend & APIs", desc: "Node.js, Express, TypeScript, REST, GraphQL, microservices" },
            { title: "Frontend", desc: "React, Next.js, TypeScript, Tailwind, state management" },
            { title: "AI & ML", desc: "OpenAI API, LangChain, vector search, RAG, LLMs" },
            { title: "Cloud & DevOps", desc: "AWS, Docker, CI/CD, Kubernetes, serverless" },
            { title: "Data & Messaging", desc: "MongoDB, PostgreSQL, Redis, RabbitMQ, Kafka" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-[#12121A] border border-[#2A2A3A] rounded-lg p-6"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-text-primary font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-text-secondary text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Tech;