import { profile } from "../constants";
import { SECTIONS } from "../constants/design-tokens";
import { ArrowUpRight, GitBranch, Link2 } from "lucide-react";

const FOOTER_LINES = [
  "Designed & built by hand.",
  "No AI-generated content. No lorem ipsum.",
  "Last updated December 2026.",
];

const Footer = () => {
  return (
    <footer className="border-t border-border-subtle py-section-narrow">
      <div className="max-w-viewport mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
          {/* Left — identity */}
          <div>
            <p className="font-display font-extrabold text-display-md leading-tight text-paper mb-6">
              Let&apos;s build<br />
              something{" "}
              <span className="text-accent">great</span>
              <br />
              together.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center text-text-muted hover:text-paper hover:border-border-default transition-colors"
                aria-label="GitHub"
              >
                <GitBranch className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center text-text-muted hover:text-paper hover:border-border-default transition-colors"
                aria-label="LinkedIn"
              >
                <Link2 className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 transition-colors"
                aria-label="Email"
              >
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right — quick nav + status */}
          <div className="flex flex-col sm:items-end justify-between gap-6">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2">
                {SECTIONS.filter((s) => s.id !== "top").map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                      className="font-mono text-caption text-text-muted hover:text-accent transition-colors"
                    >
                      <span className="text-text-muted/40 mr-2">{s.number}</span>
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="text-right">
              <p className="font-mono text-caption text-text-muted/50">{FOOTER_LINES[0]}</p>
              <p className="font-mono text-caption text-text-muted/30 mt-1">{FOOTER_LINES[1]}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-border-subtle/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-caption text-text-muted/40">
          <span>© {new Date().getFullYear()} Vishal Ramteke. All rights reserved.</span>
          <span className="font-mono">Bhilai, Chhattisgarh, India · IN-CT</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
