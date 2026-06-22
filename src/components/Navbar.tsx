import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NAV_LINKS } from "../data/content";
import { useIsLoaded } from "../context/LoadingContext";

export default function Navbar() {
  const isLoaded = useIsLoaded();
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const slideRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;

    const el = containerRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.2,
          onComplete: () => gsap.set(el, { clearProps: "transform" }),
        }
      );

      const slide = slideRef.current;
      const button = buttonRef.current;
      if (!slide || !button) return;

      const enter = () => {
        gsap.to(slide, { x: "0%", duration: 0.45, ease: "power3.out" });
      };
      const leave = () => {
        gsap.to(slide, { x: "-100%", duration: 0.45, ease: "power3.inOut" });
      };

      button.addEventListener("mouseenter", enter);
      button.addEventListener("mouseleave", leave);

      return () => {
        button.removeEventListener("mouseenter", enter);
        button.removeEventListener("mouseleave", leave);
      };
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.set(el, { autoAlpha: 1, y: 0 });
    };
  }, [isLoaded]);

  if (!isLoaded) return null;

  return (
    <header
      ref={containerRef}
      className="fixed left-1/2 top-6 z-[60] w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2"
    >
      <nav
        className="flex items-center justify-between border border-champagne/20 bg-obsidian/70 px-6 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-glass md:px-10"
        aria-label="Primary navigation"
      >
        <a
          href="#"
          className="font-serif text-sm font-light tracking-aura text-platinum transition-colors duration-300 hover:text-champagne md:text-base"
          aria-label="AURA LIVING home"
        >
          A U R A
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href + link.label}>
              <a
                href={link.href}
                className="group relative font-sans text-[11px] font-light uppercase tracking-editorial text-platinum-muted transition-colors duration-300 hover:text-platinum"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-champagne transition-all duration-500 ease-out group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          ref={buttonRef}
          href="#contact"
          className="relative overflow-hidden border border-champagne/40 px-5 py-2.5 font-sans text-[10px] font-medium uppercase tracking-editorial text-platinum transition-colors duration-300 hover:border-champagne md:px-7 md:text-[11px]"
        >
          <span
            ref={slideRef}
            className="absolute inset-0 -translate-x-full bg-champagne/10"
            aria-hidden="true"
          />
          <span className="relative z-10">Book Now</span>
        </a>
      </nav>
    </header>
  );
}
