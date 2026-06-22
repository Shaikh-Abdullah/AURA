import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BRAND } from "../data/content";

const LETTERS = ["A", "U", "R", "A"];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const curtainTopRef = useRef<HTMLDivElement>(null);
  const curtainBottomRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.set(overlayRef.current, { autoAlpha: 1 });

      lettersRef.current.forEach((letter, i) => {
        if (!letter) return;
        tl.from(
          letter,
          {
            y: "120%",
            rotateX: -40,
            duration: 0.9,
            ease: "power4.out",
          },
          i * 0.12
        );
      });

      tl.from(
        lineRef.current,
        { scaleX: 0, duration: 1, ease: "power3.inOut", transformOrigin: "left center" },
        "-=0.3"
      );

      tl.from(
        taglineRef.current,
        { y: 12, opacity: 0, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      );

      tl.to(
        counter,
        {
          value: 100,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
            }
          },
        },
        "-=0.8"
      );

      tl.to(
        progressRef.current,
        { scaleX: 1, duration: 2.2, ease: "power2.inOut" },
        "-=2.2"
      );

      tl.to(
        [lettersRef.current, taglineRef.current, counterRef.current, lineRef.current],
        {
          y: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.04,
          ease: "power2.in",
        },
        "+=0.15"
      );

      tl.to(
        curtainTopRef.current,
        { yPercent: -100, duration: 1.1, ease: "power4.inOut" },
        "-=0.2"
      ).to(
        curtainBottomRef.current,
        { yPercent: 100, duration: 1.1, ease: "power4.inOut" },
        "<"
      );

      tl.to(
        overlayRef.current,
        { autoAlpha: 0, duration: 0.4, pointerEvents: "none" },
        "-=0.3"
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex flex-col">
        <div ref={curtainTopRef} className="h-1/2 bg-obsidian" />
        <div ref={curtainBottomRef} className="h-1/2 bg-obsidian" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex gap-3 overflow-hidden md:gap-5" aria-hidden="true">
          {LETTERS.map((letter, i) => (
            <span key={`${letter}-${i}`} className="overflow-hidden py-1">
              <span
                ref={(el) => {
                  lettersRef.current[i] = el;
                }}
                className="block font-serif text-5xl font-light tracking-aura text-platinum md:text-7xl"
                style={{ perspective: "600px" }}
              >
                {letter}
              </span>
            </span>
          ))}
        </div>

        <div
          ref={lineRef}
          className="my-8 h-px w-32 origin-left bg-champagne/60 md:w-48"
        />

        <p
          ref={taglineRef}
          className="mb-10 font-sans text-[10px] uppercase tracking-[0.35em] text-platinum-muted"
        >
          {BRAND.tagline}
        </p>

        <span
          ref={counterRef}
          className="font-sans text-2xl font-light tabular-nums tracking-[0.2em] text-champagne md:text-3xl"
        >
          000
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-champagne/10">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-champagne/50"
        />
      </div>
    </div>
  );
}
