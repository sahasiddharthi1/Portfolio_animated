import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./NavPillLink.css";

interface NavPillLinkProps {
  href: string;
  label: string;
  ease?: string;
  baseColor?: string;
  pillTextColor?: string;
  hoveredTextColor?: string;
}

export default function NavPillLink({
  href,
  label,
  ease = "power3.easeOut",
  baseColor = "#ECEFF3",
  pillTextColor = "#8A93A0",
  hoveredTextColor = "#0A0E13",
}: NavPillLinkProps) {
  const circleRef = useRef<HTMLSpanElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const linkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;

    const layout = () => {
      const circle = circleRef.current;
      if (!circle || !link) return;

      const rect = link.getBoundingClientRect();
      const { width: w, height: h } = rect;
      const R = ((w * w) / 4 + h * h) / (2 * h);
      const D = Math.ceil(2 * R) + 2;
      const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
      const originY = D - delta;

      circle.style.width = `${D}px`;
      circle.style.height = `${D}px`;
      circle.style.bottom = `-${delta}px`;

      gsap.set(circle, {
        xPercent: -50,
        scale: 0,
        transformOrigin: `50% ${originY}px`,
      });

      const label = link.querySelector(".nav-label");
      const hover = link.querySelector(".nav-label-hover");

      if (label) gsap.set(label, { y: 0 });
      if (hover) gsap.set(hover, { y: h + 12, opacity: 0 });

      tlRef.current?.kill();
      const tl = gsap.timeline({ paused: true });

      tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: "auto" }, 0);

      if (label) {
        tl.to(label, { y: -(h + 8), duration: 2, ease, overwrite: "auto" }, 0);
      }

      if (hover) {
        gsap.set(hover, { y: Math.ceil(h + 100), opacity: 0 });
        tl.to(hover, { y: 0, opacity: 1, duration: 2, ease, overwrite: "auto" }, 0);
      }

      tlRef.current = tl;
    };

    layout();

    const onResize = () => layout();
    window.addEventListener("resize", onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    return () => {
      window.removeEventListener("resize", onResize);
      tlRef.current?.kill();
      activeTweenRef.current?.kill();
    };
  }, [ease]);

  const handleEnter = () => {
    const tl = tlRef.current;
    if (!tl) return;
    activeTweenRef.current?.kill();
    activeTweenRef.current = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    const tl = tlRef.current;
    if (!tl) return;
    activeTweenRef.current?.kill();
    activeTweenRef.current = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: "auto",
    });
  };

  const cssVars = {
    "--base": baseColor,
    "--hover-text": hoveredTextColor,
    "--pill-text": pillTextColor,
  } as React.CSSProperties;

  return (
    <a
      ref={linkRef}
      href={href}
      className="nav-pill-link transition hover:text-paper"
      style={cssVars}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span className="nav-hover-circle" aria-hidden="true" ref={circleRef} />
      <span className="nav-label-stack">
        <span className="nav-label">{label}</span>
        <span className="nav-label-hover" aria-hidden="true">
          {label}
        </span>
      </span>
    </a>
  );
}