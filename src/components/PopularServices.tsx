import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { POPULAR_SERVICES } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function PopularServices() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blocks = sectionRef.current?.querySelectorAll(".popular-block");
      blocks?.forEach((block) => {
        const image = block.querySelector(".popular-image");
        const content = block.querySelector(".popular-content");

        gsap.from(content, {
          scrollTrigger: {
            trigger: block,
            start: "top 78%",
          },
          x: block.classList.contains("reverse") ? 60 : -60,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        if (image) {
          gsap.from(image, {
            scrollTrigger: {
              trigger: block,
              start: "top 78%",
            },
            scale: 1.08,
            opacity: 0,
            duration: 1.4,
            ease: "power3.out",
          });

          gsap.to(image, {
            scrollTrigger: {
              trigger: block,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
            y: -40,
            ease: "none",
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl space-y-32 md:space-y-40">
        {POPULAR_SERVICES.map((service, index) => (
          <article
            key={service.id}
            className={`popular-block grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
              index % 2 === 1 ? "reverse" : ""
            }`}
          >
            <div
              className={`popular-content ${index % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.3em] text-champagne">
                {service.label}
              </p>
              <h3 className="mb-6 font-serif text-3xl font-light text-platinum md:text-4xl lg:text-5xl">
                {service.title}
              </h3>
              <p className="mb-10 max-w-lg font-sans text-sm font-light leading-[1.9] text-platinum-muted md:text-base">
                {service.description}
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 font-sans text-[11px] uppercase tracking-editorial text-champagne"
              >
                Book Now
                <span className="block h-px w-8 bg-champagne/40 transition-all duration-500 group-hover:w-14 group-hover:bg-champagne" />
              </a>
            </div>

            <div
              className={`relative overflow-hidden border border-champagne/15 ${
                index % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              <div className="popular-image aspect-[4/3] overflow-hidden will-change-transform">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-[110%] w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
