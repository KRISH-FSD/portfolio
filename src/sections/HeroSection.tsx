import React, { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import IntroOverlay from '@/components/IntroOverlay';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const leftStackRef = useRef<HTMLDivElement>(null);
  const rightHeadlineRef = useRef<HTMLDivElement>(null);
  const designerOverlayRef = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const revealCalledRef = useRef(false);

  /* ── Reveal hero content as the intro portal opens ── */
  const startHeroReveal = useCallback(() => {
    if (revealCalledRef.current) return;
    revealCalledRef.current = true;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.set([watermarkRef.current, rightHeadlineRef.current, designerOverlayRef.current], {
        opacity: 0,
      });

      if (leftStackRef.current) {
        tl.set(leftStackRef.current.querySelectorAll('.stack-item'), {
          opacity: 0,
          y: 34,
          rotateX: -16,
        });
      }

      tl.set(portraitRef.current, {
        opacity: 0,
        xPercent: -50,
        y: reduceMotion ? 0 : 60,
        scale: reduceMotion ? 1 : 0.94,
      });

      tl.fromTo(watermarkRef.current, {
        opacity: 0,
        scale: reduceMotion ? 1 : 1.06,
      }, {
        opacity: 1,
        scale: 1,
        duration: 0.9,
      })
        .to(portraitRef.current, {
          opacity: 1,
          xPercent: -50,
          y: 0,
          scale: 1,
          duration: 1.0,
        }, '-=0.55')
        .fromTo([rightHeadlineRef.current, designerOverlayRef.current], {
          opacity: 0,
          y: reduceMotion ? 0 : 34,
          scale: reduceMotion ? 1 : 0.97,
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.04,
        }, '-=0.55');

      if (leftStackRef.current) {
        tl.to(leftStackRef.current.querySelectorAll('.stack-item'), {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.12,
        }, '-=0.45');
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleIntroComplete = useCallback(() => {
    startHeroReveal();
    setIntroDone(true);
  }, [startHeroReveal]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[100svh] w-full max-w-full items-center justify-center bg-[#0B0607] md:min-h-[720px]"
      style={{ overflow: 'hidden' }}
    >
      {/* Animated text-portal intro overlay */}
      {!introDone && (
        <IntroOverlay
          onRevealStart={startHeroReveal}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Rich Dark Crimson Studio Rim Glow behind Hero Portrait */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 58% 42%, rgba(150, 22, 22, 0.42) 0%, rgba(95, 14, 14, 0.22) 38%, rgba(11, 6, 7, 0) 75%)',
        }}
      />

      {/* Watermark PORTFOLIO — Deep Dark Maroon Crimson Text */}
      <div
        ref={watermarkRef}
        className="hero-watermark absolute left-1/2 top-[35%] w-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none opacity-0 select-none"
        style={{ zIndex: 2 }}
      >
        <span
          className="font-playfair uppercase leading-none whitespace-nowrap block"
          style={{
            fontSize: '11.5vw',
            color: 'rgba(145, 24, 24, 0.26)',
            letterSpacing: '0.12em',
            textShadow: '0 0 40px rgba(120, 15, 15, 0.15)',
          }}
        >
          Portfolio
        </span>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 md:px-12 lg:px-20">
        <div className="relative flex h-[100svh] min-h-[100svh] items-center justify-center md:min-h-[720px]">

          {/* Portrait image */}
          <img
            ref={portraitRef}
            src="/assets/hero-portrait.png"
            alt="Krishnakanth"
            loading="eager"
            decoding="async"
            className="hero-portrait absolute bottom-0 z-[5] w-auto object-contain opacity-0"
            style={{
              left: 'calc(50% + 15px)',
              maxHeight: 'min(92svh, 860px)',
              filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.65))',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, rgba(0,0,0,0.72) 96%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, rgba(0,0,0,0.72) 96%, transparent 100%)',
            }}
          />

          {/* Outlined ENGINEER overlay above portrait */}
          <div
            ref={designerOverlayRef}
            className="hero-headline absolute left-[52.5%] bottom-[clamp(108px,12svh,132px)] w-screen -translate-x-1/2 z-[12] text-center opacity-0 pointer-events-none"
          >
            <span className="hidden md:block font-playfair text-sm uppercase tracking-[0.12em] text-transparent mb-2">
              AI / ML
            </span>
            <span
              className="block font-playfair font-normal uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(66px, min(12.8vw, 24svh), 225px)',
                letterSpacing: '0.01em',
                color: 'transparent',
                WebkitTextStroke: '1.5px #F2E8E8',
              }}
              aria-hidden="true"
            >
              ENGINEER
            </span>
          </div>

          {/* Left stack - HEY GUYS I'M KRISH / AI & ML / DATA */}
          <div
            ref={leftStackRef}
            className="hero-left-stack absolute bottom-[clamp(178px,25svh,240px)] z-[20] flex flex-col gap-0"
            style={{ left: 'calc(50% - 45vw)', marginLeft: '80px' }}
          >
            <span
              className="stack-item font-sans text-xs uppercase tracking-[0.22em] text-white/75 opacity-0 translate-y-[30px] whitespace-nowrap mb-1"
              style={{ fontWeight: 500 }}
            >
              HEY GUYS I'M KRISH
            </span>
            <span
              className="stack-item font-playfair font-semibold uppercase text-white leading-[1.05] opacity-0 translate-y-[30px] whitespace-nowrap"
              style={{ fontSize: 'clamp(32px, 3.5vw, 54px)' }}
            >
              AI &amp; ML
            </span>
            <span
              className="stack-item font-playfair font-semibold uppercase text-white leading-[1.05] opacity-0 translate-y-[30px] whitespace-nowrap"
              style={{ fontSize: 'clamp(34px, 3.8vw, 58px)' }}
            >
              DATA
            </span>
          </div>

          {/* Center headline - AI / ML + ENGINEER */}
          <div
            ref={rightHeadlineRef}
            className="hero-headline absolute left-[52.5%] bottom-[clamp(108px,12svh,132px)] w-screen -translate-x-1/2 z-[4] text-center opacity-0"
          >
            <span className="hidden md:block font-playfair text-sm uppercase tracking-[0.12em] text-muted mb-2">
              AI / ML
            </span>
            <span
              className="block font-playfair font-normal uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(66px, min(12.8vw, 24svh), 225px)',
                letterSpacing: '0.01em',
                color: '#FFFFFF',
              }}
            >
              ENGINEER
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
