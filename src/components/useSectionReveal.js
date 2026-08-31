import { useEffect, useRef } from 'react';

/**
 * useSectionReveal — IntersectionObserver-based section reveal
 * Adds 'is-visible' class when element scrolls into view
 * Used with the .section-reveal CSS class for fade-up entrance
 */
export default function useSectionReveal(options = {}) {
  const ref = useRef(null);

  const {
    threshold = 0.12,
    rootMargin = '0px 0px -60px 0px',
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Add the base class
    el.classList.add('section-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}
