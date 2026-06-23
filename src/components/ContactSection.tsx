import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children ?? [], {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(phoneRef.current, {
        scrollTrigger: {
          trigger: phoneRef.current,
          start: "top 85%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="scroll-mt-28 border-t border-champagne/10 px-6 py-28 md:scroll-mt-32 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div ref={contentRef}>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.3em] text-champagne">
              {CONTACT.eyebrow}
            </p>
            <h2 className="mb-8 font-serif text-4xl font-light text-platinum md:text-5xl">
              {CONTACT.title}
            </h2>
            <p className="max-w-lg font-sans text-sm font-light leading-[1.9] text-platinum-muted md:text-base">
              {CONTACT.description}
            </p>
          </div>

          <div
            ref={phoneRef}
            className="flex flex-col items-start justify-center border border-champagne/20 bg-obsidian/40 p-10 backdrop-blur-glass md:p-14"
          >
            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.3em] text-platinum-muted">
              {CONTACT.bookingLabel}
            </p>
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="font-serif text-4xl font-light tracking-wide text-champagne transition-colors duration-300 hover:text-platinum md:text-5xl"
            >
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="mt-2 font-sans text-sm font-light tabular-nums text-platinum-muted transition-colors duration-300 hover:text-platinum"
            >
              800 784 835433
            </a>
            <a
              href="#contact"
              className="group relative mt-10 overflow-hidden border border-champagne/40 px-8 py-3.5 font-sans text-[11px] font-medium uppercase tracking-editorial text-platinum"
            >
              <span className="absolute inset-0 -translate-x-full bg-champagne/10 transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative z-10">Book Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
