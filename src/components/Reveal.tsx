import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const HIDDEN_STATE: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-8 scale-[0.98]',
  down: 'opacity-0 -translate-y-6 scale-[0.98]',
  left: 'opacity-0 -translate-x-8',
  right: 'opacity-0 translate-x-8',
  zoom: 'opacity-0 scale-95',
};

const VISIBLE_STATE = 'opacity-100 translate-x-0 translate-y-0 scale-100';

export function Reveal({
  children,
  delayMs = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const revealIfInViewport = () => {
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewportHeight * 0.94 && rect.bottom >= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (revealIfInViewport()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? VISIBLE_STATE : HIDDEN_STATE[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
