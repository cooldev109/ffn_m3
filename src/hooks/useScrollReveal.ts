import { useEffect, useRef, useState } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {},
) {
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0,
  } = options;

  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);

    return () => {
      observer.unobserve(el);
    };
  }, [threshold, rootMargin, triggerOnce]);

  const style: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.98)',
    transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
    willChange: 'opacity, transform',
  };

  return { ref, isVisible, style };
}

export function useStaggerReveal<T extends HTMLElement>(
  count: number,
  baseDelay: number = 100,
) {
  const refs = useRef<(T | null)[]>([]);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(count).fill(false),
  );

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    refs.current.forEach((el, idx) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => {
              const next = [...prev];
              next[idx] = true;
              return next;
            });
            observer.unobserve(el);
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [count]);

  const setRef = (index: number) => (el: T | null) => {
    refs.current[index] = el;
  };

  const getStyle = (index: number): React.CSSProperties => ({
    opacity: visibleItems[index] ? 1 : 0,
    transform: visibleItems[index] ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.98)',
    transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * baseDelay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * baseDelay}ms`,
    willChange: 'opacity, transform',
  });

  return { setRef, getStyle, visibleItems };
}