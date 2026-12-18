import React, { Suspense, useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
}

const LazySection: React.FC<LazySectionProps> = ({
  children,
  minHeight = '320px',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shouldRender) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          // Trigger smooth fade-in transform
          requestAnimationFrame(() => setIsVisible(true));
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div
      ref={ref}
      className="lazy-section-shell transition-all duration-700 ease-out"
      style={{
        minHeight: shouldRender ? undefined : minHeight,
        opacity: isVisible ? 1 : 0.2,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      {shouldRender ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
};

export default LazySection;
