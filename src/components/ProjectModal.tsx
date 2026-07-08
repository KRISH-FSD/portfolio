import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import type { PortfolioItem } from '@/data/portfolioData';
import { portfolioItems } from '@/data/portfolioData';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onNavigate: (project: PortfolioItem) => void;
}

/* ─────────────────────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────────────────────── */
const Counter: React.FC<{ target: string; color: string }> = ({ target, color }) => {
  const [display, setDisplay] = useState('0');
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Extract numeric part
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    const prefix = target.match(/^[^0-9]*/)?.[0] ?? '';
    if (isNaN(num)) { setDisplay(target); return; }

    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = prefix + (num % 1 === 0
        ? Math.round(num * ease).toLocaleString()
        : (num * ease).toFixed(1));
      setDisplay(current);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target]);

  return <span style={{ color }}>{display}</span>;
};

/* ─────────────────────────────────────────────────────────────
   MAIN MODAL
───────────────────────────────────────────────────────────── */
const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [internalProject, setInternalProject] = useState<PortfolioItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [metricsVisible, setMetricsVisible] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  /* ── Open / Close / Crossfade ─────────────────────────── */
  useEffect(() => {
    if (project) {
      if (isVisible && internalProject && project.id !== internalProject.id) {
        setIsContentVisible(false);
        setMetricsVisible(false);
        setTimeout(() => {
          setInternalProject(project);
          setActiveSection('overview');
          setTimeout(() => setIsContentVisible(true), 60);
          modalRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }, 350);
      } else {
        setInternalProject(project);
        setActiveSection('overview');
        requestAnimationFrame(() => {
          setIsVisible(true);
          setTimeout(() => setIsContentVisible(true), 80);
        });
      }
    } else {
      setIsVisible(false);
      setIsContentVisible(false);
      setMetricsVisible(false);
    }
  }, [project]);

  /* ── Body scroll lock ─────────────────────────────────── */
  useEffect(() => {
    if (isVisible) {
      // Lock only the body page scroll; do NOT set touchAction
      // because it would also lock scroll inside the modal itself.
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isVisible]);

  /* ── Trigger counter animation when metrics scroll into view ── */
  useEffect(() => {
    if (!metricsRef.current || !isContentVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMetricsVisible(true); },
      { threshold: 0.3 }
    );
    observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, [isContentVisible, internalProject]);

  /* ── ESC key close ────────────────────────────────────── */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isVisible) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isVisible, onClose]);

  if (!internalProject && !isVisible) return null;

  const p = internalProject!;
  const currentIndex = internalProject ? portfolioItems.findIndex(x => x.id === internalProject.id) : -1;
  const nextProject = currentIndex !== -1 ? portfolioItems[(currentIndex + 1) % portfolioItems.length] : null;

  const NAV_ITEMS = ['overview', 'process', 'gallery'];

  return (
    <>
      {/* ── Backdrop — full-screen black overlay, above everything ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          background: 'rgba(0,0,0,0.96)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          opacity: isVisible ? 1 : 0,
          pointerEvents: 'none',
          transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1)',
        }}
      />

      {/* ── Modal Panel — fixed inset-0, slides via translateY ── */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={p?.caption}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10001,
          overflowY: 'auto',
          overflowX: 'hidden',
          background: '#060606',
          transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
          borderRadius: isVisible ? '0px' : '28px 28px 0 0',
          transition: 'transform 0.72s cubic-bezier(0.22,1,0.36,1), border-radius 0.72s cubic-bezier(0.22,1,0.36,1)',
          pointerEvents: isVisible ? 'auto' : 'none',
          willChange: 'transform',
        }}
      >
        {/* ────────────────────────────────────────────────────────
            TOP BAR — fixed inside modal scroll
        ──────────────────────────────────────────────────────── */}
        <div
          className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
          style={{
            background: 'rgba(6,6,6,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Left: breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase">
            <button
              onClick={onClose}
              className="text-white/30 hover:text-white transition-colors duration-200"
            >
              Work
            </button>
            <ChevronRight className="w-3 h-3 text-white/20" />
            <span style={{ color: p?.color }}>{p?.caption}</span>
          </div>

          {/* Center: section nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full px-1.5 py-1.5">
            {NAV_ITEMS.map(sec => (
              <button
                key={sec}
                onClick={() => {
                  setActiveSection(sec);
                  const el = document.getElementById(`modal-sec-${sec}`);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300"
                style={{
                  background: activeSection === sec ? p?.color : 'transparent',
                  color: activeSection === sec ? '#000' : 'rgba(255,255,255,0.45)',
                }}
              >
                {sec}
              </button>
            ))}
          </nav>

          {/* Right: close */}
          <button
            onClick={onClose}
            id="modal-close-btn"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/15 hover:border-white/60 hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Close project"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ────────────────────────────────────────────────────────
            CONTENT — fades in after panel arrives
        ──────────────────────────────────────────────────────── */}
        <div
          style={{
            opacity: isContentVisible ? 1 : 0,
            transform: isContentVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.5s ease, transform 0.5s ease',
          }}
        >

          {/* ════════════════════════════════════════════════════
              HERO SECTION
          ════════════════════════════════════════════════════ */}
          <section id="modal-sec-overview" className="relative w-full">
            {/* Large project image with layered overlay */}
            <div className="relative w-full" style={{ height: 'clamp(340px, 55vh, 680px)' }}>
              <img
                src={p?.src}
                alt={p?.alt}
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.55) saturate(1.1)' }}
              />

              {/* Gradient overlays */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, #060606 0%, rgba(6,6,6,0.65) 40%, rgba(6,6,6,0.1) 100%)`,
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 70% 100% at 20% 100%, rgba(${p?.accentRgb},0.18) 0%, transparent 70%)`,
                }}
              />

              {/* Accent color glow bar at the very bottom */}
              <div
                className="absolute inset-x-0 bottom-0 h-[3px]"
                style={{ background: `linear-gradient(to right, transparent, ${p?.color}, transparent)` }}
              />

              {/* Hero text overlay */}
              <div className="absolute inset-x-0 bottom-0 px-8 md:px-16 pb-10 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="text-[10px] font-extrabold tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
                    style={{
                      border: `1px solid rgba(${p?.accentRgb},0.4)`,
                      color: p?.color,
                      background: `rgba(${p?.accentRgb},0.1)`,
                    }}
                  >
                    {p?.tag}
                  </span>
                  {p?.year && (
                    <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold">
                      {p.year}
                    </span>
                  )}
                  {p?.duration && (
                    <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold">
                      — {p.duration}
                    </span>
                  )}
                </div>

                <h1
                  className="font-playfair leading-[0.9] tracking-tight text-white"
                  style={{ fontSize: 'clamp(48px, 8vw, 112px)' }}
                >
                  {p?.caption}
                </h1>

                <p
                  className="max-w-2xl text-base md:text-lg leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  {p?.summary}
                </p>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              META STRIP (role / client / live link)
          ════════════════════════════════════════════════════ */}
          <section className="px-8 md:px-16 py-8 border-b border-white/[0.06]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
              {/* Role */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25">Role</span>
                <span className="text-sm font-semibold text-white/85 leading-snug">{p?.role}</span>
              </div>

              {/* Client */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25">Client</span>
                <span className="text-sm font-semibold text-white/85">{p?.client}</span>
              </div>

              {/* Year */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25">Year</span>
                <span className="text-sm font-semibold text-white/85">{p?.year}</span>
              </div>

              {/* Live Link */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25">Live Site</span>
                <a
                  href={p?.liveUrl ?? '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-sm font-bold transition-opacity duration-200 hover:opacity-60 w-fit"
                  style={{ color: p?.color }}
                >
                  Visit Project <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              MAIN BODY — 2-col layout
          ════════════════════════════════════════════════════ */}
          <section className="px-8 md:px-16 py-16 md:py-24">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-7xl mx-auto">

              {/* ─── LEFT SIDEBAR (sticky) ─── */}
              <aside className="lg:w-[280px] xl:w-[320px] flex-shrink-0">
                <div className="lg:sticky lg:top-24 flex flex-col gap-10">

                  {/* Tech Stack */}
                  <div>
                    <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-4">
                      Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {p?.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-[0.08em] transition-all duration-300 hover:scale-105 cursor-default"
                          style={{
                            border: `1px solid rgba(${p.accentRgb},0.3)`,
                            background: `rgba(${p.accentRgb},0.07)`,
                            color: 'rgba(255,255,255,0.75)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Services */}
                  {p?.services && (
                    <div>
                      <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-4">
                        Services
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {p.services.map((s, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-sm text-white/60">
                            <span
                              className="w-1 h-1 rounded-full flex-shrink-0"
                              style={{ background: p.color }}
                            />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* CTA */}
                  <a
                    href={p?.liveUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 w-fit text-[11px] font-extrabold tracking-[0.2em] uppercase transition-all duration-300"
                    style={{ color: p?.color }}
                  >
                    <span className="group-hover:underline underline-offset-4">View Live Project</span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                      style={{ border: `1px solid rgba(${p?.accentRgb},0.4)` }}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                </div>
              </aside>

              {/* ─── RIGHT MAIN CONTENT ─── */}
              <div className="flex-1 min-w-0 flex flex-col gap-20">

                {/* Overview Paragraph */}
                <div>
                  <div
                    className="h-px w-16 mb-8"
                    style={{ background: `linear-gradient(to right, ${p?.color}, transparent)` }}
                  />
                  <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-white/70">
                    {p?.fullDescription}
                  </p>
                </div>

                {/* ── METRICS GRID ── */}
                {p?.metrics && (
                  <div ref={metricsRef}>
                    <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-8">
                      Impact & Results
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px"
                      style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, overflow: 'hidden' }}
                    >
                      {p.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="flex flex-col justify-center p-6 md:p-8 relative"
                          style={{ background: 'rgba(255,255,255,0.025)' }}
                        >
                          {/* Accent glow */}
                          <div
                            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                            style={{ background: `radial-gradient(circle at 50% 100%, rgba(${p.accentRgb},0.15), transparent 70%)` }}
                          />
                          <div
                            className="font-playfair leading-none mb-2 tracking-tight"
                            style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}
                          >
                            {metricsVisible ? (
                              <Counter target={m.value} color={p.color} />
                            ) : (
                              <span style={{ color: p.color }}>0</span>
                            )}
                            {m.suffix && (
                              <span className="text-lg md:text-xl font-light text-white/30 ml-1">
                                {m.suffix}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/35 leading-tight">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── CHALLENGES / PROCESS ── */}
                {p?.challenges && (
                  <div id="modal-sec-process">
                    <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-8">
                      Challenges & Solutions
                    </h3>
                    <div className="flex flex-col gap-6">
                      {p.challenges.map((c, i) => (
                        <div
                          key={i}
                          className="relative p-8 md:p-10 rounded-2xl overflow-hidden group"
                          style={{
                            border: '1px solid rgba(255,255,255,0.07)',
                            background: 'rgba(255,255,255,0.022)',
                          }}
                        >
                          {/* Side accent bar */}
                          <div
                            className="absolute left-0 top-8 bottom-8 w-[3px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ background: p?.color }}
                          />
                          {/* Number */}
                          <span
                            className="font-playfair text-6xl md:text-7xl absolute right-8 top-6 opacity-[0.07] leading-none select-none"
                            style={{ color: p?.color }}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <div className="pl-5 relative z-10">
                            <h4 className="text-base md:text-lg font-bold text-white mb-3 leading-snug">{c.title}</h4>
                            <p className="text-white/55 text-sm md:text-base leading-relaxed">{c.body}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── OUTCOME ── */}
                {p?.outcome && (
                  <div
                    className="relative p-8 md:p-12 rounded-3xl overflow-hidden"
                    style={{
                      border: `1px solid rgba(${p?.accentRgb},0.2)`,
                      background: `linear-gradient(135deg, rgba(${p?.accentRgb},0.07) 0%, rgba(6,6,6,0) 60%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse 60% 80% at 0% 0%, rgba(${p?.accentRgb},0.12), transparent)`,
                      }}
                    />
                    <div className="relative z-10">
                      <span
                        className="text-[9px] font-extrabold tracking-[0.3em] uppercase mb-4 block"
                        style={{ color: p?.color }}
                      >
                        Outcome
                      </span>
                      <p className="text-lg md:text-xl font-light leading-relaxed text-white/75">
                        {p.outcome}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              GALLERY SECTION
          ════════════════════════════════════════════════════ */}
          <section id="modal-sec-gallery" className="px-8 md:px-16 pb-16 max-w-7xl mx-auto">
            <div className="mb-10 flex items-center justify-between">
              <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25">
                Visual Gallery
              </h3>
              <div
                className="h-px flex-1 mx-8"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {p?.gallery.map((imgUrl, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden group cursor-zoom-in ${i === 0 ? 'md:col-span-2' : ''}`}
                  style={{
                    borderRadius: 20,
                    border: '1px solid rgba(255,255,255,0.07)',
                    aspectRatio: i === 0 ? '16/9' : '4/3',
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={`${p?.caption} screenshot ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{
                      background: `linear-gradient(to top, rgba(${p?.accentRgb},0.25), transparent 50%)`,
                    }}
                  />
                  {/* Image number badge */}
                  <span
                    className="absolute top-4 left-4 text-[9px] font-extrabold tracking-[0.3em] uppercase px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `rgba(${p?.accentRgb},0.15)`,
                      border: `1px solid rgba(${p?.accentRgb},0.35)`,
                      color: p?.color,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')} / {p.gallery.length}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              NEXT PROJECT FOOTER
          ════════════════════════════════════════════════════ */}
          {nextProject && (
            <div
              onClick={() => onNavigate(nextProject)}
              className="group cursor-pointer relative overflow-hidden mx-8 md:mx-16 mb-16 rounded-3xl"
              style={{
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.025)',
              }}
            >
              {/* Background next-project image (blurred) */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <img
                  src={nextProject.src}
                  alt=""
                  aria-hidden
                  className="w-full h-full object-cover opacity-10 scale-110 group-hover:scale-105 group-hover:opacity-20 transition-all duration-700"
                />
                <div className="absolute inset-0" style={{ background: 'rgba(6,6,6,0.7)' }} />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-10 md:px-16 py-12 md:py-16">
                <div>
                  <span className="text-[9px] font-extrabold tracking-[0.4em] uppercase text-white/30 block mb-3">
                    Next Project
                  </span>
                  <h2
                    className="font-playfair text-white transition-colors duration-400 group-hover:opacity-80"
                    style={{ fontSize: 'clamp(28px, 5vw, 72px)' }}
                  >
                    {nextProject.caption}
                  </h2>
                  <span
                    className="text-xs font-bold tracking-[0.2em] uppercase mt-2 block"
                    style={{ color: nextProject.color }}
                  >
                    {nextProject.tag}
                  </span>
                </div>

                {/* Circular arrow button */}
                <div
                  className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-45"
                  style={{
                    border: `1.5px solid rgba(${nextProject.accentRgb},0.5)`,
                    background: `rgba(${nextProject.accentRgb},0.08)`,
                  }}
                >
                  <ArrowRight
                    className="w-6 h-6 md:w-8 md:h-8"
                    style={{ color: nextProject.color }}
                  />
                </div>
              </div>
            </div>
          )}

        </div>{/* /content fade wrapper */}
      </div>{/* /modal panel */}
    </>
  );
};

export default ProjectModal;
