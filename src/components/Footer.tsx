import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FOOTER_DATA, FOOTER_LINKS } from "../data/content";
import { useIsLoaded } from "../context/LoadingContext";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const isLoaded = useIsLoaded();
  const footerRef = useRef<HTMLElement>(null);
  const { brand, tagline, address, support, legal } = FOOTER_DATA;

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.from(footerRef.current?.children ?? [], {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, footerRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <footer
      ref={footerRef}
      className="border-t border-champagne/10 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-12">
          <div>
            <p className="mb-1 font-serif text-sm tracking-aura text-platinum">
              A U R A
            </p>
            <p className="mb-6 font-sans text-[10px] uppercase tracking-[0.35em] text-platinum-muted">
              {brand.split(" ")[1]}
            </p>
            <p className="max-w-xs font-sans text-sm font-light leading-relaxed text-platinum-muted">
              {tagline}
            </p>
            <p className="mt-8 font-sans text-[10px] uppercase tracking-[0.2em] text-champagne/70">
              {legal.partner}
            </p>
          </div>

          <div>
            <h3 className="mb-6 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-champagne">
              Contacts
            </h3>
            <address className="not-italic">
              <p className="font-serif text-xl font-light text-platinum">
                {address.building}
              </p>
              <p className="mt-2 font-sans text-sm font-light leading-relaxed text-platinum-muted">
                {address.area}
                <br />
                {address.city}
              </p>
              <ul className="mt-6 space-y-2 font-sans text-sm font-light">
                <li>
                  <a
                    href={`mailto:${support.email}`}
                    className="text-platinum-muted transition-colors duration-300 hover:text-platinum"
                  >
                    {support.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${support.phoneAlt.replace(/\s/g, "")}`}
                    className="text-platinum-muted transition-colors duration-300 hover:text-platinum"
                  >
                    {support.phone}
                  </a>
                </li>
              </ul>
            </address>
          </div>

          <div>
            <h3 className="mb-6 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-champagne">
              Explore
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm font-light text-platinum-muted transition-colors duration-300 hover:text-platinum"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-sans text-[10px] uppercase tracking-[0.2em] text-platinum-muted/70">
              {support.bookingLabel}
            </p>
            <a
              href={`tel:${support.phoneAlt.replace(/\s/g, "")}`}
              className="mt-2 block font-serif text-2xl font-light text-champagne transition-colors duration-300 hover:text-platinum"
            >
              {support.phoneAlt}
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-champagne/10 pt-8 md:flex-row md:items-center">
          <p className="font-sans text-[10px] tracking-[0.15em] text-platinum-muted/60">
            {legal.copyright} — {legal.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
