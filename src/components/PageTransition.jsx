import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

/**
 * PageTransition — GSAP-powered route transition wrapper
 * Mimics Barba.js page transitions with fade + slide
 */
export default function PageTransition({ children }) {
  const location = useLocation();
  const containerRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // Skip animation on first mount (initial page load)
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Quick entrance animation on route change
    const el = containerRef.current;
    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'all',
      }
    );
  }, [location.pathname]);

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
}
