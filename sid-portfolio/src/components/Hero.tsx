import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidHover from "./LiquidHover";
import { NewsletterBookshelf } from "./NewsletterBookshelf";
import { profile, stats, achievements } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blockEls = blocksRef.current?.querySelectorAll<HTMLDivElement>("[data-block]");
      if (blockEls && blockEls.length) {
        blockEls.forEach((el, i) => {
          const depth = [0.15, 0.32, 0.5, 0.7][i % 4];
          gsap.fromTo(
            el,
            { yPercent: 40 + i * 6, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top top",
                end: "+=90%",
                scrub: 0.4,
              },
            }
          );
          gsap.to(el, {
            yPercent: -depth * 30,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={rootRef} data-page className="relative min-h-[100svh] overflow-hidden bg-ink">
      {/* Full-bleed liquid distortion photo, desktop full-screen */}
      <div className="absolute inset-0">
        <LiquidHover imageSrc="/hero-photo.png" resolution={11} cursorSize={110} intensity={38} />
      </div>

      {/* Legibility gradient over the photo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/35 to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#ECEFF3 1px, transparent 1px), linear-gradient(90deg, #ECEFF3 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/*
        This wrapper spans the full hero height so the content can be bottom-aligned,
        but it must NOT capture pointer events itself — otherwise its invisible box
        blocks mouse-move from ever reaching the canvas underneath. Only the actual
        content block (re-enabled below) should be interactive/opaque to the pointer.
      */}
      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-0 pt-32 md:px-10">
        <div className="pointer-events-auto">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-signal">
            block #001 — {profile.location}
          </p>
          <h1 className="font-mono-tight font-mono text-[13vw] font-extrabold leading-[0.92] text-paper sm:text-6xl md:text-7xl">
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-mute">{profile.name.split(" ")[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80 md:text-xl">{profile.tagline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-sm border border-signal/60 bg-signal px-4 py-3 font-mono text-xs font-semibold text-ink transition hover:bg-transparent hover:text-signal sm:px-6 sm:text-sm"
            >
              Get in touch
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-paper/30 px-4 py-3 font-mono text-xs text-paper transition hover:border-paper sm:px-6 sm:text-sm"
            >
              github.com/sahasiddharthi1 ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-paper/30 px-4 py-3 font-mono text-xs text-paper transition hover:border-paper sm:px-6 sm:text-sm"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1JAvFxh3Wo7Sk2DdbJqyQ-QV4rQJnclxt"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-signal bg-signal px-4 py-3 font-mono text-xs font-semibold text-ink transition hover:bg-transparent hover:text-signal sm:px-6 sm:text-sm"
            >
              Resume — Agent
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1X1M-ip6ksGR9HXUVHZHjWgQ_Vk7MbQPe"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-signal bg-signal px-4 py-3 font-mono text-xs font-semibold text-ink transition hover:bg-transparent hover:text-signal sm:px-6 sm:text-sm"
            >
              Resume — Fullstack
            </a>
          </div>
          <span className="mt-4 block font-mono text-xs font-bold uppercase tracking-widest text-paper/75">
            move your cursor across the page — hover to distort
          </span>

          <div ref={blocksRef} data-block className="mt-56">
            <NewsletterBookshelf
              items={[
                ...stats.map((s) => ({
                  id: s.hash,
                  title: s.label,
                  value: s.value,
                  date: s.hash,
                })),
                ...achievements.map((a) => ({
                  id: a.hash,
                  title: a.label,
                  value: a.value,
                  date: a.hash,
                })),
              ]}
              height={460}
              brand="SAHA"
              className="rounded-sm border border-mute/20 bg-ink/60"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
