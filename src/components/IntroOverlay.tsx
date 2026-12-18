import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  onComplete: () => void;
  onRevealStart?: () => void;
}

const IntroOverlay: React.FC<Props> = ({ onComplete, onRevealStart }) => {
  const innerDarkRef = useRef<HTMLDivElement>(null);
  const innerBacklightRef = useRef<HTMLDivElement>(null);
  const portalBackdropRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLSpanElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);

  const zoomStartedRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);

  const triggerRevealStart = useCallback(() => {
    if (revealTriggeredRef.current) return;
    revealTriggeredRef.current = true;
    onRevealStart?.();
  }, [onRevealStart]);

  const triggerZoom = useCallback(() => {
    if (zoomStartedRef.current) return;
    zoomStartedRef.current = true;
    introTlRef.current?.kill();
    triggerRevealStart();

    const backdrop = portalBackdropRef.current;
    if (!backdrop) {
      onComplete();
      return;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.to([innerDarkRef.current, innerBacklightRef.current, backdrop], {
        opacity: 0,
        duration: 0.28,
        onComplete,
      });
      return;
    }

    // Measure exact center stem of 'i' (index 2 of "Krish") without breaking cursive ligatures
    let origin = "50% 54%";
    const sigEl = signatureRef.current;
    const textNode = sigEl?.firstChild;
    if (textNode && textNode.nodeType === Node.TEXT_NODE) {
      try {
        const range = document.createRange();
        range.setStart(textNode, 2);
        range.setEnd(textNode, 3);
        const rect = range.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const ox = rect.left + rect.width * 0.5;
          const oy = rect.top + rect.height * 0.62;
          origin = `${ox}px ${oy}px`;
        }
      } catch {
        // Fallback to center
      }
    }
    backdrop.style.transformOrigin = origin;

    const exitTl = gsap.timeline({ onComplete });

    exitTl
      // Ensure full signature is revealed and inner dark veil opens completely
      .to(
        signatureRef.current,
        {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          duration: 0.16,
          ease: "power1.out",
        },
        0
      )
      .to(
        [innerDarkRef.current, spotlightRef.current],
        {
          opacity: 0,
          duration: 0.24,
          ease: "power2.out",
        },
        0
      )
      .to(
        innerBacklightRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        0.15
      )
      // Outward GPU scale zoom directly through the signature into Home
      .to(
        backdrop,
        {
          scale: 52,
          force3D: true,
          duration: 0.95,
          ease: "power3.in",
        },
        0.05
      )
      // Subtle clean light bloom across the threshold (dark -> light)
      .fromTo(
        bloomRef.current,
        { opacity: 0, scale: 0.85, force3D: true },
        { opacity: 0.22, scale: 1.15, duration: 0.34, ease: "power2.out" },
        0.38
      )
      .to(
        bloomRef.current,
        {
          opacity: 0,
          duration: 0.34,
          ease: "power2.inOut",
        },
        0.72
      )
      // Seamless fade of outer dark mask over final stretch
      .to(
        backdrop,
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        },
        0.58
      );
  }, [onComplete, triggerRevealStart]);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      triggerRevealStart();
      const t = window.setTimeout(triggerZoom, 300);
      return () => window.clearTimeout(t);
    }

    let cancelled = false;

    const startAnimation = () => {
      if (cancelled) return;

      gsap.set(signatureRef.current, {
        clipPath: "inset(0 100% 0 0)",
        opacity: 0.2,
        scale: 0.96,
        force3D: true,
      });
      gsap.set(innerBacklightRef.current, { opacity: 0 });

      const tl = gsap.timeline();
      introTlRef.current = tl;

      tl
        // 1. Sleek signature left-to-right dark-to-light reveal
        .to(signatureRef.current, {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: "power2.inOut",
        })
        .to(
          innerBacklightRef.current,
          {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          0.1
        )
        // 2. Silently start Hero reveal underneath as light fills the signature
        .call(triggerRevealStart, [], 0.35)
        .to(
          innerDarkRef.current,
          {
            opacity: 0.14,
            duration: 0.8,
            ease: "power2.out",
          },
          0.35
        )
        // 3. Brief clean hold, then scale outward from the signature into Home
        .to({}, { duration: 0.45 })
        .call(triggerZoom);
    };

    const fontReady = document.fonts?.ready ?? Promise.resolve();
    fontReady.then(() => {
      requestAnimationFrame(startAnimation);
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        triggerZoom();
      }
    };

    const onWheel = () => {
      triggerZoom();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true, once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      introTlRef.current?.kill();
    };
  }, [triggerRevealStart, triggerZoom]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomStartedRef.current || !spotlightRef.current) return;
    spotlightRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
  };

  const handleSignatureHover = (hovered: boolean) => {
    if (zoomStartedRef.current || !innerDarkRef.current) return;
    gsap.to(innerDarkRef.current, {
      opacity: hovered ? 0 : 0.14,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <>
      {/* 1. Soft clean ivory backlight behind the signature cutout for crisp dark-to-light legibility */}
      <div
        ref={innerBacklightRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9997,
          opacity: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 46% 32% at 50% 50%, rgba(255, 246, 240, 0.28) 0%, rgba(255, 232, 218, 0.1) 48%, transparent 76%)",
          willChange: "opacity",
        }}
      />

      {/* 2. Inner Dark Veil behind multiply portal (opens dark -> light to reveal Hero inside Krish) */}
      <div
        ref={innerDarkRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "#050304",
          opacity: 1,
          pointerEvents: "none",
          willChange: "opacity",
        }}
      />

      {/* 3. Multiply Portal Layer: black masks screen; white signature Krish opens straight onto Hero */}
      <div
        ref={portalBackdropRef}
        onPointerMove={handlePointerMove}
        onClick={triggerZoom}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          backgroundColor: "#000000",
          mixBlendMode: "multiply",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          userSelect: "none",
          willChange: "transform, opacity",
        }}
      >
        <span
          ref={signatureRef}
          data-cursor="hover"
          onMouseEnter={() => handleSignatureHover(true)}
          onMouseLeave={() => handleSignatureHover(false)}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontWeight: 700,
            fontSize: "clamp(84px, 21vw, 270px)",
            lineHeight: 1.15,
            letterSpacing: "0.02em",
            color: "#FFFFFF",
            padding: "0.15em 0.35em",
            display: "inline-block",
            clipPath: "inset(0 100% 0 0)",
            opacity: 0.2,
            willChange: "clip-path, transform, opacity",
          }}
        >
          Krish
        </span>
      </div>

      {/* 4. Subtle GPU Cursor Light & Clean Threshold Bloom */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10000,
          pointerEvents: "none",
          overflow: "hidden",
          userSelect: "none",
        }}
      >
        <div
          ref={spotlightRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 240, 230, 0.1) 0%, rgba(255, 220, 200, 0.03) 45%, transparent 70%)",
            transform: "translate3d(calc(50vw - 240px), calc(50vh - 240px), 0)",
            willChange: "transform, opacity",
          }}
        />

        <div
          ref={bloomRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            background:
              "radial-gradient(circle at center, rgba(255, 248, 242, 0.85) 0%, rgba(255, 230, 215, 0.25) 42%, transparent 72%)",
            willChange: "transform, opacity",
          }}
        />
      </div>
    </>
  );
};

export default IntroOverlay;
