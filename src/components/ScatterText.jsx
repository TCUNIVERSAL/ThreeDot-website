import React, { useRef } from 'react';
import gsap from 'gsap';

export default function ScatterText({
  text,
  children,
  className = '',
  scatterY = 8,
  scatterX = 2,
  scatterRot = 14,
}) {
  const containerRef = useRef(null);
  const charsRef = useRef([]);

  const content = text || (typeof children === 'string' ? children : '');
  const characters = content.split('');

  const handleMouseEnter = () => {
    if (!charsRef.current.length) return;
    charsRef.current.forEach((char) => {
      if (!char) return;
      gsap.to(char, {
        y: gsap.utils.random(-scatterY, scatterY),
        x: gsap.utils.random(-scatterX, scatterX),
        rotation: gsap.utils.random(-scatterRot, scatterRot),
        scale: gsap.utils.random(0.95, 1.05),
        duration: 0.3,
        ease: 'back.out(2)',
        overwrite: 'auto',
      });
    });
  };

  const handleMouseLeave = () => {
    if (!charsRef.current.length) return;
    gsap.to(charsRef.current, {
      y: 0,
      x: 0,
      rotation: 0,
      scale: 1,
      duration: 0.45,
      ease: 'elastic.out(1, 0.45)',
      stagger: 0.015,
      overwrite: 'auto',
    });
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`scatter-target inline-block select-none cursor-pointer ${className}`}
    >
      {characters.map((char, i) => (
        <span
          key={i}
          ref={(el) => (charsRef.current[i] = el)}
          className="char-item inline-block will-change-transform whitespace-pre"
          style={{ transformOrigin: '50% 100%' }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
