import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TiltCardOptions {
  maxRotationX?: number;
  maxRotationY?: number;
  perspective?: number;
  glowColor?: string;
  transitionDuration?: number;
}

export function useTiltCard<T extends HTMLElement>(options: TiltCardOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;

    const {
      maxRotationX = 15,
      maxRotationY = 15,
      glowColor = 'rgba(217, 68, 54, 0.12)',
      transitionDuration = 0.4,
    } = options;

    const container = card.parentElement;
    if (container) {
      container.style.perspective = `${options.perspective || 1000}px`;
    }
    card.style.transformStyle = 'preserve-3d';

    // Create shine element
    const shine = document.createElement('div');
    shine.className = 'shine';
    card.appendChild(shine);

    /* quickTo reuses a single tween — no GC churn on every mousemove */
    const setRotX = gsap.quickTo(card, 'rotateX', { duration: transitionDuration, ease: 'power3.out' });
    const setRotY = gsap.quickTo(card, 'rotateY', { duration: transitionDuration, ease: 'power3.out' });

    let lastTick = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTick < 16) return; // cap at 60fps
      lastTick = now;

      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const nx = (x - 0.5) * 2;
      const ny = (y - 0.5) * 2;

      setRotX(maxRotationX * ny);
      setRotY(-(maxRotationY * nx));

      shine.style.background = `radial-gradient(circle at ${50 + nx * 50}% ${50 + ny * 50}%, ${glowColor} 0%, transparent 80%)`;
    };

    const handleMouseLeave = () => {
      setRotX(0);
      setRotY(0);
    };

    card.addEventListener('mousemove', handleMouseMove, { passive: true });
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      if (shine.parentNode) shine.parentNode.removeChild(shine);
    };
  }, []);

  return ref;
}
