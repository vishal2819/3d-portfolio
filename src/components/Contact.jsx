/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react'

import CodingIllustrations from './CodingIllustrations';
import { SectionWrapper } from '../hoc';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { slideIn } from '../utils/motion';
import { styles } from '../styles';
import { RESUME_URL } from '../utils/constants';

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    Name: '',
    Email: '',
    Message: '',
  })

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxC-sKtBJWqhxtuGnV2fiX4pKedfCQ7tlviqwzmC135q6BG3JF_Pb1XwH8ESsHEQ2wb/exec', {
        method: 'POST',
        body: new FormData(e.target), // Using FormData to collect form data
      });
      
      if (response.ok) {
        console.log('Email sent');
        setForm({
          Name: '',
          Email: '',
          Message: '',
        });
      } else {
        const textResponse = await response.text(); // Parse response as text
        console.log(textResponse); // Log the text response
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className='xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden'>
      <motion.div variants={slideIn('left', "tween", 0.2, 1)} className="flex-[0.75] bg-black-100 p-8 rounded-2xl">
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>
        <div className="mt-4 mb-6">
          <a
            href={RESUME_URL}
            download="Vishal_Ramteke_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#915eff] hover:bg-[#7c4dff] text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Resume
          </a>
        </div>
        <p className="text-secondary text-sm leading-relaxed">
          Based in Bhilai, Chhattisgarh and collaborating globally on AI cloud, database, and agentic model initiatives.
          I partner with CTOs, founders, and talent teams to design scalable data platforms, automate workflows, and ship production-ready copilots.
        </p>
        <ul className="mt-4 space-y-2 text-white/80 text-sm" aria-label="AI cloud consulting services">
          <li className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-[#915eff]" />
            AI cloud roadmaps across AWS, Azure, and GCP with secure data engineering.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-[#915eff]" />
            Agentic app development using RAG pipelines, vector databases, and workflow orchestration.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-[#915eff]" />
            Fractional CTO engagements for startups needing AI-driven product leadership.
          </li>
        </ul>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type="text"
              name="Name"
              value={form.Name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows="7"
              name="Message"
              value={form.Message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <button
            type="submit"
            className="bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>
      <motion.div variants={slideIn('right', "tween", 0.2, 1)} className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]">
        <CodingIllustrations />
      </motion.div>
    </div>
  )
}

export default SectionWrapper(Contact, "contact");