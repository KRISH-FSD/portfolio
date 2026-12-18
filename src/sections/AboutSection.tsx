import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Helper function to split text into words for animation
const SplitWords = ({ text }: { text: string }) => {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] align-top">
          <span className="inline-block word-reveal">{word}</span>
        </span>
      ))}
    </>
  );
};

// Helper function to split text into characters for animation
const SplitChars = ({ text }: { text: string }) => {
  return (
    <>
      {text.split('').map((char, i) => (
        <span key={i} className="inline-block overflow-hidden align-top">
          <span className="inline-block char-stagger">{char === ' ' ? '\u00A0' : char}</span>
        </span>
      ))}
    </>
  );
};

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pathRefCore = useRef<SVGPathElement>(null);
  const mouseImgRef = useRef<HTMLImageElement>(null);
  const mouseContainerRef = useRef<HTMLDivElement>(null);
  // Invisible marker div placed at the cable port of the mouse image.
  // CSS rotation on the parent is applied, so getBoundingClientRect()
  // gives the exact post-rotation screen position — no trig needed.
  const cablePortRef = useRef<HTMLDivElement>(null);

  // Wire path (initial placeholder fallback)
  const wirePath = `
    M 500 0
    C 500 350, 900 700, 850 1000
    C 800 1300, 100 1700, 150 2000
    C 200 2300, 500 2650, 500 3000
    C 500 3350, 400 3300, 380 3300
  `;

  useEffect(() => {

    const updatePath = () => {
      const container = mouseContainerRef.current;
      const section   = sectionRef.current;
      const path      = pathRef.current;
      const pathCore  = pathRefCore.current;
      if (!container || !section || !path || !pathCore) return;

      // ── Use DOCUMENT-SPACE coordinates (scroll-independent) ─────────────────
      // The mouse never moves relative to the section, so the SVG coords of the
      // cable port are CONSTANT. We only need to recalculate on resize, NOT on
      // every scroll frame. getBoundingClientRect() + scrollY converts viewport
      // coords to document coords without needing the result to be scroll-stable.

      const scroll = window.scrollY;

      // Section bounds in document space
      const sectionRect  = section.getBoundingClientRect();
      const sectionLeft  = sectionRect.left  + window.scrollX;
      const sectionTop   = sectionRect.top   + scroll;
      const sectionW     = section.offsetWidth;
      const sectionH     = section.offsetHeight;

      // Container bounds in document space
      const cRect        = container.getBoundingClientRect();
      const cDocLeft     = cRect.left  + window.scrollX;
      const cDocTop      = cRect.top   + scroll;

      // Centre of the (rotated) container — getBoundingClientRect centre is
      // invariant to rotation, so this is the true visual centre.
      const cx = cDocLeft + cRect.width  / 2;
      const cy = cDocTop  + cRect.height / 2;

      // Unrotated layout dimensions (offsetWidth/Height ignore CSS transform)
      const cw = container.offsetWidth;
      const ch = container.offsetHeight;

      // Cable port in unrotated image-space (x_pct=0.596, y_pct=0.072)
      const vx = (0.596 - 0.5) * cw;
      const vy = (0.072 - 0.5) * ch;

      // CSS rotate(15deg) clockwise: x’ = vx·cosθ − vy·sinθ,  y’ = vx·sinθ + vy·cosθ
      const theta = 15 * Math.PI / 180;
      const port_x = cx + vx * Math.cos(theta) - vy * Math.sin(theta);
      const port_y = cy + vx * Math.sin(theta) + vy * Math.cos(theta);

      // Convert document coords → SVG viewBox (0 0 1000 4000)
      const svg_px = ((port_x - sectionLeft) / sectionW) * 1000;
      const svg_py = ((port_y - sectionTop)  / sectionH) * 4000;

      // ── G1-smooth final segment to cable port ────────────────────────────────
      // G1 at P3=(500,3000): reflection of incoming CP2=(500,2650) is (500,3350).
      // BUT if we fix cp1X at 500 (straight down) while svg_px is far to the left,
      // the curve makes a sharp horizontal swing — visible as a kink/twitch.
      // Fix: blend cp1X toward svg_px so the arc starts curving toward the port
      // immediately, creating a smooth sweeping droop.
      // cp1: leans 35% from P3-centre toward the port for a graceful sweep
      const cp1X = 500 + (svg_px - 500) * 0.35;
      const cp1Y = 3350;

      // cp2: approach from well above the port at the cable's natural entry angle
      // A longer L gives a smoother, more cable-like droop into the connector
      const L    = 250;
      const cp2X = svg_px + Math.sin(theta) * L;
      const cp2Y = svg_py - Math.cos(theta) * L;

      const d = `M 500 0
        C 500 350,900 700,850 1000
        C 800 1300,100 1700,150 2000
        C 200 2300,500 2650,500 3000
        C ${cp1X} ${cp1Y},${cp2X} ${cp2Y},${svg_px} ${svg_py}`;

      path.setAttribute('d', d);
      pathCore.setAttribute('d', d);
    };

    const ctx = gsap.context(() => {

      // Wire animation (animating both paths in sync using class selector)
      const wirePaths = sectionRef.current?.querySelectorAll('.wire-path');
      if (wirePaths && wirePaths.length > 0) {
        gsap.set(wirePaths, { strokeDasharray: 100, strokeDashoffset: 100 });

        // Initial drawing intro for Slide 1 (draws the first 33% of the wire)
        gsap.to(wirePaths, {
          strokeDashoffset: 67,
          duration: 1.5,
          ease: 'power3.out',
          delay: 0.2
        });

        // Scroll drawing for the rest (from 67 to 0)
        // scrub: true = zero lag, wire tracks scroll position exactly.
        // This eliminates the 100ms trailing lag that made the wire
        // feel like it couldn't fully reach the cable port.
        gsap.fromTo(wirePaths,
          { strokeDashoffset: 67 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,   // exact 1:1 tracking, zero lag
            },
          }
        );
      }

      // ── Mouse dull → glow-on-connect (GPU Hardware Accelerated) ─────────────
      // Mouse starts dull. As it scrolls into view, the dull overlay fades out (opacity: 1 -> 0)
      // revealing the glowing mouse image underneath. Opacity transitions are 100% GPU accelerated!
      const mouseDullOverlay = sectionRef.current?.querySelector('.mouse-dull-overlay');
      const mouseContainer = mouseContainerRef.current;
      if (mouseDullOverlay && mouseContainer) {
        gsap.fromTo(mouseDullOverlay,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: mouseContainer,
              start: 'top 85%',
              end: 'center 40%',
              scrub: 0.8,
            },
          }
        );
      }

      // Slide-up elements
      gsap.utils.toArray('.slide-up').forEach((el: any) => {
        gsap.fromTo(el,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

      // From-left elements
      gsap.utils.toArray('.from-left').forEach((el: any) => {
        gsap.fromTo(el,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

      // Line draw
      gsap.utils.toArray('.line-draw').forEach((el: any) => {
        gsap.fromTo(el,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, transformOrigin: 'left center', ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      });

      // Char stagger (Slide 1 HELLO)
      const helloContainer = document.querySelector('.hello-container');
      if (helloContainer) {
        gsap.fromTo('.char-stagger',
          { y: '100%' },
          { y: '0%', duration: 1.5, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: helloContainer, start: 'top 85%' } }
        );
      }

      // Word reveal (Slides 2 & 3 Headings)
      gsap.utils.toArray('.heading-container').forEach((container: any) => {
        const words = container.querySelectorAll('.word-reveal');
        gsap.fromTo(words,
          { y: '110%' },
          { y: '0%', duration: 1.2, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: container, start: 'top 85%' } }
        );
      });

      // Stagger children (Tech pills, Stats)
      gsap.utils.toArray('.stagger-children').forEach((container: any) => {
        gsap.fromTo(container.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: container, start: 'top 85%' } }
        );
      });

    }, sectionRef);

    // ── Call updatePath once (on load + resize only) ───────────────────────────
    // The mouse is statically placed inside the section — its SVG coordinates
    // don’t change while scrolling, only when the viewport is resized.
    // Removing gsap.ticker.add(updatePath) eliminates 60fps getBoundingClientRect
    // calls that were causing layout reflows and scroll jank.
    updatePath();
    window.addEventListener('resize', updatePath);

    const t1 = setTimeout(updatePath, 200);   // after React paint
    const t2 = setTimeout(updatePath, 600);   // after fonts / GSAP settle
    const t3 = setTimeout(updatePath, 1500);  // after images fully loaded

    const mouseImg = mouseImgRef.current;
    if (mouseImg) {
      if (mouseImg.complete) updatePath();
      else mouseImg.addEventListener('load', updatePath);
    }

    return () => {
      ctx.revert();
      window.removeEventListener('resize', updatePath);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (mouseImg) mouseImg.removeEventListener('load', updatePath);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#050505] flex flex-col"
    >
      {/* ── Wire SVG ─────────────────────────────────────────────────── */}
      {/* isolation: isolate creates a GPU compositing layer for the SVG,
          preventing the wire filter from causing full-page repaints. */}
      <div className="absolute inset-0 w-full h-full max-w-[1400px] mx-auto z-0 pointer-events-none"
           style={{ isolation: 'isolate' }}>
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 4000"
          preserveAspectRatio="none"
        >
          {/* Glow backdrop path */}
          <path
            ref={pathRef}
            className="wire-path"
            d={wirePath}
            fill="none"
            stroke="#FF6B00"
            strokeWidth="3.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength="100"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(255, 107, 0, 0.85)) drop-shadow(0 0 15px rgba(255, 107, 0, 0.45))',
            }}
          />
          {/* Core bright path */}
          <path
            ref={pathRefCore}
            className="wire-path"
            d={wirePath}
            fill="none"
            stroke="#FFA559"
            strokeWidth="1.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength="100"
          />
        </svg>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 1 — HELLO 
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full h-screen flex flex-col items-center justify-center z-10 px-6 text-center">
        {/* Label pill */}
        <div className="slide-up inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/8 px-5 py-2 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse inline-block" />
          <span className="font-inter text-xs text-[#FF6B00] uppercase tracking-[0.25em] font-semibold">
            About Me
          </span>
        </div>

        {/* HELLO! */}
        <h2
          className="hello-container font-playfair font-black text-white leading-none select-none mix-blend-difference"
          style={{ fontSize: 'clamp(72px, 14vw, 210px)', letterSpacing: '-0.04em' }}
        >
          <SplitChars text="HELLO!" />
        </h2>

        {/* Name */}
        <div className="slide-up mt-6 mix-blend-difference">
          <span className="font-inter text-3xl md:text-5xl text-white/55 font-light">I'm </span>
          <span className="font-inter text-3xl md:text-5xl text-white font-bold relative inline-block">
            Krishnakanth
            <svg className="absolute -bottom-3 left-0 w-full h-5 mix-blend-normal" viewBox="0 0 100 12" preserveAspectRatio="none">
              <path d="M0,9 Q25,3 50,9 Q75,15 100,9" fill="none" stroke="#FF6B00" strokeWidth="3" strokeLinecap="round" className="line-draw" />
            </svg>
          </span>
        </div>

        {/* Role tags */}
        <div className="stagger-children mt-10 flex flex-wrap gap-3 justify-center">
          {['AI / ML Engineer', 'Aspiring Data Scientist', 'BCA · SASTRA University'].map(tag => (
            <span key={tag} className="font-inter text-sm text-white/40 border border-white/10 rounded-full px-5 py-2">
              {tag}
            </span>
          ))}
        </div>

        {/* Scroll nudge */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 opacity-30 pointer-events-none">
          <span className="font-inter text-[10px] text-white uppercase tracking-[0.3em]">scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 2 — WHO I AM (Split Layout)
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full h-screen flex items-center z-10 px-8 md:px-20 max-w-[1400px] mx-auto gap-16">
        {/* Big number */}
        <div className="from-left flex-shrink-0 hidden lg:flex flex-col items-start mix-blend-difference">
          <span
            className="font-playfair font-black leading-none text-white/[0.05] select-none"
            style={{ fontSize: 'clamp(100px, 12vw, 200px)' }}
          >
            01
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className="heading-container font-playfair font-bold text-white leading-[1.1] mix-blend-difference"
            style={{ fontSize: 'clamp(36px, 5.5vw, 85px)' }}
          >
            <SplitWords text="I'm an" /> <span className="text-[#FF6B00] italic inline-block overflow-hidden"><span className="inline-block word-reveal">AI / ML</span></span><br />
            <SplitWords text="Engineer" />
          </h3>

          <p className="slide-up font-inter text-lg md:text-xl text-white/45 mt-7 max-w-[560px] leading-[1.75] mix-blend-difference">
            Aspiring Data Scientist pursuing BCA at SASTRA University (2023–2026, 78%).
            Skilled in data preprocessing, EDA, feature engineering, and building AI-powered applications.
          </p>

          {/* Tech pills */}
          <div className="stagger-children mt-9 flex flex-wrap gap-2.5">
            {['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'SQL', 'OpenCV', 'YOLO', 'LightGBM'].map(tech => (
              <span key={tech}
                className="font-inter text-sm font-medium text-white/55 bg-white/[0.04] border border-white/8
                               rounded-full px-4 py-1.5 hover:border-[#FF6B00]/40 hover:text-[#FF6B00]
                               transition-all duration-300 cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 3 — PASSION (Editorial)
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full h-screen flex flex-col justify-center z-10 px-8 md:px-20 max-w-[1300px] mx-auto">
        {/* Section label */}
        <div className="from-left flex items-end gap-6 mb-10 mix-blend-difference">
          <span
            className="font-playfair font-black leading-none text-white/[0.05] select-none"
            style={{ fontSize: 'clamp(80px, 10vw, 130px)' }}
          >
            02
          </span>
          <div className="pb-2">
            <div className="line-draw w-10 h-[2px] bg-[#FF6B00] mb-3" />
            <span className="font-inter text-[10px] text-white/35 uppercase tracking-[0.28em]">What Drives Me</span>
          </div>
        </div>

        {/* Headline */}
        <h3
          className="heading-container font-playfair font-bold text-white leading-[1.1] mix-blend-difference"
          style={{ fontSize: 'clamp(40px, 6.5vw, 100px)' }}
        >
          <SplitWords text="Data &amp; AI is my" /> <span className="text-[#FF6B00] italic inline-block overflow-hidden"><span className="inline-block word-reveal">passion.</span></span>
        </h3>

        {/* Divider */}
        <div className="line-draw w-20 h-[1.5px] bg-[#FF6B00]/50 mt-10 mb-8" />

        <p className="slide-up font-inter text-xl md:text-2xl text-white/45 max-w-[680px] leading-[1.7] mix-blend-difference">
          From EDA and calibrated gradient-boosted models to real-time LLM agents and computer vision,
          I solve real-world problems through data-driven engineering.
        </p>

        {/* Stats */}
        <div className="stagger-children mt-12 flex gap-10 md:gap-16">
          {[
            { num: '78%', label: 'BCA · SASTRA Univ' },
            { num: '2×', label: 'AI Hackathon Wins' },
            { num: '77%', label: 'NPTEL Data Science' },
          ].map(stat => (
            <div key={stat.label}>
              <div
                className="font-playfair font-black text-[#FF6B00] leading-none"
                style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
              >
                {stat.num}
              </div>
              <div className="font-inter text-[10px] text-white/35 uppercase tracking-[0.22em] mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SLIDE 4 — CTA & MOUSE 
      ══════════════════════════════════════════════════════════════ */}
      <div className="cta-section relative w-full h-screen flex items-center justify-end z-10 px-6 max-w-[1400px] mx-auto">

        {/* ── Mouse image — rotation applied to CONTAINER so the marker
             div inside inherits the transform, letting getBoundingClientRect()
             return the exact post-rotation screen position of the cable port ── */}
        <div
          ref={mouseContainerRef}
          className="absolute top-1/2 -translate-y-[45%] left-[-5%] w-[45%] max-w-[750px] z-10"
          style={{ transform: 'translateY(-45%) rotate(15deg)', top: '50%' }}
        >

          {/* Glowing Base Mouse (Static filter pre-rendered once by GPU) */}
          <img
            ref={mouseImgRef}
            src="/image.png"
            alt="Mouse"
            className="relative w-full h-auto pointer-events-none select-none"
            style={{
              filter:
                'brightness(1.1) drop-shadow(0 0 30px rgba(255,107,0,0.9)) drop-shadow(0 0 80px rgba(255,107,0,0.45)) drop-shadow(0 0 140px rgba(255,107,0,0.2)) drop-shadow(20px 20px 60px rgba(0,0,0,0.8))',
            }}
          />

          {/* Dull Mouse Overlay (Static greyscale filter, opacity scrubbed 1 -> 0 on GPU) */}
          <img
            src="/image.png"
            alt="Mouse Dull"
            className="mouse-dull-overlay absolute inset-0 w-full h-auto pointer-events-none select-none z-10"
            style={{
              filter: 'grayscale(100%) brightness(0.2) drop-shadow(20px 20px 60px rgba(0,0,0,0.8))',
              willChange: 'opacity',
            }}
          />

          {/* cable port hidden marker kept for fallback – not used in updatePath */}
          <div
            ref={cablePortRef}
            className="absolute pointer-events-none"
            style={{ left: '59.6%', top: '7.2%', width: '2px', height: '2px' }}
          />

          {/* ── Left-button download group ── */}
          <div
            className="absolute group z-50"
            style={{ top: '23%', left: '15%', width: '32%', height: '15%' }}
          >
            <button
              type="button"
              data-cursor="hover"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/KRISHNAKANTH_RESUME.pdf';
                link.download = 'KRISHNAKANTH_RESUME.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="absolute inset-0 cursor-pointer bg-transparent border-0 p-0 z-10"
            />

            <div className="absolute inset-0 rounded border border-transparent
                            group-hover:border-[#FF6B00]/50 bg-transparent group-hover:bg-[#FF6B00]/5
                            transition-all duration-300 pointer-events-none" />

            {/* Arrow + callout */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 flex flex-col items-center
                            pointer-events-none opacity-0 scale-95 translate-y-2
                            group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0
                            transition-all duration-300 ease-out origin-top">
              <div className="w-[1.5px] h-8 bg-gradient-to-b from-[#FF6B00] to-[#FF6B00]/50" />
              <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[7px]
                              border-l-transparent border-r-transparent border-t-[#FF6B00]/70 -mt-px" />
              <div className="mt-2 w-[210px] rounded-xl overflow-hidden
                              bg-gradient-to-br from-[#141414] to-[#0c0c0c]
                              border border-[#FF6B00]/25
                              shadow-[0_12px_40px_rgba(255,107,0,0.22),0_0_0_1px_rgba(255,107,0,0.08)]">
                <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-white/5">
                  <div className="w-9 h-9 rounded-full bg-[#FF6B00] flex-shrink-0
                                  flex items-center justify-center
                                  shadow-[0_0_18px_rgba(255,107,0,0.65)]">
                    <Download size={15} className="text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-white font-inter font-bold text-[13px] leading-tight">My Resume</p>
                    <p className="text-[#FF6B00] font-inter text-[9px] uppercase tracking-[0.18em] mt-0.5">
                      PDF · Free Download
                    </p>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <p className="text-white/50 font-inter text-[11px] leading-[1.6]">
                    AI/ML skills, projects &amp; education — packed into one clean document.
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-[#FF6B00] font-inter text-[9px] font-bold uppercase tracking-[0.15em]">
                    <span>←</span><span>Click left button to grab it</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Text (right side) ── */}
        <div className="slide-up relative z-20 w-[50%] flex flex-col items-start pl-10 mix-blend-difference">
          <h2
            className="font-playfair font-black text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(48px, 6.5vw, 110px)' }}
          >
            Still with me?
          </h2>

          <p className="font-inter text-xl md:text-3xl text-white/60 mt-6 font-light">
            <span className="text-[#FF6B00] font-semibold">Only one scroll</span> away from stunning work.
          </p>

          <a
            href="/KRISHNAKANTH_RESUME.pdf"
            download
            data-cursor="hover"
            className="mt-12 inline-flex items-center gap-4 rounded-full border-2 border-[#FF6B00]/40
                       bg-black/60 backdrop-blur-md px-10 py-5 font-inter text-xl font-bold
                       uppercase tracking-[0.15em] text-white transition-all duration-500
                       hover:bg-[#FF6B00] hover:border-[#FF6B00] hover:scale-105
                       hover:shadow-[0_0_60px_rgba(255,107,0,0.4)]"
          >
            Get Resume
            <Download size={22} strokeWidth={2.5} />
          </a>
        </div>
      </div>

    </section>
  );
};

export default AboutSection;
