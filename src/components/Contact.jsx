import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Mail, Phone, Link2, GitFork } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { contactLinks, RESUME_URL } from '../constants';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, sent, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxC-sKtBJWqhxtuGnV2fiX4pKedfCQ7tlviqwzmC135q6BG3JF_Pb1XwH8ESsHEQ2wb/exec', {
        method: 'POST',
        body: new FormData(e.target),
      });
      if (response.ok) {
        setStatus('sent');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const linkMeta = {
    Email: { icon: <Mail className="h-4 w-4" />, label: 'Send email' },
    Phone: { icon: <Phone className="h-4 w-4" />, label: 'Call phone' },
    LinkedIn: { icon: <Link2 className="h-4 w-4" />, label: 'Open LinkedIn' },
    GitHub: { icon: <GitFork className="h-4 w-4" />, label: 'Open GitHub' },
  };

  return (
    <section id="contact" className="relative py-section">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading title="Contact" number="05" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-display-md text-paper mb-6">
              Let&apos;s build something together.
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              Based in Bhilai, Chhattisgarh. Open to contract work and full-time roles across India, APAC, and remote US teams.
            </p>

            <div className="space-y-3 mb-8">
              {contactLinks.map((link) => {
                const meta = linkMeta[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 group p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors"
                    aria-label={meta?.label}
                  >
                    <span className="w-8 h-8 rounded bg-border-subtle flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors flex-shrink-0">
                      {meta?.icon}
                    </span>
                    <span className="text-text-secondary group-hover:text-paper transition-colors text-sm">{link.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-text-muted ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </a>
                );
              })}
            </div>

            <a
              href={RESUME_URL}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-ink font-bold rounded-lg hover:bg-accent-hover transition-colors min-h-[44px]"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="Name"
                  required
                  autoComplete="name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-border-subtle/30 border border-border-strong rounded-lg px-4 py-3 text-paper placeholder-text-muted focus:border-accent focus:outline-none transition-colors min-h-[44px]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="Email"
                  required
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-border-subtle/30 border border-border-strong rounded-lg px-4 py-3 text-paper placeholder-text-muted focus:border-accent focus:outline-none transition-colors min-h-[44px]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="Message"
                  rows={5}
                  required
                  autoComplete="off"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-border-subtle/30 border border-border-strong rounded-lg px-4 py-3 text-paper placeholder-text-muted focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 bg-accent text-ink font-bold rounded-lg hover:bg-accent-hover disabled:opacity-50 transition-colors min-h-[44px]"
              >
                {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent!' : status === 'error' ? 'Error — try again' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
