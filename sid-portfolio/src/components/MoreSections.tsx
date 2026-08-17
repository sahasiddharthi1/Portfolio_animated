import { useState } from "react";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiGo,
  SiPython,
  SiCplusplus,
  SiTailwindcss,
  SiGraphql,
  SiDocker,
  SiMysql,
  SiLangchain,
  SiGithub,
  SiRedux,
  SiExpress,
  SiGin,
  SiJest,
  SiOllama,
  SiPostman,
  SiLinux,
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa6";
import { SectionEyebrow } from "./Experience";
import TargetCursor from "./TargetCursor";
import LiquidEther from "./LiquidEther";
import MagicBento from "./MagicBento";
import LogoLoop from "./LogoLoop";
import { MusicPlayer } from "./MusicPlayer";
import type { LogoItem } from "./LogoLoop";
import amazonRagImage from "../assets/agents/amazon-rag.png";
import coverImage from "../assets/music/cover.jpg";
import { agentProjects, skills, education, certifications, profile } from "../data/content";

const MUSIC_SRC = "https://www.youtube.com/watch?v=v2-9rIL_f4w";

const TECH_LOGOS: LogoItem[] = [
  { node: <SiJavascript color="#F7DF1E" />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiTypescript color="#3178C6" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiPython color="#3776AB" />, title: "Python", href: "https://www.python.org" },
  { node: <SiGo color="#00ADD8" />, title: "Go", href: "https://go.dev" },
  { node: <SiCplusplus color="#00599C" />, title: "C++", href: "https://isocpp.org" },
  { node: <SiReact color="#61DAFB" />, title: "React", href: "https://react.dev" },
  { node: <SiRedux color="#764ABC" />, title: "Redux Toolkit", href: "https://redux-toolkit.js.org" },
  { node: <SiNodedotjs color="#5FA04E" />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress color="#ECEFF3" />, title: "Express", href: "https://expressjs.com" },
  { node: <SiTailwindcss color="#06B6D4" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiGraphql color="#E10098" />, title: "GraphQL", href: "https://graphql.org" },
  { node: <SiGin color="#4CE0D2" />, title: "Gin", href: "https://gin-gonic.com" },
  { node: <SiJest color="#C21325" />, title: "Jest", href: "https://jestjs.io" },
  { node: <FaAws color="#FF9900" />, title: "AWS Bedrock", href: "https://aws.amazon.com/bedrock/" },
  { node: <FaMicrosoft color="#0078D4" />, title: "Azure OpenAI", href: "https://azure.microsoft.com/en-us/products/ai-services/openai-service" },
  { node: <SiOllama color="#4CE0D2" />, title: "Ollama", href: "https://ollama.com" },
  { node: <SiLangchain color="#8A93A0" />, title: "LangGraph", href: "https://www.langchain.com" },
  { node: <SiDocker color="#2496ED" />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiMysql color="#4479A1" />, title: "MySQL", href: "https://www.mysql.com" },
  { node: <SiPostman color="#FF6C37" />, title: "Postman", href: "https://www.postman.com" },
  { node: <SiLinux color="#FCC624" />, title: "Linux", href: "https://www.linux.org" },
  { node: <SiGithub color="#ECEFF3" />, title: "GitHub", href: "https://github.com" },
];

export function TechMarquee() {
  return (
    <section data-page className="border-t border-mute/15 bg-ink" aria-label="Technology logos marquee">
      <div className="overflow-hidden py-7">
        <LogoLoop
          logos={TECH_LOGOS}
          speed={80}
          direction="left"
          logoHeight={36}
          gap={52}
          hoverSpeed={12}
          scaleOnHover
          fadeOut
          fadeOutColor="#0A0E13"
          ariaLabel="Technologies in my stack"
        />
      </div>
    </section>
  );
}

export function AgentProjects() {
  return (
    <section data-page className="border-t border-mute/15 bg-ink px-6 py-24 md:px-10">
      <SectionEyebrow index="0x07" label="AI agent builds" />
      <div className="mt-10">
        <MagicBento
            cards={agentProjects.map((a) => ({
              color: "#120F17",
              title: a.name,
              description: a.desc,
              label: a.label,
              image: a.name === "Amazon RAG Agent" ? amazonRagImage : undefined,
            }))}
            textAutoHide={false}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            glowColor="76, 224, 210"
            clickSound="/showcase/universfield-new-notification-040-493469.mp3"
          />
        </div>
    </section>
  );
}

export function Skills() {
  const entries = Object.entries(skills);
  const [overStack, setOverStack] = useState(false);
  return (
    <section
      id="skills"
      data-page
      className="relative border-t border-mute/15 bg-ink px-6 py-24 md:px-10"
      onMouseEnter={() => setOverStack(true)}
      onMouseLeave={() => setOverStack(false)}
    >
      {overStack && (
        <TargetCursor
          targetSelector=".cursor-target"
          spinDuration={2}
          hideDefaultCursor={true}
          parallaxOn={true}
          cursorColor="#ffffff"
          cursorColorOnTarget="#4CE0D2"
        />
      )}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B497CF"]}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          resolution={0.5}
        />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <SectionEyebrow index="0x08" label="Stack" />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {entries.map(([cat, list]) => (
            <div key={cat}>
              <p className="font-mono text-xs uppercase tracking-widest text-signal">{cat}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {list.map((s) => (
                  <span
                    key={s}
                    className="cursor-target rounded-sm border border-mute/20 bg-ink/60 px-2.5 py-1 font-mono text-[11px] text-paper/90"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationFooter() {
  return (
    <section
      id="contact"
      data-page
      className="relative overflow-hidden border-t border-mute/15 bg-ink px-6 py-24 md:px-10"
    >
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-[-12rem] bottom-[-14rem] h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute right-[-4rem] top-[38%] hidden -translate-y-1/2 scale-[0.45] sm:right-[-6rem] sm:scale-75 md:right-[-4rem] md:block md:scale-90 xl:right-[-2rem] xl:scale-100">
        <MusicPlayer src={MUSIC_SRC} coverArt={coverImage} />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
          <div>
            <SectionEyebrow index="0x09" label="Education" />
            <h4 className="mt-6 font-mono text-lg font-semibold text-paper">{education.degree}</h4>
            <p className="mt-1 text-mute">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-mute">{education.period}</p>
            <p className="mt-3 text-sm text-mute">{education.coursework}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c} className="rounded-sm border border-mute/20 px-2.5 py-1 font-mono text-[11px] text-mute">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <SectionEyebrow index="0x0A" label="Get in touch" />
            <h4 className="mt-6 font-mono text-2xl font-bold text-paper">
              Building something that needs a systems-minded full-stack engineer?
            </h4>
            <div className="mt-6 space-y-2 font-mono text-sm">
              <a href={`mailto:${profile.email}`} className="block text-signal hover:underline">
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="block text-mute hover:text-paper">
                {profile.phone}
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="block text-mute hover:text-paper">
                github.com/sahasiddharthi1
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="block text-mute hover:text-paper">
                linkedin.com/in/siddharthi-saha-269280259
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-center md:hidden">
          <MusicPlayer src={MUSIC_SRC} coverArt={coverImage} />
        </div>

        <p className="mt-20 border-t border-mute/15 pt-6 font-mono text-[11px] text-mute">
          {profile.name} — {profile.site} — built with React, GSAP, and a bit too much appreciation for distributed systems.
        </p>
      </div>
    </section>
  );
}
