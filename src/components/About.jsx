import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const About = () => {
  return (
    <section id="about" className="py-section">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <SectionHeading title="About" number="01" />
        <motion.p
          className="text-body-lg md:text-xl leading-relaxed text-text-secondary max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I'm Vishal Ramteke, a senior full-stack AI engineer with 5+ years of experience building production-grade systems. 
          Based in Bhilai, Chhattisgarh, I specialize in backend architecture, cloud infrastructure on AWS, and integrating 
          AI/ML capabilities into scalable products. My work spans monolith-to-microservices migrations, event-driven 
          architectures with RabbitMQ and Kafka, and zero-downtime releases on Kubernetes.
        </motion.p>
        
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { label: "Years Experience", value: "5+" },
            { label: "Monthly Requests", value: "50k+" },
            { label: "Uptime", value: "99.9%" },
            { label: "Active Users", value: "10k+" },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-accent pl-4">
              <div className="text-display-md font-display font-bold text-paper">{stat.value}</div>
              <div className="font-mono text-xs uppercase tracking-widest text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
