import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * HoverImagePreview — Weichie-style floating image that follows the cursor
 * within a list-preview row. Used on Services page for service row hover previews.
 */
export default function HoverImagePreview({ items = [], onItemClick }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const imageRef = useRef(null);
  const containerRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (imageRef.current && activeIndex >= 0) {
        gsap.to(imageRef.current, {
          x: e.clientX - containerRef.current.getBoundingClientRect().left + 24,
          y: e.clientY - containerRef.current.getBoundingClientRect().top - 140,
          duration: 0.4,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeIndex]);

  useEffect(() => {
    if (!imageRef.current) return;
    if (activeIndex >= 0) {
      gsap.to(imageRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: 'power3.out',
      });
    } else {
      gsap.to(imageRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.25,
        ease: 'power2.in',
      });
    }
  }, [activeIndex]);

  return (
    <div ref={containerRef} className="relative">
      {/* Floating preview image */}
      <div
        ref={imageRef}
        className="absolute pointer-events-none z-50 w-[280px] h-[180px] rounded-2xl overflow-hidden shadow-2xl opacity-0 hidden md:block"
        style={{ transform: 'scale(0.9)', willChange: 'transform, opacity' }}
      >
        {activeIndex >= 0 && items[activeIndex]?.image && (
          <img
            src={items[activeIndex].image}
            alt={items[activeIndex].name}
            className="w-full h-full object-cover"
          />
        )}
        {activeIndex >= 0 && !items[activeIndex]?.image && (
          <div className="w-full h-full bg-gradient-to-br from-[var(--gold)] to-[var(--gold-dark)] flex items-center justify-center">
            <span className="text-white text-4xl font-heading font-bold opacity-40">
              {items[activeIndex]?.name?.charAt(0) || '·'}
            </span>
          </div>
        )}
      </div>

      {/* List preview table */}
      <div className="divide-y divide-[var(--line)]">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={item.slug || i}
              type="button"
              onClick={() => onItemClick?.(item)}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(-1)}
              className="w-full flex items-center gap-6 py-6 md:py-8 px-4 md:px-6 text-left group cursor-pointer transition-colors duration-300 hover:bg-[var(--parchment-subtle)]"
            >
              {/* Index number */}
              <span className="text-[var(--muted)] font-mono text-sm w-8 shrink-0 group-hover:text-[var(--gold)] transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Icon */}
              {Icon && (
                <div className="w-10 h-10 rounded-xl bg-[rgba(184,134,40,0.08)] border border-[var(--gold)]/15 flex items-center justify-center text-[var(--gold)] shrink-0 group-hover:bg-[var(--gold)] group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
              )}

              {/* Name and description */}
              <div className="flex-1 min-w-0">
                <div className="font-heading font-bold text-[var(--charcoal)] group-hover:text-[var(--gold)] transition-colors" style={{ fontSize: 'var(--fs-xs)' }}>
                  {item.name}
                </div>
                {item.description && (
                  <p className="text-[var(--muted)] text-sm mt-1 line-clamp-1">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Arrow */}
              <svg className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--gold)] shrink-0 transition-all duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}
