import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  lenisRef: React.MutableRefObject<any>;
}

const Navigation: React.FC<NavigationProps> = ({ lenisRef }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState('#hero');

  const navLinks = [
    { label: 'About', target: '#about' },
    { label: 'Skills', target: '#skills' },
    { label: 'Work', target: '#portfolio' },
    { label: 'Process', target: '#process' },
    { label: 'Contact', target: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['#hero', ...navLinks.map((link) => link.target)];
      let current = '#hero';

      sections.forEach((target) => {
        const el = document.querySelector(target);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = target;
        }
      });

      if (current) {
        setActiveTarget(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -80, duration: 1.2 });
    }
  };

  return (
    <>
      <nav
        className={`fixed left-0 right-0 top-0 z-[80] w-full flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
          scrolled ? 'px-6 py-4' : 'px-8 py-8 md:px-12 md:py-10'
        }`}
      >
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="pointer-events-auto group font-playfair text-xl md:text-2xl font-bold uppercase tracking-[0.15em] text-white transition-transform duration-500 hover:scale-105"
          aria-label="Go to hero section"
        >
          Krish<span className="text-[#D94436]">.</span>
        </a>

        {/* Desktop Nav - Floating Glass Pill */}
        <div 
          className={`absolute left-1/2 -translate-x-1/2 pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled 
              ? 'bg-[#0E0A0B]/60 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] scale-100' 
              : 'bg-transparent border border-transparent scale-105 translate-y-1'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.target}
              onClick={(e) => handleNavClick(e, link.target)}
              className={`relative px-6 py-2.5 rounded-full font-inter text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeTarget === link.target
                  ? 'text-black bg-white shadow-lg'
                  : 'text-white/50 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side spacer for flex balance (optional, or just absolute center is enough) */}
        {/* Since brand is on the left and pill is absolute center, we don't strictly need a right spacer, but we can put the mobile hamburger here */}
        
        {/* Mobile Hamburger */}
        <button
          className="pointer-events-auto relative z-[90] flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 md:hidden bg-[#0E0A0B]/60 backdrop-blur-xl border-white/10 text-white hover:bg-white/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 z-[70] flex flex-col justify-center bg-[#0E0A0B]/95 backdrop-blur-2xl px-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-6">
          {[{ label: 'Home', target: '#hero' }, ...navLinks].map((link, i) => (
            <a
              key={link.label}
              href={link.target}
              onClick={(e) => handleNavClick(e, link.target)}
              className={`group flex items-end gap-4 font-playfair text-4xl sm:text-5xl font-medium uppercase tracking-[0.05em] transition-all duration-500 ${
                activeTarget === link.target
                  ? 'text-white'
                  : 'text-white/40 hover:text-white'
              }`}
              style={{
                transitionDelay: mobileOpen ? `${i * 0.06}s` : '0s',
                transform: mobileOpen ? 'translateY(0)' : 'translateY(40px)',
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              <span className="font-inter text-xs font-bold tracking-[0.2em] text-[#D94436] mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                0{i + 1}
              </span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default React.memo(Navigation);
