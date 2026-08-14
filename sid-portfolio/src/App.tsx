import { useState } from "react";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Showcase from "./components/Showcase";
import Projects from "./components/Projects";
import { AgentProjects, Skills, TechMarquee, EducationFooter } from "./components/MoreSections";
import SystemStatus from "./components/SystemStatus";
import NavPillLink from "./components/NavPillLink";
import { usePageTurn } from "./lib/usePageTurn";

function Nav() {
  const links = [
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Stack" },
    { href: "#contact", label: "Contact" },
  ];
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-mute/15 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#" className="font-mono text-sm font-bold text-paper">
          siddharthi<span className="text-signal">.dev</span>
        </a>
        <div className="hidden gap-6 font-mono text-xs uppercase tracking-widest text-mute md:flex">
          {links.map((l) => (
            <NavPillLink key={l.href} href={l.href} label={l.label} />
          ))}
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-sm border border-mute/30 md:hidden"
        >
          <span className={`h-0.5 w-5 bg-paper transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-paper transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="border-t border-mute/15 bg-ink/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-2.5 font-mono text-xs uppercase tracking-widest text-mute transition hover:bg-panel hover:text-paper"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  usePageTurn();
  return (
    <div className="bg-ink font-sans text-paper">
      <Nav />
      <Hero />
      <Experience />
      <Showcase />
      <Projects />
      <AgentProjects />
      <TechMarquee />
      <Skills />
      <SystemStatus />
      <EducationFooter />
    </div>
  );
}
