import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const services = [
  "MACHINE LEARNING PIPELINES", "DEEP LEARNING & COMPUTER VISION", "LLM & AGENT SYSTEMS",
  "FEATURE ENGINEERING & EDA", "MODEL CALIBRATION & TUNING", "FASTAPI & DOCKER DEPLOYMENT"
];

const technologies = [
  "PYTORCH", "TENSORFLOW", "SCIKIT-LEARN", "LIGHTGBM",
  "OPENCV & YOLO", "PANDAS & NUMPY", "MLFLOW", "LOCAL LLMS"
];

const OtherWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Velocity Skew Effect ──
      // Makes the text physically lean/skew based on how fast the user scrolls
      const skewClamp = gsap.utils.clamp(-8, 8);
      const proxy = { skew: 0 };
      const skewSetter = gsap.quickSetter('.marquee-text', 'skewX', 'deg');

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const vel = skewClamp(self.getVelocity() / -250);
          if (Math.abs(vel) > Math.abs(proxy.skew)) {
            proxy.skew = vel;
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: 'power3.out',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderTextMarquee = (items: string[], isOutline: boolean = false) => {
    const doubledItems = [...items, ...items, ...items]; // Tripled to ensure it fills massive screens
    return doubledItems.map((item, idx) => (
      <div key={idx} className="flex items-center gap-8 md:gap-16 flex-shrink-0">
        <span 
          className={`marquee-text font-playfair uppercase text-5xl md:text-7xl lg:text-8xl tracking-wider transition-colors duration-500 hover:text-[#D94436] cursor-default ${
            isOutline ? 'text-transparent' : 'text-white/90'
          }`}
          style={isOutline ? { WebkitTextStroke: '2px rgba(255,255,255,0.4)' } : {}}
        >
          {item}
        </span>
        <span className="marquee-text text-[#D94436] text-4xl md:text-6xl">✦</span>
      </div>
    ));
  };

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative w-full bg-[#080808] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16 md:mb-24 relative z-10">
        <h2
          className="font-playfair uppercase text-white mb-4"
          style={{
            fontSize: 'clamp(48px, 8vw, 120px)',
            letterSpacing: '0.02em',
            lineHeight: 1.0,
          }}
        >
          <HeadingReveal text="Capabilities" cursiveLastWord />
        </h2>
        <span className="font-inter text-xs md:text-sm uppercase tracking-[0.2em] text-white/40">
          AI, Machine Learning, and Data Science capabilities from my resume
        </span>
      </div>

      {/* ── Marquee Container ── */}
      <div className="relative w-full flex flex-col gap-12 md:gap-16 marquee-container perspective-[1000px] py-10">
        {/* Ambient background glow behind the marquees */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200%] bg-gradient-to-b from-[#D94436]/0 via-[#D94436]/5 to-[#D94436]/0 blur-[80px] pointer-events-none" />

        {/* Row 1: Services (Moves Left, Solid Text) */}
        <div className="flex flex-row gap-8 md:gap-16 w-max animate-marquee will-change-transform">
          {renderTextMarquee(services, false)}
        </div>

        {/* Row 2: Technologies (Moves Right, Outline Text) */}
        <div className="flex flex-row gap-8 md:gap-16 w-max animate-marquee-reverse will-change-transform" style={{ marginLeft: '-25%' }}>
          {renderTextMarquee(technologies, true)}
        </div>
      </div>
    </section>
  );
};

export default OtherWorksSection;
