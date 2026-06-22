import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARQUEE_TEXT } from "../data/content";
import { useIsLoaded } from "../context/LoadingContext";

gsap.registerPlugin(ScrollTrigger);

const REPEAT_COUNT = 6;

function MarqueeTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {Array.from({ length: REPEAT_COUNT }).map((_, i) => (
        <span
          key={i}
          className="mx-8 flex shrink-0 items-center gap-8 whitespace-nowrap font-serif text-4xl font-light uppercase tracking-[0.2em] text-platinum/90 md:text-6xl lg:text-7xl"
        >
          {MARQUEE_TEXT}
          <span className="inline-block h-2 w-2 rotate-45 border border-champagne/50" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const isLoaded = useIsLoaded();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      gsap.from(sectionRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      gsap.to(trackRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 28,
        repeat: -1,
        force3D: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-champagne/10 py-10 md:py-14"
      aria-label="Brand marquee"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-obsidian to-transparent" />

      <div
        ref={trackRef}
        className="flex will-change-transform"
        style={{ transform: "translate3d(0,0,0)" }}
      >
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
      </div>
    </section>
  );
}
