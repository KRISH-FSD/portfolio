import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import { portfolioItems } from '@/data/portfolioData';
import type { PortfolioItem } from '@/data/portfolioData';

/* ─────────────────────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────────────────────── */
const Counter: React.FC<{ target: string; color: string; run: boolean }> = ({ target, color, run }) => {
  const [display, setDisplay] = useState('0');
  const rafRef = useRef<number>(0);
  const started = useRef(false);

  useEffect(() => {
    if (!run || started.current) return;
    started.current = true;

    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    const prefix = target.match(/^[^0-9]*/)?.[0] ?? '';
    if (isNaN(num)) { setDisplay(target); return; }

    const duration = 1500;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const val = num % 1 === 0
        ? Math.round(num * ease).toLocaleString()
        : (num * ease).toFixed(1);
      setDisplay(prefix + val);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [run]);

  return <span style={{ color }}>{display}</span>;
};

/* ─────────────────────────────────────────────────────────────
   PROJECT PAGE
───────────────────────────────────────────────────────────── */
const ProjectPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const metricsRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const project: PortfolioItem | undefined = portfolioItems.find(
    (p) => p.id === Number(id)
  );

  const currentIndex = project ? portfolioItems.findIndex(p => p.id === project.id) : -1;
  const nextProject = currentIndex !== -1 ? portfolioItems[(currentIndex + 1) % portfolioItems.length] : null;
  const prevProject = currentIndex > 0 ? portfolioItems[currentIndex - 1] : null;

  /* ── Page-in animation ── */
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const t = setTimeout(() => setPageVisible(true), 60);
    return () => clearTimeout(t);
  }, [id]);

  /* ── Reset metrics counter when project changes ── */
  useEffect(() => {
    setMetricsVisible(false);
    setPageVisible(false);
    const t = setTimeout(() => setPageVisible(true), 60);
    return () => clearTimeout(t);
  }, [id]);

  /* ── Intersection observer for metrics ── */
  useEffect(() => {
    if (!metricsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMetricsVisible(true); },
      { threshold: 0.25 }
    );
    observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, [project]);

  /* ── 404 guard ── */
  if (!project) {
    return (
      <div className="min-h-screen bg-[#060606] flex flex-col items-center justify-center gap-6 text-white">
        <p className="text-white/40 text-sm tracking-widest uppercase">Project not found</p>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:opacity-60 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </button>
      </div>
    );
  }

  const p = project;

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: '#060606',
        color: '#fff',
        fontFamily: 'Inter, sans-serif',
        opacity: pageVisible ? 1 : 0,
        transform: pageVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
    >
      {/* ════════════════════════════════════════════════════
          TOP BAR
      ════════════════════════════════════════════════════ */}
      <div
        className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 py-4"
        style={{
          background: 'rgba(6,6,6,0.88)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Back breadcrumb */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase group"
          style={{ color: 'rgba(255,255,255,0.35)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform duration-200" />
          <span className="group-hover:text-white transition-colors duration-200">Back</span>
          <ChevronRight className="w-3 h-3 opacity-40" />
          <span style={{ color: p.color }}>{p.caption}</span>
        </button>

        {/* Prev / Next */}
        <div className="hidden md:flex items-center gap-4">
          {prevProject && (
            <button
              onClick={() => navigate(`/project/${prevProject.id}`)}
              className="flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase transition-opacity duration-200 hover:opacity-60"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              <ArrowLeft className="w-3 h-3" /> Prev
            </button>
          )}
          {nextProject && (
            <button
              onClick={() => navigate(`/project/${nextProject.id}`)}
              className="flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase transition-opacity duration-200 hover:opacity-60"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Next <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          HERO IMAGE BANNER
      ════════════════════════════════════════════════════ */}
      <div className="relative w-full" style={{ height: 'clamp(300px, 58vh, 700px)' }}>
        <img
          src={p.src}
          alt={p.alt}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.48) saturate(1.1)' }}
        />

        {/* Gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #060606 0%, rgba(6,6,6,0.65) 40%, rgba(6,6,6,0.08) 100%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 100% at 15% 100%, rgba(${p.accentRgb},0.20) 0%, transparent 65%)`,
          }}
        />

        {/* Bottom accent line */}
        <div
          className="absolute inset-x-0 bottom-0 h-[3px]"
          style={{ background: `linear-gradient(to right, transparent 0%, ${p.color} 30%, ${p.color} 70%, transparent 100%)` }}
        />

        {/* Text overlay */}
        <div className="absolute inset-x-0 bottom-0 px-8 md:px-14 pb-12 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-[10px] font-extrabold tracking-[0.35em] uppercase px-3 py-1.5 rounded-full"
              style={{
                border: `1px solid rgba(${p.accentRgb},0.45)`,
                color: p.color,
                background: `rgba(${p.accentRgb},0.1)`,
              }}
            >
              {p.tag}
            </span>
            <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold">{p.year}</span>
            {p.duration && (
              <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-semibold">— {p.duration}</span>
            )}
          </div>

          <h1
            className="font-playfair leading-[0.88] tracking-tight text-white"
            style={{ fontSize: 'clamp(44px, 8vw, 110px)' }}
          >
            {p.caption}
          </h1>

          <p className="max-w-2xl text-base md:text-lg leading-relaxed text-white/55">
            {p.summary}
          </p>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          META STRIP
      ════════════════════════════════════════════════════ */}
      <div
        className="px-8 md:px-14 py-8"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/22">Role</span>
            <span className="text-sm font-semibold text-white/80 leading-snug">{p.role}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/22">Client</span>
            <span className="text-sm font-semibold text-white/80">{p.client}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/22">Year</span>
            <span className="text-sm font-semibold text-white/80">{p.year}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/22">Live Site</span>
            <a
              href={p.liveUrl ?? '#'}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm font-bold transition-opacity duration-200 hover:opacity-60 w-fit"
              style={{ color: p.color }}
            >
              Visit Project <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          MAIN CONTENT — two-column
      ════════════════════════════════════════════════════ */}
      <div className="px-8 md:px-14 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-28">

          {/* ─── LEFT SIDEBAR ─── */}
          <aside className="lg:w-[280px] xl:w-[320px] flex-shrink-0">
            <div className="lg:sticky lg:top-24 flex flex-col gap-10">

              {/* Tech Stack */}
              <div>
                <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-[0.08em] cursor-default"
                      style={{
                        border: `1px solid rgba(${p.accentRgb},0.3)`,
                        background: `rgba(${p.accentRgb},0.07)`,
                        color: 'rgba(255,255,255,0.72)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Services */}
              {p.services && (
                <div>
                  <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-4">
                    Services
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {p.services.map((s, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-white/55">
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

              {/* Live CTA */}
              <a
                href={p.liveUrl ?? '#'}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 w-fit text-[11px] font-extrabold tracking-[0.2em] uppercase"
                style={{ color: p.color }}
              >
                <span className="group-hover:underline underline-offset-4">View Live Project</span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                  style={{ border: `1px solid rgba(${p.accentRgb},0.4)` }}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>
          </aside>

          {/* ─── RIGHT MAIN ─── */}
          <div className="flex-1 min-w-0 flex flex-col gap-20">

            {/* Full Description */}
            <div>
              <div
                className="h-px w-16 mb-8"
                style={{ background: `linear-gradient(to right, ${p.color}, transparent)` }}
              />
              <p className="text-xl md:text-2xl lg:text-[1.65rem] font-light leading-relaxed text-white/65">
                {p.fullDescription}
              </p>
            </div>

            {/* ── METRICS GRID ── */}
            {p.metrics && (
              <div ref={metricsRef}>
                <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-8">
                  Impact & Results
                </h3>
                <div
                  className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden"
                  style={{
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 20,
                  }}
                >
                  {p.metrics.map((m, i) => (
                    <div
                      key={i}
                      className="relative flex flex-col justify-center p-6 md:p-8 group"
                      style={{ background: 'rgba(255,255,255,0.025)' }}
                    >
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at 50% 100%, rgba(${p.accentRgb},0.18), transparent 70%)`,
                        }}
                      />
                      <div
                        className="font-playfair leading-none mb-2"
                        style={{ fontSize: 'clamp(28px, 3.5vw, 52px)' }}
                      >
                        <Counter target={m.value} color={p.color} run={metricsVisible} />
                        {m.suffix && (
                          <span className="text-lg font-light text-white/28 ml-1">{m.suffix}</span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/32 leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── CHALLENGES ── */}
            {p.challenges && (
              <div>
                <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 mb-8">
                  Challenges & Solutions
                </h3>
                <div className="flex flex-col gap-5">
                  {p.challenges.map((c, i) => (
                    <div
                      key={i}
                      className="relative p-8 md:p-10 rounded-2xl overflow-hidden group"
                      style={{
                        border: '1px solid rgba(255,255,255,0.07)',
                        background: 'rgba(255,255,255,0.022)',
                      }}
                    >
                      {/* Side accent */}
                      <div
                        className="absolute left-0 top-8 bottom-8 w-[3px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: p.color }}
                      />
                      {/* Ghost number */}
                      <span
                        className="font-playfair absolute right-8 top-4 opacity-[0.06] leading-none select-none"
                        style={{ fontSize: 'clamp(60px,8vw,90px)', color: p.color }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="pl-6 relative z-10">
                        <h4 className="text-base md:text-lg font-bold text-white mb-3">{c.title}</h4>
                        <p className="text-white/52 text-sm md:text-base leading-relaxed">{c.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── OUTCOME ── */}
            {p.outcome && (
              <div
                className="relative p-8 md:p-12 rounded-3xl overflow-hidden"
                style={{
                  border: `1px solid rgba(${p.accentRgb},0.2)`,
                  background: `linear-gradient(135deg, rgba(${p.accentRgb},0.07) 0%, rgba(6,6,6,0) 60%)`,
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse 60% 80% at 0% 0%, rgba(${p.accentRgb},0.14), transparent)`,
                  }}
                />
                <div className="relative z-10">
                  <span
                    className="text-[9px] font-extrabold tracking-[0.3em] uppercase mb-4 block"
                    style={{ color: p.color }}
                  >
                    Outcome
                  </span>
                  <p className="text-lg md:text-xl font-light leading-relaxed text-white/72">
                    {p.outcome}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          GALLERY
      ════════════════════════════════════════════════════ */}
      <div className="px-8 md:px-14 pb-20 max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-10">
          <h3 className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-white/25 whitespace-nowrap">
            Visual Gallery
          </h3>
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {p.gallery.map((imgUrl, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group ${i === 0 ? 'md:col-span-2' : ''}`}
              style={{
                borderRadius: 20,
                border: '1px solid rgba(255,255,255,0.07)',
                aspectRatio: i === 0 ? '16/9' : '4/3',
              }}
            >
              <img
                src={imgUrl}
                alt={`${p.caption} screenshot ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(to top, rgba(${p.accentRgb},0.28), transparent 55%)`,
                }}
              />
              <span
                className="absolute top-4 left-4 text-[9px] font-extrabold tracking-[0.3em] uppercase px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `rgba(${p.accentRgb},0.15)`,
                  border: `1px solid rgba(${p.accentRgb},0.35)`,
                  color: p.color,
                }}
              >
                {String(i + 1).padStart(2, '0')} / {p.gallery.length}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          NEXT PROJECT FOOTER
      ════════════════════════════════════════════════════ */}
      {nextProject && (
        <div
          onClick={() => {
            setMetricsVisible(false);
            navigate(`/project/${nextProject.id}`);
          }}
          className="group cursor-pointer relative overflow-hidden mx-8 md:mx-14 mb-16 rounded-3xl"
          style={{
            border: '1px solid rgba(255,255,255,0.07)',
            background: 'rgba(255,255,255,0.025)',
          }}
        >
          {/* Blurred BG image */}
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
              <span className="text-[9px] font-extrabold tracking-[0.4em] uppercase text-white/28 block mb-3">
                Next Project
              </span>
              <h2
                className="font-playfair text-white group-hover:opacity-80 transition-opacity duration-300"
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
    </div>
  );
};

export default ProjectPage;
