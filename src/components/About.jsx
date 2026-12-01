/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/no-unescaped-entities */
import {Tilt} from 'react-tilt';
import {motion} from 'framer-motion';

import {styles} from '../styles';
import {services} from '../constants';
import {fadeIn, textVariant} from '../utils/motion';
import { SectionWrapper } from '../hoc'; 

const seoKeywords = [
  "AI cloud engineering",
  "Agentic model development",
  "Vector + document databases",
  "RAG pipelines",
  "Scalable MERN platforms",
  "AWS | Azure | GCP",
  "Supabase & MongoDB Atlas",
  "Bhilai Chhattisgarh tech talent",
  "AI consulting for startups"
];

const ServiceCard = ({index, title, icon}) => {
 return (
  <Tilt className ='xs:w-[250px] w-full'>
    <motion.div
    variants={fadeIn("right", "spring", 0.5 * index, .75)}
    className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
    <div
    options= {{
      max : 45,
      scale: 1,
      speed : 450
    }}
    className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex flex-col justify-evenly items-center'
    >
      <img src={icon} alt={title} className='w-16 h-16 object-contain' />
      <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
    </div>
    </motion.div>
  </Tilt>
  )

}

const About = () => {
  return (
    <>
    <motion.div variants ={textVariant()}>
    <p className={styles.sectionSubText}>Introduction</p>
    <h2 className={styles.sectionHeadText}>Overview</h2>
    </motion.div>

      <motion.p 
      variants ={fadeIn("", "", 0.1, 1)}
      className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm an AI-empowered CTO and full-stack developer from Bhilai, Chhattisgarh with 3+ years of experience building scalable MERN, React Native, and AWS solutions. My resume highlights hands-on delivery of AI cloud products, RAG pipelines, vector-search-ready databases, and agentic copilots that automate product operations for growth-stage startups. Leveraging GitHub Copilot, ChatGPT, and Claude, I accelerate shipping timelines by 200%, steward microservices serving 50k+ monthly requests, and keep latency low through DynamoDB, PostgreSQL, and Supabase optimizations.
      </motion.p>

      <motion.div
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-8 rounded-2xl border border-white/10 bg-black-100/60 p-6 shadow-lg backdrop-blur'
      >
        <p className='text-white text-lg font-semibold mb-4'>Search-ready focus areas</p>
        <p className='text-secondary text-sm mb-4'>Keywords recruiters and founders use for AI, cloud, and database roles in 2025.</p>
        <div className='flex flex-wrap gap-3' role='list' aria-label='SEO keywords covering AI and cloud skills'>
          {seoKeywords.map((keyword) => (
            <span
              key={keyword}
              role='listitem'
              className='rounded-full border border-[#915eff]/50 bg-[#915eff]/10 px-4 py-2 text-[13px] text-white'
            >
              {keyword}
            </span>
          ))}
        </div>
      </motion.div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {
          services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} /> 
          ))
        }
      </div>
    </>
  )
}

export default SectionWrapper(About, "about")