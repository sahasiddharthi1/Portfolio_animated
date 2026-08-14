import RoundCarousel from "./RoundCarousel";
import GooeyScroll from "./GooeyScroll";

const showcaseImages = [
  { src: "/showcase/ledgerforge-mining.png" },
  { src: "/showcase/ledgerforge-architecture.png" },
  { src: "/showcase/caroudeal-agent.png" },
  { src: "/showcase/gokafka-testui.png" },
  { src: "/showcase/product-assistant.png" },
];

export default function Showcase() {
  return (
    <section className="relative overflow-hidden border-t border-ink/10 bg-paper py-20">
      {/* Gooey blob that develops as you scroll through the section */}
      <GooeyScroll
        colWidth={0.7}
        speed={0.2}
        scale={0.25}
        seed={0.231}
        color={[0.0, 0.0, 0.502]}
      />

      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-paper">
            <span className="text-[#0A7CFF]">{`0x05.1`}</span>
            <span className="h-px flex-1 max-w-[40px] bg-paper/30" />
            <span>From the terminal — live screens</span>
          </div>
          <p className="mt-4 max-w-2xl text-paper">
            Real UI from the projects below: mining dashboards, chain architecture, broker consoles, and agent chat — not mockups.
          </p>
        </div>

        {/* Full desktop width, moderate (not full-screen) height */}
        <div className="mt-10 h-[300px] w-full sm:h-[340px] md:h-[380px]">
          <RoundCarousel
            images={showcaseImages}
            imageWidth={280}
            imageHeight={280}
            spacing={7}
            speed={4}
            tilt={-5}
            cornerRadius={14}
          />
        </div>
      </div>
    </section>
  );
}
