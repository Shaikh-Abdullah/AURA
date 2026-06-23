import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentScroll = window.scrollY;
        setIsVisible(currentScroll > 150);
        setProgress(currentScroll / totalScroll);
      } else {
        setIsVisible(false);
        setProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const strokeDashoffset = 125.66 - progress * 125.66;

  return (
    <div className="fixed bottom-6 right-6 z-[50] flex items-center justify-center md:bottom-8 md:right-8">
      <div
        className={`flex flex-col items-center gap-3 transition-all duration-700 ease-in-out ${
          !isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-4 scale-95 opacity-0"
        }`}
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-platinum-muted">
          Scroll
        </span>
        <div className="relative h-12 w-[1px] bg-champagne/15">
          <div className="animate-scroll-line absolute inset-0 bg-champagne" />
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className={`group absolute flex h-12 w-12 items-center justify-center text-platinum shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-glass transition-all duration-700 ease-in-out hover:border-champagne/80 hover:bg-obsidian focus:outline-none focus:ring-1 focus:ring-champagne/50 ${
          isVisible
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-90 opacity-0"
        }`}
        aria-label="Scroll to top"
      >
        <div className="absolute inset-0 h-full w-full">
          <svg className="h-full w-full -rotate-90 p-0.5" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="20"
              className="fill-none stroke-champagne/10"
              strokeWidth="1.5"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              className="fill-none stroke-champagne transition-[stroke-dashoffset] duration-75"
              strokeWidth="1.5"
              strokeDasharray={125.66}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
        </div>

        <svg
          className="relative z-10 h-5 w-5 text-platinum transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-champagne"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      </button>
    </div>
  );
}
