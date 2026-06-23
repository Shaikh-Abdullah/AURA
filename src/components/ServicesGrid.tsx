import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
          },
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        });
      }

      const cards = cardsRef.current?.querySelectorAll(".service-card");

      if (cards?.length) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
          y: 80,
          opacity: 0,
          rotationX: 8,
          transformOrigin: "center bottom",
          duration: 1.1,
          stagger: 0.18,
          ease: "power3.out",
        });

        cards.forEach((card) => {
          const img = card.querySelector(".service-image");
          const enter = () => {
            gsap.to(card, { y: -6, duration: 0.5, ease: "power2.out" });
            if (img) gsap.to(img, { scale: 1.06, duration: 0.7, ease: "power2.out" });
          };
          const leave = () => {
            gsap.to(card, { y: 0, duration: 0.5, ease: "power2.out" });
            if (img) gsap.to(img, { scale: 1, duration: 0.7, ease: "power2.out" });
          };
          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
          });
        });
      }

      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 90%",
          },
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-28 px-6 py-28 md:scroll-mt-32 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div ref={headerRef} className="mb-16 md:mb-24">
          <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.3em] text-champagne">
            Services
          </p>
          <h2 className="max-w-2xl font-serif text-4xl font-light leading-tight text-platinum md:text-5xl lg:text-6xl">
            Premium Home Services
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card group relative overflow-hidden border border-champagne/10 bg-obsidian will-change-transform hover:border-champagne/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="service-image h-full w-full object-cover transition-[filter] duration-700 ease-out grayscale brightness-[0.45] group-hover:grayscale-0 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                <span className="absolute left-6 top-6 font-sans text-[10px] font-medium tracking-[0.2em] text-champagne">
                  {service.index}
                </span>
              </div>

              <div className="relative border-t border-champagne/10 p-8 md:p-10">
                <h3 className="mb-3 font-serif text-2xl font-light text-platinum md:text-3xl">
                  {service.title}
                </h3>
                <p className="mb-6 font-sans text-sm font-light leading-relaxed text-platinum-muted">
                  {service.subtitle}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-sans text-xs font-medium uppercase tracking-editorial text-champagne">
                    {service.price}
                  </p>
                  <a
                    href="#contact"
                    className="font-sans text-[10px] uppercase tracking-[0.2em] text-platinum-muted transition-colors duration-300 hover:text-champagne"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div ref={ctaRef} className="mt-16 text-center md:mt-20">
          <a
            href="#contact"
            className="group inline-flex items-center gap-4 font-sans text-[11px] uppercase tracking-editorial text-platinum-muted transition-colors duration-300 hover:text-champagne"
          >
            View all services
            <span className="block h-px w-10 bg-champagne/30 transition-all duration-500 group-hover:w-16 group-hover:bg-champagne" />
          </a>
        </div>
      </div>
    </section>
  );
}
