import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null);
  const brandRef = useRef(null);
  const subRef = useRef(null);
  const barRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  const dismiss = () => {
    document.body.classList.remove('is-loading');
    if (preloaderRef.current) {
      gsap.to(preloaderRef.current, {
        y: '-100%',
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: () => {
          setIsDismissed(true);
          sessionStorage.setItem('threedot_intro_shown', 'true');
          if (onComplete) onComplete();
        },
      });
    } else {
      setIsDismissed(true);
      if (onComplete) onComplete();
    }
  };

  useEffect(() => {
    // Check if already shown in this session
    if (sessionStorage.getItem('threedot_intro_shown')) {
      setIsDismissed(true);
      if (onComplete) onComplete();
      return;
    }

    document.body.classList.add('is-loading');

    // 1. Initial State
    if (brandRef.current) gsap.set(brandRef.current, { y: '110%' });
    if (subRef.current) gsap.set(subRef.current, { opacity: 0, y: 10 });

    // 2. Counter animation loop
    let currentVal = 0;
    const interval = setInterval(() => {
      currentVal += Math.floor(Math.random() * 8) + 4;
      if (currentVal >= 100) {
        currentVal = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(dismiss, 350);
      } else {
        setProgress(currentVal);
      }
    }, 45);

    // 3. GSAP visual reveals
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    if (brandRef.current) {
      tl.to(brandRef.current, {
        y: '0%',
        duration: 0.8,
        delay: 0.1,
      });
    }

    if (subRef.current) {
      tl.to(
        subRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
        },
        '-=0.4'
      );
    }

    // 4. Absolute fallback safety timeout (guarantees curtain lifts after 2.4s no matter what)
    const fallbackTimeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      dismiss();
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(fallbackTimeout);
      tl.kill();
      document.body.classList.remove('is-loading');
    };
  }, []);

  if (isDismissed) return null;

  return (
    <div
      ref={preloaderRef}
      id="preloader"
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex flex-col justify-between p-8 md:p-14 bg-[#0d0e0e] text-[#f6f3ed] cursor-pointer select-none transition-colors"
      title="Click anywhere to skip intro"
    >
      {/* Top Branding / Meta */}
      <div className="flex justify-between items-center text-xs font-mono uppercase tracking-widest text-[#8e8a80]">
        <span>ThreeDot / Digital Engineering</span>
        <span>EST. 2026</span>
      </div>

      {/* Center Brand Typography Reveal */}
      <div className="my-auto">
        <div className="overflow-hidden inline-block py-1">
          <h1
            ref={brandRef}
            className="font-heading font-extrabold text-[clamp(48px,8vw,96px)] tracking-[-0.055em] text-[#ffffff] uppercase leading-none"
          >
            THREE<span className="text-[#b88628]">•</span>DOT
          </h1>
        </div>
        <p
          ref={subRef}
          className="text-xs sm:text-sm font-mono tracking-[0.22em] text-[#8e8a80] mt-3 uppercase"
        >
          Autonomous Systems & Software Architecture
        </p>
      </div>

      {/* Bottom Counter & Progress Bar */}
      <div>
        <div className="flex justify-between items-end mb-4 font-mono">
          <span className="text-xs uppercase tracking-widest text-[#8e8a80] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b88628] animate-pulse" />
            Loading Production Modules
          </span>
          <span className="text-3xl md:text-4xl font-bold font-mono tracking-tighter text-[#ffffff]">
            {progress.toString().padStart(2, '0')}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-[2px] bg-white/10 relative overflow-hidden rounded-full">
          <div
            ref={barRef}
            className="h-full bg-[#b88628] transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
