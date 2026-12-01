import { motion } from "motion/react";
import { useState } from 'react';
import { ArrowUpRight, Mail, Phone, Link2, GitFork, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { contactLinks, RESUME_URL, profile } from '../constants';
import { FlickeringGrid } from './magicui/flickering-grid';
import { GlareHover } from './magicui/index';

const STATUS = [
  { label: "Open to work", available: true },
  { label: "Based in Bhilai", remote: true },
  { label: "Avg response: ~2hrs", fast: true },
];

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

  return (
    <section id="contact" className="relative py-section overflow-hidden">
      <FlickeringGrid
        squareSize={3}
        gridGap={5}
        color="rgba(168,255,46,0.08)"
        maxOpacity={0.2}
        className="pointer-events-none"
      />

      <div className="max-w-viewport mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading title="Contact" number="06" />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 mt-12">
          {/* Left — identity panel */}
          <div className="space-y-8">
            <div>
              <p className="font-mono text-caption text-text-muted uppercase tracking-widest mb-4">Let&apos;s talk</p>
              <h2 className="font-display font-bold text-display-md md:text-display-lg leading-tight text-paper mb-6">
                Have a project<br />
                that needs to{" "}
                <span className="text-accent">scale?</span>
              </h2>
              <p className="text-text-secondary text-body leading-relaxed max-w-md">
                Whether it&apos;s a production incident, a new platform architecture, or an AI integration — I&apos;m happy to chat. Best reached via email or LinkedIn.
              </p>
            </div>

            {/* Status badges */}
            <div className="flex flex-wrap gap-3">
              {STATUS.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-caption font-mono"
                  style={{
                    borderColor: s.available ? "rgba(168,255,46,0.3)" : "rgba(107,105,107,0.3)",
                    backgroundColor: s.available ? "rgba(168,255,46,0.06)" : "rgba(107,105,107,0.06)",
                    color: s.available ? "#A8FF2E" : "#6B696B",
                  }}
                >
                  {s.available && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                  {s.label}
                </span>
              ))}
            </div>

            {/* Direct links */}
            <GlareHover className="rounded-2xl border border-border-subtle bg-ink-elevated/50 p-6 space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 py-2 group"
                >
                  <span className="w-9 h-9 rounded-lg bg-ink border border-border-subtle flex items-center justify-center text-text-muted group-hover:text-accent group-hover:border-accent/30 transition-colors shrink-0">
                    {link.label === "Email" && <Mail className="h-4 w-4" />}
                    {link.label === "Phone" && <Phone className="h-4 w-4" />}
                    {link.label === "LinkedIn" && <Link2 className="h-4 w-4" />}
                    {link.label === "GitHub" && <GitFork className="h-4 w-4" />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-caption text-text-muted uppercase tracking-wide">{link.label}</p>
                    <p className="text-paper text-sm truncate">{link.value}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              ))}
            </GlareHover>

            {/* Resume */}
            <a
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-accent/30 text-accent hover:bg-accent/10 transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a2 2 0 011.414.586l.172.172a2 2 0 001.414.586h2.25A2 2 0 0122 12v2a2 2 0 01-2 2z" /></svg>
              Download CV ({profile.name.split(" ")[0]}.pdf)
            </a>
          </div>

          {/* Right — form */}
          <div>
            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-accent/30 bg-accent/5 p-10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-display font-bold text-2xl text-paper mb-2">Message received</h3>
                <p className="text-text-secondary">Thanks for reaching out. I&apos;ll get back to you within a day.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 font-mono text-sm text-accent hover:underline"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <GlareHover className="rounded-2xl border border-border-subtle bg-ink-elevated/60 p-8">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="name" className="block font-mono text-caption text-text-muted uppercase tracking-wide mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full bg-ink border border-border-subtle rounded-xl px-4 py-3 text-paper text-sm placeholder:text-text-muted/40 focus:border-accent/50 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-caption text-text-muted uppercase tracking-wide mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full bg-ink border border-border-subtle rounded-xl px-4 py-3 text-paper text-sm placeholder:text-text-muted/40 focus:border-accent/50 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block font-mono text-caption text-text-muted uppercase tracking-wide mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                      placeholder="Tell me about your project..."
                      className="w-full bg-ink border border-border-subtle rounded-xl px-4 py-3 text-paper text-sm placeholder:text-text-muted/40 focus:border-accent/50 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>Send failed — please try again or email directly.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-ink font-semibold text-sm rounded-xl hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </GlareHover>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
