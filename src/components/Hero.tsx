import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND, HERO_SLIDES } from "../data/content";
import { useIsLoaded } from "../context/LoadingContext";

const SLIDE_DURATION = 7;

export default function Hero() {
  const isLoaded = useIsLoaded();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressTween = useRef<gsap.core.Tween | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const goToSlide = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const startProgress = useCallback(() => {
    if (!progressRef.current) return;
    progressTween.current?.kill();
    gsap.set(progressRef.current, { scaleX: 0 });
    progressTween.current = gsap.to(progressRef.current, {
      scaleX: 1,
      duration: SLIDE_DURATION,
      ease: "none",
      onComplete: () => {
        goToSlide((activeIndexRef.current + 1) % HERO_SLIDES.length);
      },
    });
  }, [goToSlide]);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      bgRefs.current.forEach((bg, i) => {
        if (!bg) return;
        const img = bg.querySelector("img");
        const isActive = i === activeIndex;

        gsap.to(bg, {
          autoAlpha: isActive ? 1 : 0,
          duration: 1.4,
          ease: "power2.inOut",
        });

        if (img) {
          gsap.killTweensOf(img);
          if (isActive) {
            gsap.fromTo(
              img,
              { scale: 1.1 },
              { scale: 1, duration: SLIDE_DURATION + 1, ease: "none" }
            );
          } else {
            gsap.set(img, { scale: 1.1 });
          }
        }
      });

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll(".hero-animate");
        gsap.fromTo(
          items,
          { y: 50, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.09,
            ease: "power4.out",
            delay: activeIndex === 0 ? 0.25 : 0,
          }
        );
      }

      if (activeIndex === 0 && scrollRef.current) {
        gsap.fromTo(
          scrollRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8, delay: 1 }
        );
      }

      startProgress();
    }, sectionRef);

    return () => {
      progressTween.current?.kill();
      ctx.revert();
    };
  }, [activeIndex, isLoaded, startProgress]);

  const handleDotClick = (index: number) => {
    if (index === activeIndex) return;
    goToSlide(index);
  };

  const slide = HERO_SLIDES[activeIndex];

  if (!isLoaded) return null;

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[640px] overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => {
              bgRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <img src={s.image} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/55 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/30" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 pt-32 md:px-12 md:pb-28 lg:px-20">
        <div className="mx-auto w-full max-w-7xl">
          <div key={activeIndex} ref={contentRef} className="max-w-3xl">
            <p className="hero-animate mb-6 font-sans text-[10px] font-light uppercase tracking-[0.35em] text-champagne">
              {slide.eyebrow}
            </p>

            <h1 className="font-serif text-platinum">
              <span className="hero-animate block overflow-hidden py-1 text-4xl font-light leading-[1.08] sm:text-5xl md:text-6xl lg:text-7xl">
                {slide.line1}
              </span>
              <span className="hero-animate block overflow-hidden py-1 text-4xl font-light italic leading-[1.08] text-platinum/90 sm:text-5xl md:text-6xl lg:text-7xl">
                {slide.line2}
              </span>
            </h1>

            <p className="hero-animate mt-8 max-w-md font-sans text-sm font-light leading-relaxed text-platinum-muted md:text-base">
              {BRAND.tagline} — premium home services backed by over two decades
              of VALTRANS Group expertise.
            </p>

            <div className="hero-animate mt-10 flex flex-wrap items-center gap-8">
              <a
                href="#contact"
                className="group relative inline-block overflow-hidden border border-champagne/50 px-10 py-4 font-sans text-[11px] font-medium uppercase tracking-editorial text-platinum transition-colors duration-300 hover:border-champagne"
              >
                <span className="absolute inset-0 -translate-x-full bg-champagne/15 transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative z-10">{slide.cta}</span>
              </a>

              <span className="font-sans text-[11px] tabular-nums tracking-[0.25em] text-platinum-muted">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-6">
            <div className="h-px max-w-xs flex-1 bg-champagne/15">
              <div
                ref={progressRef}
                className="h-full origin-left scale-x-0 bg-champagne"
              />
            </div>
            <div className="flex gap-3">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleDotClick(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === activeIndex ? "true" : undefined}
                  className={`flex h-10 w-10 items-center justify-center border font-sans text-[10px] tabular-nums transition-all duration-500 ${
                    i === activeIndex
                      ? "border-champagne text-champagne"
                      : "border-champagne/20 text-platinum-muted hover:border-champagne/50"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-3 md:flex"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-platinum-muted">
          Scroll
        </span>
        <span className="block h-12 w-px bg-gradient-to-b from-champagne/60 to-transparent" />
      </div>
    </section>
  );
}
