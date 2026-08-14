import { useState } from "react";
import BlackHole from "./BlackHole";
import VariableFontHoverByLetter from "./VariableFontHoverByLetter";
import { SectionEyebrow } from "./Experience";
import { projects } from "../data/content";

export default function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section id="projects" className="relative border-t border-mute/15 bg-ink px-6 py-24 md:px-10">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <BlackHole colors={["#aab4c4"]} trail={40} />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <SectionEyebrow index="0x06" label="Projects — a small cluster of nodes" />
        <p className="mt-4 max-w-2xl text-mute">
          Drag the ring to spin between nodes. Each one is a system built end-to-end — protocol, persistence, and the UI on top.
        </p>

        <div className="mt-10 max-w-2xl">
            <div className="flex flex-wrap gap-2">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActive(i)}
                  className="rounded-sm border px-3 py-1.5 font-mono text-xs transition"
                  style={{
                    borderColor: active === i ? p.color : "rgba(138,147,160,0.3)",
                    color: active === i ? p.color : "#8A93A0",
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div>
              <VariableFontHoverByLetter
                label={project.name}
                fromWeight={400}
                toWeight={900}
                fontSize={24}
                color="#ECEFF3"
                staggerDuration={30}
                staggerFrom="random"
              />
              <p className="mt-1" style={{ color: project.color }}>
                {project.tagline}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-mute">
                {project.points.map((pt, i) => (
                  <li key={i} className="flex gap-2">
                    <span style={{ color: project.color }}>▸</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-sm border border-mute/20 px-2 py-1 font-mono text-[11px] text-mute"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
