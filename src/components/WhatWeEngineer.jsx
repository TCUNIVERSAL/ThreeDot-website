import React, { useState, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Workflow, Code2, Cloud, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  Sparkles,
  Workflow,
  Code2,
  Cloud,
};

const CYCLE_MS = 2400;

// TODO: Replace placeholder images with real production screenshots before launch
const ENGINEER_DATA = [
  {
    id: 'ai-systems',
    label: 'AI Systems',
    icon: 'Sparkles',
    tint: 'rgba(184, 134, 40, 0.32)', // Warm Gold
    desc: 'Applied AI built around a real workflow, not a demo — models wired into the tools your team already uses.',
    image: '/what-we-engineer/ai-systems.jpg',
    badge: 'AUTONOMOUS AGENTS',
  },
  {
    id: 'automation-engines',
    label: 'Automation Engines',
    icon: 'Workflow',
    tint: 'rgba(140, 98, 24, 0.32)', // Deep Gold
    desc: 'Multi-step processes handled end-to-end — the manual work between your systems, removed.',
    image: '/what-we-engineer/automation.jpg',
    badge: '24/7 PIPELINES',
  },
  {
    id: 'custom-software',
    label: 'Custom Software',
    icon: 'Code2',
    tint: 'rgba(215, 160, 58, 0.32)', // Bright Gold
    desc: 'Internal tools and platforms built for how your business actually operates, not retrofitted from a template.',
    image: '/what-we-engineer/custom-software.jpg',
    badge: 'ENTERPRISE ARCHITECTURE',
  },
  {
    id: 'cloud-infra',
    label: 'Cloud Infrastructure',
    icon: 'Cloud',
    tint: 'rgba(158, 106, 24, 0.32)', // Muted Gold
    desc: 'Infrastructure that scales without a rebuild — secure, monitored, and built to hand off cleanly.',
    image: '/what-we-engineer/cloud-infra.jpg',
    badge: 'HIGH-THROUGHPUT',
  },
];

export default function WhatWeEngineer() {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // GSAP Entrance Stagger on Scroll
  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const validRows = rowRefs.current.filter(Boolean);
      if (validRows.length === 0) return;

      gsap.fromTo(
        validRows,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  // Auto-Cycle Timer Management
  const restartTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prefersReducedMotion) return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ENGINEER_DATA.length);
    }, CYCLE_MS);
  };

  useEffect(() => {
    restartTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    restartTimer();
  };

  const active = ENGINEER_DATA[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="what-we-engineer"
      className="bg-[#f6f3ed] dark:bg-[#111315] py-24 sm:py-28 md:py-32 border-b border-[#e2ddd5] dark:border-white/10 relative overflow-hidden transition-colors duration-400"
    >
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
        
        {/* Section Header */}
        <div className="max-w-[850px] mb-14 sm:mb-16">
          <div className="eyebrow text-[#b88628] flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]" />
            <span>WHAT WE ENGINEER</span>
          </div>
          <h2 className="font-heading font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.04] tracking-[-0.05em] text-[#111315] dark:text-white">
            Technology designed around the way your business operates.
          </h2>
        </div>

        {/* ─── DESKTOP / TABLET SPLIT INTERACTION (≥768px) ─── */}
        <div className="hidden md:grid md:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-start relative">
          
          {/* Left Column: Interactive Category List */}
          <ul className="list-none m-0 p-0 divide-y divide-[#e2ddd5] dark:divide-white/10">
            {ENGINEER_DATA.map((item, idx) => {
              const Icon = ICONS[item.icon];
              const isSelected = activeIndex === idx;

              return (
                <li
                  key={item.id}
                  ref={(el) => (rowRefs.current[idx] = el)}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => handleSelect(idx)}
                  onFocus={() => handleSelect(idx)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(idx);
                    }
                  }}
                  className={`group flex items-center justify-between py-6 cursor-pointer transition-all duration-300 select-none ${
                    isSelected ? 'opacity-100 pl-2' : 'opacity-65 hover:opacity-100 hover:pl-2'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#111315] dark:bg-white text-[#b88628] dark:text-[#111315] shadow-xs'
                        : 'bg-[#ffffff] dark:bg-[#181a1c] text-[#55575b] dark:text-[#a3a099] border border-[#e2ddd5] dark:border-white/10 group-hover:border-[#b88628]'
                    }`}>
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span className={`text-[19px] lg:text-[22px] font-heading transition-colors ${
                      isSelected ? 'font-bold text-[#111315] dark:text-white' : 'font-semibold text-[#55575b] dark:text-[#a3a099] group-hover:text-[#111315] dark:group-hover:text-white'
                    }`}>
                      {item.label}
                    </span>
                  </div>

                  <span className={`text-[11px] font-mono tracking-wider font-bold transition-all duration-300 flex items-center gap-1.5 ${
                    isSelected ? 'text-[#b88628] opacity-100' : 'text-[#8e8a80] opacity-50 group-hover:opacity-100'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#b88628]' : 'bg-[#8e8a80]'}`} />
                    EXPLORE
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Right Column: Floating Preview Card & Synchronized Description */}
          <div className="relative">
            {/* Ambient Radial Color Glow Blob */}
            <div
              className="absolute -inset-8 rounded-3xl blur-3xl opacity-40 transition-colors duration-500 pointer-events-none"
              style={{ backgroundColor: active.tint }}
            />

            {/* Elevated Preview Image Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#e2ddd5] dark:border-white/10 bg-[#111315] shadow-[0_20px_50px_rgba(17,19,21,0.08)] h-[300px] lg:h-[340px]">
              {ENGINEER_DATA.map((item, idx) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    idx === activeIndex
                      ? 'opacity-100 translate-y-0 scale-100 z-10'
                      : 'opacity-0 translate-y-2 scale-[0.97] z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
                  />
                  <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-between bg-gradient-to-t from-[#111315] via-[#111315]/40 to-transparent">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/15">
                        {item.badge}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#b88628] animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-[#b88628] font-bold mb-1 uppercase tracking-wider">
                        {item.label}
                      </div>
                      <div className="text-xl lg:text-2xl font-bold font-heading text-white tracking-tight">
                        Production Implementation
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Synchronized Description Panel */}
            <p
              className="relative z-10 mt-6 text-[#55575b] dark:text-[#a3a099] text-[15px] lg:text-[16px] leading-[1.7] max-w-[44ch] transition-all duration-400"
              aria-live="polite"
            >
              {active.desc}
            </p>
          </div>

        </div>

        {/* ─── MOBILE ACCORDION INLINE FLOW (<768px) ─── */}
        <div className="block md:hidden space-y-4">
          {ENGINEER_DATA.map((item, idx) => {
            const Icon = ICONS[item.icon];
            const isSelected = activeIndex === idx;

            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#ffffff] dark:bg-[#181a1c] border-[#b88628] shadow-md'
                    : 'bg-[#ffffff]/70 dark:bg-[#181a1c]/70 border-[#e2ddd5] dark:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-[#111315] dark:bg-white text-[#b88628] dark:text-[#111315]' : 'bg-[#f6f3ed] dark:bg-white/10 text-[#55575b] dark:text-[#a3a099]'
                    }`}>
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <span className="text-[17px] font-heading font-bold text-[#111315] dark:text-white">
                      {item.label}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-[#b88628]/15 text-[#b88628]' : 'text-[#8e8a80]'
                  }`}>
                    {isSelected ? 'ACTIVE' : 'EXPLORE'}
                  </span>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-[#e2ddd5]/80 dark:border-white/10 space-y-3">
                    <div className="relative rounded-xl overflow-hidden h-44 bg-[#111315]">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                      />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-[#111315] to-transparent">
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-white/10 text-white w-fit">
                          {item.badge}
                        </span>
                        <div className="text-white font-heading font-bold text-sm">
                          {item.label} System
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-[#55575b] dark:text-[#a3a099] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
