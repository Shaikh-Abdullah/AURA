import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Heritage() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
          y: -80,
          ease: "none",
        });
      }

      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
          },
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        });
      }

      if (quoteRef.current) {
        gsap.from(quoteRef.current, {
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 88%",
          },
          clipPath: "inset(0 100% 0 0)",
          duration: 1.4,
          ease: "power3.inOut",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="scroll-mt-28 overflow-hidden px-6 py-28 md:scroll-mt-32 md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-0">
        <div
          ref={contentRef}
          className="order-2 lg:order-1 lg:col-span-5 lg:pr-16 xl:pr-24"
        >
          <p className="mb-6 font-sans text-[10px] uppercase tracking-[0.3em] text-champagne">
            {ABOUT.eyebrow}
          </p>
          <h2 className="mb-8 font-serif text-4xl font-light leading-[1.15] text-platinum md:text-5xl lg:text-[3.25rem]">
            {ABOUT.title}
            <br />
            <span className="italic">{ABOUT.titleAccent}</span>
          </h2>
          <div className="space-y-6 font-sans text-sm font-light leading-[1.9] text-platinum-muted md:text-base">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <p
            ref={quoteRef}
            className="mt-10 border-l border-champagne/30 pl-6 font-serif text-lg italic leading-relaxed text-platinum/90 md:text-xl"
            style={{ clipPath: "inset(0 0 0 0)" }}
          >
            {ABOUT.closing}
          </p>
          <div className="mt-12 flex items-center gap-8 border-t border-champagne/15 pt-10">
            <div>
              <p className="font-serif text-5xl font-light text-champagne md:text-6xl">
                20+
              </p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-platinum-muted">
                Years — VALTRANS Group
              </p>
            </div>
            <div className="h-12 w-px bg-champagne/20" />
            <div>
              <p className="font-serif text-5xl font-light text-champagne md:text-6xl">
                4
              </p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-platinum-muted">
                Signature Services
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative overflow-hidden border border-champagne/15">
            <div
              ref={imageRef}
              className="aspect-[4/5] will-change-transform md:aspect-[3/4]"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"
                alt="Luxury residential interior"
                loading="lazy"
                className="h-[115%] w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
