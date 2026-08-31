import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * AnimatedCounter — Weichie-style scroll-triggered counting animation.
 * Counts from 0 to `target` when scrolled into view, with GSAP eased interpolation.
 * Used in Services hero, Footer stats, and About page.
 */
export default function AnimatedCounter({
  target = 128,
  suffix = '+',
  duration = 2,
  className = '',
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration,
            ease: 'power2.out',
            onUpdate() {
              setCount(Math.round(obj.val));
            },
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix && <span className="opacity-70">{suffix}</span>}
    </span>
  );
}
