import { useEffect, useState } from "react";
import { experience } from "../data/content";
import GridScan from "./GridScan";
import Lanyard from "./Lanyard";
import idTag from "../assets/lanyard/id-tag.jpg";

function isMacDesktop() {
  if (typeof navigator === "undefined") return false;
  return (
    /Mac|MacIntel/i.test(navigator.platform || "") &&
    (navigator.maxTouchPoints ?? 0) === 0
  );
}

export default function Experience() {
  const [hideLanyard, setHideLanyard] = useState(false);

  useEffect(() => {
    setHideLanyard(isMacDesktop());
  }, []);

  return (
    <section id="experience" data-page className="relative border-t border-mute/15 bg-ink px-6 py-24 md:px-10">
      <div className="absolute inset-0">
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#2F293A"
          gridScale={0.1}
          scanColor="#9fa7ff"
          scanOpacity={0.4}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
          lineJitter={0.1}
          scanGlow={0.5}
          scanSoftness={2}
          enableWebcam={false}
          showPreview={false}
        />
      </div>
      {!hideLanyard && (
        <div className="lanyard-holder absolute -left-48 top-0 z-10 hidden h-[720px] w-[calc(100%-3rem)] max-w-[760px] md:-left-80 md:block md:max-w-[920px]">
          <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={idTag} />
        </div>
      )}
      <div className="relative z-20 mx-auto max-w-6xl">
        <SectionEyebrow index="0x05" label="Experience" />
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.6fr]">
          <div>
            <h3 className="font-mono text-2xl font-bold text-paper">{experience.title}</h3>
            <p className="mt-2 text-signal">{experience.company}</p>
            <p className="mt-1 font-mono text-xs text-mute">{experience.period}</p>
            <p className="font-mono text-xs text-mute">{experience.location}</p>
          </div>
          <ul className="space-y-4 border-l border-mute/20 pl-6">
            {experience.points.map((pt, i) => (
              <li key={i} className="relative text-mute">
                <span className="absolute -left-[27px] top-2 h-2 w-2 rounded-full bg-signal" />
                <p className="text-paper/90">{pt}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
      <span className="text-signal">{index}</span>
      <span className="h-px flex-1 max-w-[40px] bg-mute/30" />
      <span>{label}</span>
    </div>
  );
}
