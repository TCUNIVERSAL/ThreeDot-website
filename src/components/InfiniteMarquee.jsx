import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * InfiniteMarquee — Continuous horizontal scrolling text strip
 * Replicates Weichie's infinite marquee pattern with smooth GSAP animation
 *
 * @param {string[]} items - Array of text items to display
 * @param {string} separator - Character between items (default: "•")
 * @param {number} speed - Duration for one full cycle in seconds (default: 30)
 * @param {boolean} reverse - Scroll right-to-left if false, left-to-right if true
 * @param {string} className - Additional classes for the container
 */
export default function InfiniteMarquee({
  items = [],
  separator = '•',
  speed = 30,
  reverse = false,
  className = '',
  textClassName = '',
}) {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Duplicate content for seamless loop
    const content = track.querySelector('.marquee-content');
    if (!content) return;

    // Get the width of one set of items
    const contentWidth = content.offsetWidth;

    // Set starting position based on direction
    gsap.set(track, { x: reverse ? -contentWidth : 0 });

    // Animate
    tweenRef.current = gsap.to(track, {
      x: reverse ? 0 : -contentWidth,
      duration: speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => {
          return reverse
            ? ((parseFloat(x) % contentWidth) + contentWidth) % contentWidth
            : parseFloat(x) % contentWidth;
        }),
      },
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [items, speed, reverse]);

  if (!items.length) return null;

  const itemsWithSeparator = items
    .map((item) => item)
    .join(` ${separator} `)
    .concat(` ${separator} `);

  return (
    <div
      className={`overflow-hidden whitespace-nowrap select-none ${className}`}
      aria-hidden="true"
    >
      <div ref={trackRef} className="inline-flex">
        <span
          className={`marquee-content inline-block font-heading font-extrabold tracking-[-0.04em] text-[var(--charcoal)] opacity-[0.06] ${textClassName}`}
          style={{ fontSize: 'var(--fs-xl)' }}
        >
          {itemsWithSeparator}
        </span>
        <span
          className={`inline-block font-heading font-extrabold tracking-[-0.04em] text-[var(--charcoal)] opacity-[0.06] ${textClassName}`}
          style={{ fontSize: 'var(--fs-xl)' }}
        >
          {itemsWithSeparator}
        </span>
      </div>
    </div>
  );
}
