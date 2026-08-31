import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, ArrowUpRight } from 'lucide-react';

const WHAT_WE_ENGINEER_DATA = [
  {
    id: 'ai-systems',
    label: 'AI Systems & Autonomous Agents',
    icon: '✦',
    tint: 'rgba(184, 134, 40, 0.35)', // Warm ThreeDot Gold
    desc: 'Autonomous multi-agent pipelines, domain-adapted LLMs, RAG knowledge bases, and intelligent document extraction engines that execute complex operations in seconds.',
    image: '/what-we-engineer/ai-systems.jpg',
    tags: ['Multi-Agent Orchestration', 'RAG Pipelines', 'Document Intelligence']
  },
  {
    id: 'business-automation',
    label: 'Business Automation & WhatsApp Bots',
    icon: '🛒',
    tint: 'rgba(16, 185, 129, 0.28)', // Emerald
    desc: '24/7 background pipelines connecting your CRM, catalog checkout, payment gateways, and WhatsApp channels without manual handoffs or lost leads.',
    image: '/what-we-engineer/automation.jpg',
    tags: ['WhatsApp Business API', 'Lead Routing', 'Catalog Checkout']
  },
  {
    id: 'enterprise-erp',
    label: 'Enterprise ERP & Warehouse WMS',
    icon: '▦',
    tint: 'rgba(59, 130, 246, 0.28)', // Slate Blue
    desc: 'Aura WMS and custom enterprise platforms bringing multi-branch inventory, fulfillment tracking, order billing, and warehouse operations into one sub-second system.',
    image: '/what-we-engineer/custom-software.jpg',
    tags: ['Multi-Hub Inventory', 'Order Billing', 'Fulfillment Pipeline']
  },
  {
    id: 'voice-ai',
    label: 'Voice AI & Automated Staff Dispatch',
    icon: '👁',
    tint: 'rgba(245, 158, 11, 0.32)', // Amber
    desc: 'Neural voice recognition converting natural speech from managers and guests into structured task tickets with automated staff routing in under 250ms.',
    image: '/what-we-engineer/cloud-infra.jpg',
    tags: ['Speech-to-Task', 'Hotel Ops', 'Real-Time Waveform']
  },
  {
    id: 'saas-platforms',
    label: 'SaaS & High-Throughput Web Platforms',
    icon: '✳',
    tint: 'rgba(139, 92, 246, 0.28)', // Royal Violet
    desc: 'High-density digital platforms built as critical business infrastructure — engineered for multi-tenant isolation, sub-second queries, and high conversion.',
    image: '/creation-bg.jpg',
    tags: ['Digital Business Cards', 'Multi-Tenant Cloud', 'Sub-Second Latency']
  }
];

const CYCLE_MS = 2400;

export default function Services({ onOpenContact }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);
  const timerRef = useRef(null);
  const sectionRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // IntersectionObserver for entrance stagger & count-up trigger (fires once)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);

          // Ease-out counter animation: 0 -> 128 over 900ms
          const startTime = performance.now();
          const duration = 900;
          const target = 128;

          const animateCounter = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // Cubic ease-out curve (fast start, gentle settle)
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(animateCounter);
            }
          };
          requestAnimationFrame(animateCounter);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2.4s Auto-Advance Timer with immediate clean restart on user hover/click
  const restartTimer = (fromIndex = null) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prefersReducedMotion) return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    if (fromIndex !== null) {
      setActiveIndex(fromIndex);
    }

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WHAT_WE_ENGINEER_DATA.length);
    }, CYCLE_MS);
  };

  useEffect(() => {
    if (inView && !isHovered) {
      restartTimer();
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [inView, isHovered, prefersReducedMotion]);

  const handleRowInteraction = (idx) => {
    restartTimer(idx);
  };

  const activeItem = WHAT_WE_ENGINEER_DATA[activeIndex];

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className={`py-24 md:py-32 border-b border-[#e2ddd5] dark:border-white/10 overflow-hidden bg-[#fdfbf7]/60 dark:bg-[#111315]/60 transition-all duration-700 ${
        inView ? 'opacity-100' : 'opacity-90'
      }`}
    >
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">

        {/* ─── SECTION HEADER ─── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[850px]">
            <div className="eyebrow flex items-center gap-2 text-[#b88628] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#b88628]" />
              <span>WHAT WE ENGINEER</span>
            </div>
            <h2 className="font-heading font-extrabold text-[clamp(32px,4.5vw,58px)] leading-[1.04] tracking-[-0.05em] text-[#111315] dark:text-white">
              Technology designed around the way your business operates.
            </h2>
          </div>

          {/* Animated Ease-Out Stat Counter */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs shrink-0 max-w-[280px]">
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#111315] dark:text-white tracking-tight">
              {count}<span className="text-[#b88628]">+</span>
            </div>
            <div className="text-xs font-mono font-bold text-[#b88628] uppercase tracking-wider mt-0.5">
              Production Workflows
            </div>
            <div className="text-[11px] text-[#8e8a80] dark:text-[#a3a099] mt-0.5">Engineered with 99.9% uptime</div>
          </div>
        </div>

        {/* ─── INTERACTIVE AUTO-CYCLING ACCORDION GRID ─── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-start"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left Column: Interactive List Items */}
          <ul className="list-none m-0 p-0 relative z-10 space-y-0 divide-y divide-[#e2ddd5] dark:divide-white/10">
            {WHAT_WE_ENGINEER_DATA.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <li
                  key={item.id}
                  onClick={() => handleRowInteraction(idx)}
                  onMouseEnter={() => handleRowInteraction(idx)}
                  className={`group flex items-center justify-between py-5 sm:py-6 cursor-pointer transition-all duration-300 select-none ${
                    isActive ? 'opacity-100 pl-2' : 'opacity-65 hover:opacity-100 hover:pl-2'
                  }`}
                  style={{
                    transform: inView ? 'translateY(0)' : 'translateY(16px)',
                    transition: `transform 0.5s cubic-bezier(.22,.9,.28,1) ${idx * 70}ms, opacity 0.3s ease, padding-left 0.3s ease`,
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleRowInteraction(idx);
                    }
                  }}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span className="w-8 h-8 rounded-lg bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 group-hover:border-[#b88628] flex items-center justify-center text-sm font-bold text-[#b88628] shadow-xs">
                      {item.icon}
                    </span>
                    <span className={`text-[18px] sm:text-[21px] font-heading transition-colors ${
                      isActive ? 'font-bold text-[#111315] dark:text-white' : 'font-semibold text-[#55575b] dark:text-[#a3a099] group-hover:text-[#111315] dark:group-hover:text-white'
                    }`}>
                      {item.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-mono tracking-wider font-bold transition-all duration-300 flex items-center gap-1.5 ${
                      isActive ? 'text-[#b88628] opacity-100' : 'text-[#8e8a80] opacity-50 group-hover:opacity-100'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#b88628]' : 'bg-[#8e8a80]'}`} />
                      [ EXPLORE ]
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Right Column: Dynamic Preview Stage & Synchronized Description */}
          <div className="relative">
            {/* Visual Stage Box with Ambient Color Glow */}
            <div className="relative h-[290px] sm:h-[350px] md:h-[390px] rounded-3xl overflow-visible mb-6">
              {/* Radial Tint Glow Blob */}
              <div
                className="wwe-glow-blob"
                style={{ backgroundColor: activeItem.tint }}
              />

              {/* Stacked Preview Images with Scale + Crossfade */}
              <div className="wwe-preview-card bg-[#111315] border border-[#e2ddd5] dark:border-white/10">
                {WHAT_WE_ENGINEER_DATA.map((item, idx) => {
                  const isCurrent = activeIndex === idx;
                  return (
                    <div
                      key={item.id}
                      className={`wwe-preview-img ${isCurrent ? 'active' : ''} relative`}
                    >
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                      />
                      
                      {/* In-Card Dynamic Interface Metadata Overlay */}
                      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-t from-[#111315] via-[#111315]/40 to-transparent">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/15">
                            DISCIPLINE // 0{idx + 1}
                          </span>
                          <span className="w-2.5 h-2.5 rounded-full bg-[#b88628] animate-pulse" />
                        </div>

                        <div>
                          <div className="text-xs font-mono text-[#b88628] font-bold mb-1 uppercase tracking-wider">
                            {item.label}
                          </div>
                          <div className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                            Autonomous Production System
                          </div>
                          
                          {/* Category Tag Pills */}
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/10 text-white/90 border border-white/15 backdrop-blur-sm"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Synchronized Description Panel */}
            <div className="relative min-h-[90px] px-1" aria-live="polite">
              <p className="text-[15px] sm:text-[16px] text-[#55575b] dark:text-[#a3a099] leading-[1.7] transition-all duration-400">
                {activeItem.desc}
              </p>
            </div>
          </div>
        </div>

        {/* ─── BOTTOM INFINITE HORIZONTAL MARQUEE FILMSTRIP ─── */}
        <div className="mt-16 pt-10 border-t border-[#e2ddd5]/80 dark:border-white/10 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#fdfbf7] dark:from-[#111315] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#fdfbf7] dark:from-[#111315] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-slow flex gap-4 sm:gap-6">
            {[...WHAT_WE_ENGINEER_DATA, ...WHAT_WE_ENGINEER_DATA].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shrink-0 shadow-2xs hover:border-[#b88628] dark:hover:border-[#b88628] transition-all cursor-pointer"
                onClick={() => handleRowInteraction(idx % WHAT_WE_ENGINEER_DATA.length)}
              >
                <span className="text-[#b88628] font-bold">{item.icon}</span>
                <span className="text-xs font-bold text-[#111315] dark:text-white">{item.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#8e8a80] dark:text-[#a3a099]" />
              </div>
            ))}
          </div>
        </div>

        {/* ─── TECHNICAL BLUEPRINT CTA BANNER ─── */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-7 rounded-3xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs hover:border-[#b88628]/40 dark:hover:border-[#b88628]/40 transition-all">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#f6f3ed] dark:bg-white/10 text-[#b88628] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#111315] dark:text-white">Custom System Architectures on Demand</div>
                <div className="text-xs text-[#55575b] dark:text-[#a3a099] mt-0.5">Need a proprietary solution engineered around your exact workflows?</div>
              </div>
            </div>
            <button
              onClick={onOpenContact}
              className="pill-contact py-2.5 px-5 text-xs shrink-0"
            >
              <span>Request technical blueprint</span>
              <span className="pill-contact__icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
                  <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
