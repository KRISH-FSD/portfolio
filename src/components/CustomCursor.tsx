import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    // Quick setters for better performance
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power3' });
    
    const xDotto = gsap.quickTo(cursorDot, 'x', { duration: 0, ease: 'none' });
    const yDotto = gsap.quickTo(cursorDot, 'y', { duration: 0, ease: 'none' });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xDotto(e.clientX);
      yDotto(e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Magnetic effect on links and buttons
    const handleMouseEnter = () => {
      gsap.to(cursor, { scale: 1.5, backgroundColor: 'transparent', borderColor: 'rgba(255, 255, 255, 0.8)', duration: 0.3 });
      gsap.to(cursorDot, { scale: 0, opacity: 0, duration: 0.2 });
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: 'transparent', borderColor: 'rgba(217, 68, 54, 0.5)', duration: 0.3 });
      gsap.to(cursorDot, { scale: 1, opacity: 1, duration: 0.2 });
    };

    const addHoverListeners = () => {
      const hoverElements = document.querySelectorAll('a, button, input, textarea, [data-cursor="hover"]');
      hoverElements.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Add listeners initially and on mutation (in case React renders new elements)
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      const hoverElements = document.querySelectorAll('a, button, input, textarea, [data-cursor="hover"]');
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Use a media query to disable custom cursor on touch devices
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  if (isTouchDevice) return null;

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-vermilion/50 rounded-full pointer-events-none mix-blend-difference transform -translate-x-1/2 -translate-y-1/2"
        style={{ zIndex: 10002 }}
      />
      <div 
        ref={cursorDotRef} 
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-vermilion rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
        style={{ zIndex: 10002 }}
      />
      <style>{`
        /* Hide default cursor globally on non-touch devices */
        @media (pointer: fine) {
          body, a, button, input, textarea {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
