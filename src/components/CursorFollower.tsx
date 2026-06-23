import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable cursor follower on touch devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Set initial state (invisible until first move)
    gsap.set([dot, ring], { opacity: 0 });

    // GSAP quickTo setters for high performance
    const xSetDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const ySetDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xSetRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const ySetRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    let isMoving = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!isMoving) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
        isMoving = true;
      }

      const x = e.clientX;
      const y = e.clientY;

      xSetDot(x);
      ySetDot(y);
      xSetRing(x);
      ySetRing(y);
    };

    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 });
      isMoving = false;
    };

    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      isMoving = true;
    };

    const onHoverStart = () => {
      // Outer ring expands, fades in opacity, and gets subtle fill
      gsap.to(ring, {
        scale: 1.5,
        backgroundColor: "rgba(214, 175, 55, 0.06)",
        borderColor: "rgba(214, 175, 55, 0.75)",
        duration: 0.3,
        ease: "power2.out",
      });
      // Inner dot scales down to draw focus to the hover ring
      gsap.to(dot, {
        scale: 0,
        opacity: 0,
        duration: 0.2,
      });
    };

    const onHoverEnd = () => {
      // Restore outer ring
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "rgba(214, 175, 55, 0)",
        borderColor: "rgba(214, 175, 55, 0.35)",
        duration: 0.3,
        ease: "power2.out",
      });
      // Restore inner dot
      gsap.to(dot, {
        scale: 1,
        opacity: 1,
        duration: 0.2,
      });
    };

    // Click feedback animations
    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.1 });
    };
    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2 });
    };

    // Attach windows/document events
    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    // Keep track of elements that currently have listeners attached to prevent double-binding
    const attachedElements = new Set<Element>();

    const attachHoverListeners = () => {
      const targets = document.querySelectorAll(
        'a, button, [role="button"], .service-card, input, textarea, [aria-label^="Slide"]'
      );
      targets.forEach((target) => {
        if (!attachedElements.has(target)) {
          target.addEventListener("mouseenter", onHoverStart);
          target.addEventListener("mouseleave", onHoverEnd);
          attachedElements.add(target);
        }
      });
    };

    attachHoverListeners();

    // Setup observer to attach events to dynamically added components (like after loader hides)
    const observer = new MutationObserver(() => {
      attachHoverListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      observer.disconnect();

      attachedElements.forEach((target) => {
        target.removeEventListener("mouseenter", onHoverStart);
        target.removeEventListener("mouseleave", onHoverEnd);
      });
    };
  }, []);

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/35 bg-transparent will-change-transform transition-[border-color,background-color] duration-150"
      />
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne will-change-transform"
      />
    </>
  );
}
