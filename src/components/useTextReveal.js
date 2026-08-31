import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useTextReveal — GSAP-powered text reveal hook
 * Splits element text into word > char spans and animates entrance
 * 
 * @param {Object} options
 * @param {number} options.delay - Delay before animation starts (seconds)
 * @param {boolean} options.onScroll - If true, triggers on scroll into view
 * @param {string} options.trigger - ScrollTrigger start position
 * @param {number} options.stagger - Stagger between chars
 * @param {number} options.duration - Animation duration
 * @param {string} options.ease - GSAP ease string
 * @param {boolean} options.splitWords - Split into words only (not chars)
 */
export function useTextReveal(options = {}) {
  const ref = useRef(null);

  const {
    delay = 0,
    onScroll = false,
    trigger = 'top 85%',
    stagger = 0.018,
    duration = 0.7,
    ease = 'power4.out',
    splitWords = false,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Save original text
    const originalText = el.textContent;
    if (!originalText.trim()) return;

    // Split into words, each word wrapped in overflow-hidden container
    const words = originalText.split(/\s+/).filter(Boolean);

    if (splitWords) {
      // Word-level split only
      el.innerHTML = words
        .map(
          (word) =>
            `<span class="reveal-word" style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em">` +
            `<span class="reveal-word-inner" style="display:inline-block;will-change:transform">${word}</span>` +
            `</span>`
        )
        .join(' ');

      const innerWords = el.querySelectorAll('.reveal-word-inner');
      const animConfig = {
        y: '110%',
        opacity: 0,
        duration: duration * 1.2,
        ease,
        stagger: stagger * 3,
        delay,
      };

      if (onScroll) {
        gsap.from(innerWords, {
          ...animConfig,
          scrollTrigger: { trigger: el, start: trigger, once: true },
        });
      } else {
        gsap.from(innerWords, animConfig);
      }
    } else {
      // Character-level split
      el.innerHTML = words
        .map((word) => {
          const chars = word
            .split('')
            .map(
              (ch) =>
                `<span class="reveal-char" style="display:inline-block;will-change:transform">${ch}</span>`
            )
            .join('');
          return `<span class="reveal-word" style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em">${chars}</span>`;
        })
        .join(
          '<span class="reveal-space" style="display:inline-block;width:0.3em"></span>'
        );

      const chars = el.querySelectorAll('.reveal-char');
      const animConfig = {
        y: '115%',
        opacity: 0,
        duration,
        ease,
        stagger,
        delay,
      };

      if (onScroll) {
        gsap.from(chars, {
          ...animConfig,
          scrollTrigger: { trigger: el, start: trigger, once: true },
        });
      } else {
        gsap.from(chars, animConfig);
      }
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
      // Restore original text on unmount to prevent memory leaks
      if (el) el.textContent = originalText;
    };
  }, [delay, onScroll, trigger, stagger, duration, ease, splitWords]);

  return ref;
}

/**
 * useRevealSequence — Coordinates staggered entrance of child elements
 * Similar to Weichie's data-reveal-sequence / data-reveal-chain system
 */
export function useRevealSequence(options = {}) {
  const ref = useRef(null);

  const {
    delay = 0,
    stagger = 0.12,
    duration = 0.8,
    ease = 'power3.out',
    onScroll = false,
    trigger = 'top 85%',
    selector = '[data-reveal]',
  } = options;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = container.querySelectorAll(selector);
    if (!children.length) return;

    const animConfig = {
      y: 24,
      opacity: 0,
      duration,
      ease,
      stagger,
      delay,
    };

    if (onScroll) {
      gsap.from(children, {
        ...animConfig,
        scrollTrigger: { trigger: container, start: trigger, once: true },
      });
    } else {
      gsap.from(children, animConfig);
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container) st.kill();
      });
    };
  }, [delay, stagger, duration, ease, onScroll, trigger, selector]);

  return ref;
}

export default useTextReveal;
