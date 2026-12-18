import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router';
gsap.registerPlugin(ScrollTrigger);

import type { PortfolioItem } from '@/data/portfolioData';
import { portfolioItems } from '@/data/portfolioData';

const PortfolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!wrapper || !track || !section) return;

    // ── Use gsap.context() so cleanup is SCOPED to portfolio only ─────────────
    const ctx = gsap.context(() => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.portfolio-card'));
      if (cards.length === 0) return;

      // ── Step 1: Exact Metrics ────────────────────────────────────────────────
      // Read actual rendered card width so card 01 is centered at x=0
      const cardWidth = cards[0].offsetWidth;
      const gapStyle = window.getComputedStyle(track).gap;
      const gap = parseFloat(gapStyle) || 48;
      
      // Calculate perfect centering padding in pixels
      const centerPad = (window.innerWidth - cardWidth) / 2;
      track.style.paddingLeft = `${centerPad}px`;
      track.style.paddingRight = `${centerPad}px`;

      // ── Step 2: Exact Scroll Math ────────────────────────────────────────────
      // Instead of relying on track.scrollWidth, calculate exact translation.
      // Total horizontal distance required to shift from the first card to the last card.
      const maxCards = Math.max(1, cards.length - 1);
      const horizontalSlideDistance = maxCards * (cardWidth + gap);
      
      // Multiply the physical vertical scroll required by 0.5 so it takes 
      // less mouse-wheel scrolling to zip through the cards, but remains controllable.
      const verticalScrollAmount = horizontalSlideDistance * 0.5;
      const bufferPadding = window.innerHeight * 0.6; 
      
      const setWrapperHeight = () => gsap.set(wrapper, { height: verticalScrollAmount + bufferPadding + window.innerHeight });
      setWrapperHeight();

      // Create main scrub timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${verticalScrollAmount}`,
          scrub: 0.4,
          onRefresh: setWrapperHeight,
          snap: {
            snapTo: 1 / maxCards,
            duration: { min: 0.2, max: 0.4 },
            delay: 0.1,
            ease: 'power3.out',
          },
        },
      });

      // 1. Shrink and hide the header immediately as scrolling starts
      const headerEl = document.getElementById('portfolio-header');
      if (headerEl) {
        tl.to(headerEl, {
          scale: 0.8,
          opacity: 0,
          y: -40,
          duration: 0.1,
          ease: 'power2.inOut',
          transformOrigin: 'top left'
        }, 0);
      }

      // 2. Slide the track horizontally
      const tween = gsap.to(track, { 
        x: -horizontalSlideDistance, 
        ease: 'none',
        duration: 1
      });
      tl.add(tween, 0);

      // Store the scrollTrigger instance for the onClick handlers
      stRef.current = tl.scrollTrigger;

      // ── Step 4: Inner image parallax ─────────────────────────────────────────
      cards.forEach((card, i) => {
        const img = card.querySelector<HTMLElement>('.card-img');
        if (img) {
          gsap.fromTo(img,
            { xPercent: i === 0 ? 0 : -15 },
            {
              xPercent: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        }
      });

      // ── Step 5: Velocity skew ────────────────────────────────────────────────
      const proxy = { skew: 0 };
      const skewSetter = gsap.quickSetter(cards, 'skewX', 'deg');
      const skewClamp = gsap.utils.clamp(-3, 3); // more subtle skew

      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: () => `+=${verticalScrollAmount}`,
        onUpdate: (self) => {
          const vel = skewClamp(self.getVelocity() / -400);
          if (Math.abs(vel) > Math.abs(proxy.skew)) {
            proxy.skew = vel;
            gsap.to(proxy, {
              skew: 0,
              duration: 1.0,
              ease: 'power4',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            });
          }
        },
      });

    }, sectionRef);

    // ── Active-card focus engine (RAF-based) ──────────────────────────────────
    const cards = Array.from(track.querySelectorAll<HTMLElement>('.portfolio-card'));
    let rafId: number;
    const viewportCenter = window.innerWidth / 2;
    const activationRadius = window.innerWidth * 0.45; // Start focusing when entering middle 90% of screen

    const updateFocus = () => {
      let closestIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
        
        const t = Math.min(1, distance / activationRadius);
        
        // Center card (t=0): full scale, full opacity, no blur.
        // Side cards (t=1): Cinematic depth-of-field, subtle fade, and crisp dark modern contrast.
        const scale = 1 - 0.08 * t;
        const opacity = 1 - 0.25 * t;
        const blur = 3.5 * t; // Reduced blur (much crisper and more premium)
        const grayscale = 35 * t; // Reduced grayscale
        const brightness = 1 - 0.35 * t; // Dim the card for contrast

        gsap.to(card, {
          scale,
          opacity,
          filter: `blur(${blur}px) grayscale(${grayscale}%) brightness(${brightness})`,
          duration: 0.1,
          overwrite: 'auto',
        });

        // Fade in the noise overlay as the card moves to the side
        const noise = card.querySelector('.glitch-noise');
        if (noise) {
          gsap.to(noise, { opacity: t * 0.35, duration: 0.1, overwrite: 'auto' });
        }

        // Make ONLY the center card glow with the running border
        const border = card.querySelector<HTMLElement>('.portfolio-card-border');
        if (border) {
          if (i === closestIndex) {
            border.style.opacity = '1';
          } else {
            border.style.opacity = '0'; // strictly hide it on side cards
          }
        }

        // Randomly trigger a micro-glitch effect on inactive side cards
        if (t > 0.5 && Math.random() > 0.985) {
          const img = card.querySelector('.card-img');
          if (img) {
            img.classList.add('trigger-glitch');
            setTimeout(() => img.classList.remove('trigger-glitch'), 150);
          }
        }
      });

      // Update live project tracker (direct DOM mutation for 60fps)
      const indicator = document.getElementById('portfolio-active-indicator');
      if (indicator) indicator.textContent = String(closestIndex + 1).padStart(2, '0');
      
      const titleEl = document.getElementById('portfolio-active-title');
      const currentTitle = portfolioItems[closestIndex]?.caption;
      if (titleEl && titleEl.textContent !== currentTitle) {
        gsap.fromTo(titleEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, textContent: currentTitle });
        
        const color = portfolioItems[closestIndex]?.color || '#ffffff';
        gsap.to(titleEl, { color: color, duration: 0.3 });
      }

      rafId = requestAnimationFrame(updateFocus);
    };

    rafId = requestAnimationFrame(updateFocus);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert(); // perfectly scoped cleanup
    };
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="relative w-full bg-[#080808]">

      {/* ── Scroll wrapper (creates vertical space) ── */}
      <div ref={wrapperRef} className="relative w-full" style={{ height: '300vh' }}>

        {/* ── Sticky viewport ── */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#080808] flex flex-col">

          {/* Header bar */}
          <div id="portfolio-header" className="flex-shrink-0 flex items-end justify-between px-10 md:px-16 pt-12 pb-4 select-none pointer-events-none z-20 will-change-transform">
            <div>
              <p className="text-white/25 text-[10px] tracking-[0.5em] uppercase font-medium mb-1">Selected Work</p>
              <h2
                className="font-playfair text-white leading-none"
                style={{ fontSize: 'clamp(34px, 4.5vw, 68px)' }}
              >
                Projects
              </h2>
            </div>
            <p className="text-white/20 text-[10px] tracking-[0.35em] uppercase font-medium pb-0.5">
              0{portfolioItems.length} works
            </p>
          </div>

          {/* ── Live Project Tracker (Fixed Bottom Left) ── */}
          <div className="absolute bottom-12 left-10 md:left-16 z-30 pointer-events-none hidden md:flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <span id="portfolio-active-indicator" className="font-playfair text-4xl lg:text-5xl text-white">01</span>
              <div className="w-12 h-[1px] bg-white/20" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40">
                / {String(portfolioItems.length).padStart(2, '0')}
              </span>
            </div>
            <h4 id="portfolio-active-title" className="text-sm lg:text-base font-medium tracking-wide">
              {portfolioItems[0].caption}
            </h4>
          </div>

          {/* Horizontal track — perfectly centered using symmetrical padding */}
          <div
            ref={trackRef}
            className="flex-1 flex flex-row items-stretch min-h-0 will-change-transform relative w-max"
            style={{
              paddingTop: '6vh',
              paddingBottom: '6vh',
              gap: 'clamp(1.25rem, 2.5vw, 3rem)',
            }}
          >
            {/* ── Premium Intro Panel (Left Void) ── */}
            <div 
              className="absolute top-0 bottom-0 left-0 hidden md:flex items-center justify-center pointer-events-none select-none overflow-hidden"
              style={{ width: 'calc(50vw - (clamp(300px, 46vw, 640px) / 2))' }}
            >
              <div className="relative flex flex-col items-start justify-center w-full h-full px-8 lg:px-16 -translate-y-24">
                {/* Background ambient glow */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#D94436]/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="relative z-10 flex flex-col gap-8 w-full max-w-[400px]">
                  {/* Eyebrow */}
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="w-12 h-px bg-[#D94436]/60" />
                    <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#D94436]">
                      Curated Archive
                    </span>
                  </div>

                  {/* Headline */}
                  <h2 className="font-playfair text-white text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
                    Selected<br />
                    <span className="italic text-white/40">Works</span>
                  </h2>

                  {/* Description */}
                  <p className="text-sm md:text-base text-white/50 leading-relaxed font-light">
                    End-to-end machine learning pipelines, autonomous LLM agents, NLP &amp; computer vision platforms, and full-stack AI systems from my resume.
                  </p>
                </div>
              </div>
            </div>

            {/* ── Premium Outro Panel (Right Void) ── */}
            <div 
              className="absolute top-0 bottom-0 right-0 flex items-center justify-center pointer-events-auto select-none overflow-hidden group cursor-pointer"
              style={{ width: 'calc(50vw - (clamp(300px, 46vw, 640px) / 2))' }}
            >
              <div className="relative flex flex-col items-center justify-center w-full h-full px-8 md:px-16 transition-transform duration-700 group-hover:scale-105">
                {/* Background ambient glow */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10 flex flex-col items-center gap-8 text-center">
                  <div className="w-24 h-24 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center gap-1 hover:bg-white hover:text-black hover:scale-110 transition-all duration-500 shadow-2xl">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase">All</span>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Works</span>
                  </div>

                  <h2 className="font-playfair text-white/30 text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight group-hover:text-white transition-colors duration-500">
                    View Full<br />
                    <span className="italic">Archive</span>
                  </h2>
                </div>
              </div>
            </div>

            {portfolioItems.map((item, index) => (
              <article
                key={item.id}
                onClick={() => {
                  if (stRef.current) {
                    const st = stRef.current;
                    const maxCards = Math.max(1, portfolioItems.length - 1);
                    const targetY = st.start + (index / maxCards) * (st.end - st.start);
                    
                    // Directly use Lenis if available for buttery smooth scrolling that doesn't fight physics
                    if ((window as any).lenis) {
                      (window as any).lenis.scrollTo(targetY, { 
                        duration: 1.2, 
                        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
                      });
                    } else {
                      window.scrollTo({ top: targetY, behavior: 'smooth' });
                    }
                  }
                }}
                className="portfolio-card group relative flex-shrink-0 overflow-hidden rounded-[32px] border border-white/5 hover:border-transparent cursor-pointer transition-colors duration-500 active:brightness-75"
                style={{ 
                  width: 'clamp(300px, 46vw, 640px)', 
                  minHeight: 0, /* Overrides CSS to prevent track overflow */
                  background: '#0a0a0a',
                  '--card-color': item.color
                } as React.CSSProperties}
              >
                {/* Modern Animated Running Border Overlay */}
                <div className="portfolio-card-border" />

                {/* ── Background image ── */}
                <div className="absolute inset-0 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="card-img absolute inset-0 w-[130%] h-full object-cover object-top select-none pointer-events-none"
                    style={{ left: '-15%', userSelect: 'none' }}
                    draggable={false}
                    loading="lazy"
                  />
                  {/* Glitch noise overlay (opacity animated in JS) */}
                  <div className="glitch-noise absolute inset-0 mix-blend-overlay pointer-events-none opacity-0" />
                  
                  {/* Gradient layers - taller and darker at bottom for perfect readability */}
                  <div className="absolute inset-0 pointer-events-none" style={{
                    background: `
                      linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0.95) 25%, rgba(8,8,8,0.7) 45%, rgba(8,8,8,0.1) 70%, transparent 100%),
                      linear-gradient(to right, rgba(8,8,8,0.7) 0%, transparent 60%)
                    `
                  }} />
                  {/* Accent color bloom at bottom */}
                  <div className="absolute inset-x-0 bottom-0 pointer-events-none" style={{
                    height: '200px',
                    background: `linear-gradient(to top, rgba(${item.accentRgb},0.12) 0%, transparent 100%)`,
                  }} />
                </div>

                {/* ── Card number (top-left) ── */}
                <div className="absolute top-8 left-8 z-10 select-none pointer-events-none flex flex-col">
                  <span
                    className="font-playfair leading-none tracking-tight"
                    style={{ 
                      fontSize: 'clamp(56px, 8vw, 100px)', 
                      color: 'transparent', 
                      WebkitTextStroke: `1.5px ${item.color}`,
                      opacity: 0.6
                    }}
                  >
                    {String(item.id).padStart(2, '0')}
                  </span>
                </div>

                {/* ── Tag + year (top-right) ── */}
                <div className="absolute top-7 right-7 z-10 flex flex-col items-end gap-2 select-none pointer-events-none">
                  <span
                    className="text-[9px] font-bold tracking-[0.28em] uppercase px-3 py-1.5 rounded-full"
                    style={{
                      border: `1px solid rgba(${item.accentRgb},0.35)`,
                      color: item.color,
                      background: `rgba(${item.accentRgb},0.08)`,
                    }}
                  >
                    {item.tag}
                  </span>
                  <span className="text-white/25 text-[10px] tracking-widest">{item.year}</span>
                </div>

                {/* ── Bottom content ── */}
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-10 flex flex-col pointer-events-none">
                  {/* Thin accent divider */}
                  <div
                    className="mb-6 h-px w-20"
                    style={{ background: `linear-gradient(to right, ${item.color}, transparent)` }}
                  />

                  {/* Project name */}
                  <h3
                    className="font-playfair text-white leading-tight mb-3"
                    style={{ fontSize: 'clamp(24px, 3.2vw, 46px)' }}
                  >
                    {item.caption}
                  </h3>

                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-semibold tracking-widest uppercase text-white/40 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Summary */}
                  <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
                    {item.summary}
                  </p>

                  {/* Explore button */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/project/${item.id}`);
                    }}
                    className="portfolio-explore-btn group/btn flex items-center gap-3 w-fit pointer-events-auto cursor-pointer"
                  >
                    <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-white/60 group-hover/btn:text-white transition-colors duration-300">
                      Explore
                    </span>
                    <div
                      className="p-btn-ring w-9 h-9 rounded-full border border-white/15 flex items-center justify-center transition-all duration-300 group-hover/btn:bg-white group-hover/btn:border-white group-hover/btn:text-black"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
