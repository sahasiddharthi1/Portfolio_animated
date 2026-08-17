import { useEffect, useRef } from "react";
import { playCropped, warmSound } from "./sound";

const SLIDE_SOUND = "/showcase/soundshelfstudio-ui-swipe-navigation-soft-523625.mp3";

export function usePageTurn() {
  const activeRef = useRef(0);
  const lastPlayRef = useRef(0);

  useEffect(() => {
    warmSound(SLIDE_SOUND);
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-page]")
    );
    if (sections.length === 0) return;

    const play = () => {
      const now = performance.now();
      if (now - lastPlayRef.current < 140) return;
      lastPlayRef.current = now;
      playCropped(SLIDE_SOUND, undefined, 0.6);
    };

    const update = () => {
      let active = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 0) {
          active = i;
        } else {
          break;
        }
      }
      if (active !== activeRef.current) {
        activeRef.current = active;
        play();
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
}
