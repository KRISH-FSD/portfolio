import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeadingReveal from '@/components/HeadingReveal';

gsap.registerPlugin(ScrollTrigger);

const journeyData = [
  {
    id: 1,
    year: '2023 - Present',
    title: '[Your Internship Title]',
    company: '[Company Name]',
    description: 'Describe your key responsibilities, achievements, and the technologies you used during this internship.',
    type: 'experience',
  },
  {
    id: 2,
    year: '2019 - 2023',
    title: '[Your College Degree, e.g., B.S. Computer Science]',
    company: '[University Name]',
    description: 'Include your GPA (if high), relevant coursework, honors, or major projects completed during your degree.',
    type: 'education',
  },
  {
    id: 3,
    year: '2022',
    title: '[Certification Name]',
    company: '[Issuing Organization]',
    description: 'Briefly mention what this certification proves or the skills you acquired to earn it.',
    type: 'certification',
  },
  {
    id: 4,
    year: '2021',
    title: '[Award / Achievement]',
    company: '[Event or Organization]',
    description: 'Details about the award, hackathon win, or major milestone you achieved.',
    type: 'achievement',
  }
];

const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animate the glowing progress line
      if (progressRef.current && lineRef.current) {
        gsap.to(progressRef.current, {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          }
        });
      }

      // 2. Animate the cards sliding in
      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        const isLeft = i % 2 === 0;
        
        gsap.fromTo(
          item,
          { 
            opacity: 0, 
            x: isLeft ? -50 : 50,
            y: 30
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full bg-[#080808] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16 md:mb-24">
        <h2
          className="font-playfair uppercase text-white mb-4"
          style={{
            fontSize: 'clamp(48px, 8vw, 120px)',
            letterSpacing: '0.02em',
            lineHeight: 1.0,
          }}
        >
          <HeadingReveal text="The Journey" cursiveLastWord />
        </h2>
        <span className="font-inter text-xs md:text-sm uppercase tracking-[0.2em] text-white/40">
          Experience, Education & Achievements
        </span>
      </div>

      <div className="relative max-w-[1000px] mx-auto px-6">
        {/* The Central Timeline Line */}
        <div 
          ref={lineRef}
          className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 rounded-full overflow-hidden"
        >
          {/* The Glowing Progress */}
          <div 
            ref={progressRef}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent via-[#D94436] to-[#D94436] rounded-full"
            style={{ height: '0%', boxShadow: '0 0 20px 2px rgba(217, 68, 54, 0.5)' }}
          />
        </div>

        {/* Timeline Items */}
        <div className="relative z-10 flex flex-col gap-12 md:gap-24">
          {journeyData.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div 
                key={item.id}
                ref={(el) => (itemsRef.current[i] = el)}
                className={`relative flex flex-col md:flex-row w-full items-start md:items-center ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Dot (Mobile: stays left, Desktop: centers) */}
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-4 h-4 rounded-full bg-[#080808] border-2 border-[#D94436] -translate-x-[7px] md:-translate-x-1/2 md:-translate-y-1/2 z-20 shadow-[0_0_15px_rgba(217,68,54,0.6)]" />

                {/* The Card */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="group relative p-8 rounded-[24px] bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.05] hover:border-[#D94436]/50 transition-all duration-500 cursor-default">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D94436]/0 to-[#D94436]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[24px] pointer-events-none" />
                    
                    <div className="flex flex-col gap-2 relative z-10">
                      <span className="text-[#D94436] font-mono text-sm tracking-widest">{item.year}</span>
                      <h3 className="text-white text-2xl font-playfair tracking-wide">{item.title}</h3>
                      <h4 className="text-white/60 text-sm font-inter uppercase tracking-widest mb-2">{item.company}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
