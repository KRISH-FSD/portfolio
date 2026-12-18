import React, { useEffect, useRef } from "react";

const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot  = dotRef.current;
    if (!ring || !dot) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let rafId: number;

    /* ── mouse position tracker (passive = 0 lag) ── */
    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      /* dot tracks instantly on GPU layer */
      dot.style.transform = `translate3d(${mx - 4}px,${my - 4}px,0)`;
    };

    /* ── ring lerp loop in RAF for 60fps/120fps smoothness ── */
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${Math.round(rx) - 18}px,${Math.round(ry) - 18}px,0)`;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    /* ── hover state delegation ── */
    const SELECTOR = "a,button,input,textarea,[data-cursor='hover']";

    const onOver = (e: MouseEvent) => {
      if (!(e.target as Element).closest(SELECTOR)) return;
      ring.style.width        = "48px";
      ring.style.height       = "48px";
      ring.style.borderColor  = "#FFA559";
      ring.style.backgroundColor = "rgba(255, 107, 0, 0.12)";
      ring.style.boxShadow    = "0 0 24px rgba(255, 107, 0, 0.6)";
      ring.style.transition   = "width 0.2s ease-out, height 0.2s ease-out, border-color 0.2s ease-out, background-color 0.2s ease-out";
      dot.style.opacity       = "0";
    };

    const onOut = (e: MouseEvent) => {
      if (!(e.target as Element).closest(SELECTOR)) return;
      ring.style.width        = "36px";
      ring.style.height       = "36px";
      ring.style.borderColor  ="#FF6B00";
      ring.style.backgroundColor = "transparent";
      ring.style.boxShadow    = "0 0 16px rgba(255, 107, 0, 0.7), inset 0 0 10px rgba(255, 107, 0, 0.25)";
      dot.style.opacity       = "1";
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout",  onOut,  { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout",  onOut);
    };
  }, []);

  if (typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      {/* Outer Ring — High contrast neon vermilion */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "2px solid #FF6B00",
          boxShadow: "0 0 16px rgba(255, 107, 0, 0.7), inset 0 0 10px rgba(255, 107, 0, 0.25)",
          pointerEvents: "none",
          zIndex: 10002,
          willChange: "transform",
          transform: "translate3d(-200px,-200px,0)",
          isolation: "isolate",
        }}
      />

      {/* Inner Dot — Ultra crisp bright core with white accent */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#FFFFFF",
          border: "1.5px solid #FF6B00",
          boxShadow: "0 0 12px #FF6B00, 0 0 20px rgba(255, 107, 0, 0.8)",
          pointerEvents: "none",
          zIndex: 10003,
          willChange: "transform",
          transform: "translate3d(-200px,-200px,0)",
          transition: "opacity 0.18s ease-out",
        }}
      />

      <style>{`
        @media (pointer: fine) {
          *, *::before, *::after { cursor: none !important; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
