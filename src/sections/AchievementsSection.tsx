import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    id: 1,
    title: '1st Runner-Up',
    event: 'OCTS Hackathon · Most Impactful Solution',
    description: 'Awarded Most Impactful Solution for Botzy AI — an autonomous AI business research agent discovering, scraping, deduplicating, and verifying local business data across 17+ live web sources using Playwright, OCR, and Local LLMs.',
    date: 'OCTS Hackathon',
    accent: '#D94436',
    icon: (
      <svg className="w-10 h-10 md:w-14 md:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    id: 2,
    title: '1st Prize Winner',
    event: 'SASTRA TECH FEST 2025 · Agro IQ AI',
    description: 'Secured 1st Prize at SASTRA TECH FEST 2025 for Agro IQ AI, applying Deep Learning, CNNs, and Computer Vision to deliver real-time crop diagnostics and actionable agricultural insights.',
    date: 'SASTRA · 2025',
    accent: '#F59E0B',
    icon: (
      <svg className="w-10 h-10 md:w-14 md:h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )
  }
];

const AchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered fade up for cards
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className="relative w-full py-24 md:py-32 bg-[#080808] overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D94436]/5 via-[#080808] to-[#080808] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2
              className="font-playfair uppercase text-white mb-4"
              style={{
                fontSize: 'clamp(48px, 8vw, 120px)',
                letterSpacing: '0.02em',
                lineHeight: 1.0,
              }}
            >
              <HeadingReveal text="Achievements" cursiveLastWord />
            </h2>
            <span className="font-inter text-xs md:text-sm uppercase tracking-[0.2em] text-white/40">
              Milestones & Recognition
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group relative flex flex-col justify-between p-8 md:p-12 min-h-[400px] rounded-[32px] bg-white/[0.02] border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-700 hover:-translate-y-2"
              style={{ '--accent': achievement.accent } as React.CSSProperties}
            >
              {/* Glow Hover Background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 120%, ${achievement.accent}20, transparent 70%)` }}
              />
              
              {/* Border Glow */}
              <div 
                className="absolute inset-0 border-2 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ borderColor: `${achievement.accent}40` }}
              />

              <div className="relative z-10">
                <div 
                  className="mb-8 inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/[0.03] border border-white/10 text-white/80 group-hover:scale-110 transition-transform duration-700"
                  style={{ color: achievement.accent }}
                >
                  {achievement.icon}
                </div>
                
                <h3 className="text-white font-playfair text-3xl md:text-4xl mb-2">{achievement.title}</h3>
                <h4 
                  className="font-inter text-lg md:text-xl font-medium tracking-wide mb-6"
                  style={{ color: achievement.accent }}
                >
                  {achievement.event}
                </h4>
                
                <p className="text-white/60 font-inter leading-relaxed text-sm md:text-base">
                  {achievement.description}
                </p>
              </div>

              <div className="relative z-10 mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-white/40 font-mono text-sm tracking-widest uppercase">{achievement.date}</span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: achievement.accent }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
