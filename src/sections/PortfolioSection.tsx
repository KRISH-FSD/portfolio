import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  tech: string[];
  year: string;
  summary: string;
  color: string;
  accentRgb: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: '/assets/portfolio-1.png',
    alt: 'Agro IQ AI Dashboard',
    caption: 'Agro IQ AI',
    tag: 'AI / Data Analytics',
    tech: ['React', 'Python', 'Machine Learning'],
    year: '2024',
    summary: 'An intelligent crop monitoring dashboard powered by AI. Real-time yield insights, disease prediction, and predictive visual analytics to empower modern farming.',
    color: '#F97316',
    accentRgb: '249,115,22',
  },
  {
    id: 2,
    src: '/assets/portfolio-2.jpg',
    alt: 'Hire Genz AI platform',
    caption: 'Hire Genz AI',
    tag: 'HR Tech / AI',
    tech: ['Next.js', 'OpenAI', 'Node.js'],
    year: '2024',
    summary: 'Next-generation recruitment platform tailored for Gen Z. AI-driven resume screening, automated candidate matching, and seamless interview scheduling workflows.',
    color: '#818CF8',
    accentRgb: '129,140,248',
  },
  {
    id: 3,
    src: '/assets/portfolio-3.jpg',
    alt: 'Mock Interview AI interface',
    caption: 'Mock Interview AI',
    tag: 'EdTech / GenAI',
    tech: ['WebRTC', 'React', 'ChatGPT API'],
    year: '2024',
    summary: 'An immersive AI interviewer that conducts real-time video mock interviews, providing instant feedback on body language, tone, and technical accuracy.',
    color: '#34D399',
    accentRgb: '52,211,153',
  },
  {
    id: 4,
    src: '/assets/portfolio-4.jpg',
    alt: 'Zyra Ecommerce Site',
    caption: 'Zyra Ecommerce',
    tag: 'E-commerce',
    tech: ['React', 'Tailwind', 'Stripe'],
    year: '2023',
    summary: 'A premium high-performance fashion storefront. Responsive design, advanced filtering, smooth cart animations, and a seamless checkout experience.',
    color: '#F472B6',
    accentRgb: '244,114,182',
  },
  {
    id: 5,
    src: '/assets/mobile-1.jpg',
    alt: 'QR Code Scanner Application',
    caption: 'QR Code Scanner',
    tag: 'Utility / Mobile',
    tech: ['React Native', 'Vision Camera'],
    year: '2023',
    summary: 'A lightning-fast, highly accurate QR code and barcode scanner built for iOS and Android. Includes history tracking and automatic action routing.',
    color: '#FBBF24',
    accentRgb: '251,191,36',
  },
  {
    id: 6,
    src: '/assets/branding-1.jpg',
    alt: 'Hotspot Project dashboard',
    caption: 'Hotspot Project',
    tag: 'Networking / SaaS',
    tech: ['Vue.js', 'Go', 'WebSockets'],
    year: '2023',
    summary: 'A robust management system for distributed WiFi hotspots. Real-time bandwidth monitoring, user authentication, and detailed network analytics.',
    color: '#60A5FA',
    accentRgb: '96,165,250',
  },
];

const PortfolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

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
      // Total scroll required to shift from the first card to the last card.
      const maxCards = Math.max(1, cards.length - 1);
      const scrollAmount = maxCards * (cardWidth + gap);
      
      const setWrapperHeight = () => gsap.set(wrapper, { height: scrollAmount + window.innerHeight });
      setWrapperHeight();

      const tween = gsap.to(track, { 
        x: -scrollAmount, 
        ease: 'none' 
      });

      // ── Step 3: Compute snap points ──────────────────────────────────────────
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: () => `+=${scrollAmount}`,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
        onRefresh: setWrapperHeight,
        snap: {
          snapTo: 1 / maxCards, // perfect snapping increment
          duration: { min: 0.3, max: 0.7 },
          delay: 0.0, // immediate snap
          ease: 'power2.inOut',
        },
      });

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
        end: () => `+=${scrollAmount}`,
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
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        
        const t = Math.min(1, distance / activationRadius);
        
        // Cards are full size and full opacity at center (t=0)
        // Inactive state (t=1): scale=0.9, opacity=0.6 (much more visible on the sides)
        const scale = 1 - 0.1 * t;
        const opacity = 1 - 0.4 * t;

        gsap.to(card, {
          scale,
          opacity,
          duration: 0.1,
          overwrite: 'auto',
        });
      });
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
          <div className="flex-shrink-0 flex items-end justify-between px-10 md:px-16 pt-12 pb-8 select-none pointer-events-none z-20">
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

          {/* Horizontal track — padding set dynamically in JS for mathematically perfect centering */}
          <div
            ref={trackRef}
            className="flex-1 flex flex-row items-stretch will-change-transform"
            style={{
              paddingTop: '1rem',
              paddingBottom: '2rem',
              gap: 'clamp(1.25rem, 2.5vw, 3rem)',
            }}
          >
            {portfolioItems.map((item) => (
              <article
                key={item.id}
                className="portfolio-card relative flex-shrink-0 overflow-hidden rounded-[32px] border border-white/5"
                style={{ width: 'clamp(300px, 46vw, 640px)', background: '#0a0a0a' }}
              >
                {/* ── Background image ── */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="card-img absolute inset-0 w-[130%] h-full object-cover object-top select-none pointer-events-none"
                    style={{ left: '-15%', userSelect: 'none' }}
                    draggable={false}
                    loading="lazy"
                  />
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

                  {/* Explore button - NO HOVER EFFECTS */}
                  <button
                    className="portfolio-explore-btn flex items-center gap-3 w-fit transition-colors duration-300 pointer-events-auto"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    <span className="text-[10px] font-bold tracking-[0.22em] uppercase">Explore</span>
                    <div
                      className="p-btn-ring w-9 h-9 rounded-full border flex items-center justify-center"
                      style={{
                        borderColor: 'rgba(255,255,255,0.15)',
                      }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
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
