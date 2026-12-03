import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks, RESUME_URL } from "../constants";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Active section tracking via intersection observer
function useActiveSection(ids) {
  const [active, setActive] = useState("top");

  useState(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.intersectionRatio - b.intersectionRatio);
        if (visible.length > 0) setActive(visible[visible.length - 1].target.id);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-80px 0px -40% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  });

  return active;
}

const SECTION_IDS = ["top", "about", "work", "expertise", "experience", "approach", "contact"];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const handleNav = (id) => {
    setMobileOpen(false);
    scrollTo(id);
  };

  return (
    <motion.nav
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-ink/90 backdrop-blur-md border-b border-border-subtle/60"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Progress bar */}
      <ScrollProgress />

      <div className="max-w-viewport mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16 flex-wrap md:nowrap gap-4">
          {/* Logo */}
          <button
            onClick={() => handleNav("top")}
            className="font-display font-bold text-lg text-paper hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            aria-label="Go to top"
          >
            vishal<span className="text-accent">.</span>ramteke
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-2 md:gap-3">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`relative px-2 md:px-3 py-2 text-xs md:text-sm font-mono transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive ? "text-accent" : "text-text-muted hover:text-paper"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-x-1 -bottom-px h-px bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            <a
              href={RESUME_URL}
              download
              className="ml-2 md:ml-4 inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl bg-accent/10 border border-accent/30 text-accent text-xs md:text-sm font-medium hover:bg-accent/20 transition-colors"
            >
              CV
              <ChevronDown className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-lg border border-border-subtle flex items-center justify-center text-text-muted hover:text-paper transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link, i) => {
                const isActive = active === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-mono transition-colors ${
                      isActive
                        ? "text-accent bg-accent/5"
                        : "text-text-secondary hover:text-paper hover:bg-ink-elevated"
                    }`}
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <span className="text-text-muted mr-3">{link.number}</span>
                    {link.label}
                  </button>
                );
              })}
              <a
                href={RESUME_URL}
                download
                className="mt-3 flex items-center gap-2 px-4 py-3 rounded-xl border border-border-subtle text-sm font-mono text-text-muted hover:text-accent hover:border-accent/30 transition-colors"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useState(() => {
    const update = () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(dh > 0 ? Math.min(st / dh, 1) : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  });

  return (
    <div className="h-px bg-border-subtle/40 w-full">
      <motion.div
        className="h-full bg-accent"
        style={{ width: `${progress * 100}%` }}
        transition={{ type: "tween", duration: 0.1 }}
      />
    </div>
  );
}

export default Navbar;
