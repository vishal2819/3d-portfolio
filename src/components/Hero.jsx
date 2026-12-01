/* eslint-disable react/no-unescaped-entities */
// import { ComputersCanvas } from "./canvas";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { RESUME_URL } from "../utils/constants";
import TypingAnimation from "./TypingAnimation";

const heroFocusAreas = [
  "Agentic AI copilots for product teams",
  "Cloud + database engineering across AWS, Azure, Supabase",
  "Bhilai, Chhattisgarh based CTO for remote-first startups"
];

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto bg-gradient-to-br from-primary via-black-100 to-black-200">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center     items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <motion.h1 
            className={`${styles.heroHeadText} text-white`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm <span className="text-[#915eff]">Vishal</span>
          </motion.h1>
          
          <div className={`${styles.heroSubText} mt-2 text-white-100 min-h-[80px] flex items-center`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row sm:items-center gap-2"
            >
              <span>I'm a</span>
              <TypingAnimation
                texts={[
                  "Full Stack Developer",
                  "CTO & Tech Leader", 
                  "AI/ML Engineer",
                  "React Native Developer",
                  "Platform Engineer"
                ]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseTime={2500}
                className="text-[#915eff] font-bold"
                cursorClassName="text-[#915eff]"
              />
            </motion.div>
          </div>
          
          <motion.p 
            className={`${styles.heroSubText} mt-4 text-white-100 text-sm opacity-90`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Bhilai (Chhattisgarh) based AI cloud developer delivering generative apps, agentic models, and database-driven platforms for venture-backed teams across India, APAC, and remote US startups.
          </motion.p>
          <motion.ul
            className="mt-4 grid gap-2 text-[14px] text-white-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            aria-label="Core AI cloud skills and focus areas"
          >
            {heroFocusAreas.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#915eff]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div 
            className="mt-6 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            <a
              href={RESUME_URL}
              download="Vishal_Ramteke_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#915eff] hover:bg-[#7c4dff] text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              className="border-2 border-[#915eff] text-[#915eff] hover:bg-[#915eff] hover:text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center w-full sm:w-auto"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </div>
      {/* <ComputersCanvas /> */}

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
          <a href="#about">
            <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
              <motion.div
              animate = 
                {{
                y : [0,24,0]
                }}
                transition = {{
                  duration : 1.5,
                  repeat : Infinity,
                  repeatType : "loop",
                }}
                className = "w-3 h-3 rounded-full bg-secondary mb-1"
               />
            </div>
          </a>
        </div>

    </section>
  );
};

export default Hero;
