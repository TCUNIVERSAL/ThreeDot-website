import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Bot, Cpu, MessageSquare, Mic, Globe, Sparkles, ExternalLink, ArrowUpRight } from 'lucide-react';
import SplitText from './SplitText';
import RotatingStamp from './RotatingStamp';

export default function Hero({ onOpenContact }) {
  const [activeIdx, setActiveIdx] = useState(2);
  const [rotation, setRotation] = useState(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotationRef = useRef(0);
  const animFrameRef = useRef(null);

  const showcaseItems = [
    {
      id: 'ai-agents',
      title: 'Revflow AI Engine',
      category: 'AI Systems',
      url: 'revflow.threedot.tech',
      icon: Bot,
      image: '/what-we-engineer/ai-systems.jpg',
      badge: 'AUTONOMOUS',
      stat: '99.7% Accuracy',
      desc: 'Self-healing multi-agent pipelines executing RAG search, document analysis, and executive alerts.',
    },
    {
      id: 'automation',
      title: 'WhatsApp Bot Suite',
      category: 'Business Automation',
      url: 'whatsapp.threedot.tech',
      icon: MessageSquare,
      image: '/what-we-engineer/automation.jpg',
      badge: '24/7 LIVE',
      stat: '0ms Response Lag',
      desc: 'Automated catalog checkouts, instant customer service routing, and zero-manual followups.',
    },
    {
      id: 'erp-wms',
      title: 'Aura Enterprise WMS',
      category: 'Enterprise ERP',
      url: 'aura.threedot.tech',
      icon: Cpu,
      image: '/what-we-engineer/custom-software.jpg',
      badge: 'MULTI-HUB',
      stat: '14 Hubs Live',
      desc: 'Centralized warehouse fulfillment, multi-branch order routing, and live telemetry.',
    },
    {
      id: 'voice-ai',
      title: 'Voice AI Dispatch',
      category: 'Voice AI Assistant',
      url: 'voice.threedot.tech',
      icon: Mic,
      image: '/what-we-engineer/cloud-infra.jpg',
      badge: 'SPEECH AI',
      stat: '<250ms Dispatch',
      desc: 'Neural speech-to-task conversion for instant hotel management and field team routing.',
    },
    {
      id: 'saas-cloud',
      title: 'Digital Card SaaS',
      category: 'SaaS Platforms',
      url: 'digitalcard.threedot.tech',
      icon: Globe,
      image: '/creation-bg.jpg',
      badge: 'CLOUD NATIVE',
      stat: 'Sub-Second Sync',
      desc: 'High-throughput NFC and digital card ecosystem with live dynamic lead capture.',
    },
  ];

  const numCards = showcaseItems.length;
  const angleStep = 360 / numCards;

  // Master entrance animation — Reference video pattern:
  // Text and carousel SHARE the same viewport space (stacked via absolute positioning).
  // Phase 1: Text slides up, visible alone for ~5 seconds
  // Phase 2: Text vanishes smoothly (crossfade with carousel)
  // Phase 3: Carousel fades in at the SAME position — no gap
  // Phase 4: Service pills appear
  useEffect(() => {
    // Initial hidden states
    gsap.set('.headline-line', { y: '100%', opacity: 0 });
    gsap.set('.hero-eyebrow', { opacity: 0, y: 10 });
    gsap.set('.hero-subtitle', { opacity: 0, y: 14 });
    // Carousel starts nearly in-place — just slightly faded and scaled
    gsap.set('.scene-viewport', { opacity: 0, scale: 0.94, y: 15 });
    gsap.set('#cylinder-stage', { scale: 0.8, opacity: 0 });
    gsap.set('#service-pills', { opacity: 0, y: 16 });
    // Text block needs pointer events during display
    gsap.set('.hero-text-block', { pointerEvents: 'auto' });

    const rotationObj = { angle: -20 };
    setRotation(rotationObj.angle);

    const tl = gsap.timeline({ delay: 0.25 });

    // ── Phase 1: TEXT REVEALS — smooth staggered entrance ──
    tl.to('.headline-line', {
      y: '0%',
      opacity: 1,
      duration: 1.2,
      stagger: 0.15,
      ease: 'expo.out',
    })
    .to('.hero-eyebrow', {
      opacity: 1, y: 0,
      duration: 0.7,
      ease: 'expo.out',
    }, '-=0.6')
    .to('.hero-subtitle', {
      opacity: 1, y: 0,
      duration: 0.7,
      ease: 'expo.out',
    }, '-=0.5')

    // ── HOLD: Text visible alone ~3s (total ~5s with reveal) ──

    // ── Phase 2: TEXT VANISHES — smooth crossfade with carousel ──
    .to('.hero-text-block', {
      opacity: 0,
      y: -30,
      scale: 0.98,
      duration: 1.2,
      ease: 'power2.inOut',
      onComplete: () => {
        // Remove from interaction layer after vanish
        gsap.set('.hero-text-block', { pointerEvents: 'none' });
      },
    }, '+=3.0')

    // ── Phase 3: CAROUSEL FADES IN — crossfade overlaps text vanish ──
    .to('.scene-viewport', {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.6,
      ease: 'expo.out',
    }, '-=0.9')  // 0.9s overlap for buttery crossfade
    .to('#cylinder-stage', {
      scale: 1,
      opacity: 1,
      duration: 1.6,
      ease: 'expo.out',
    }, '<')
    .to(rotationObj, {
      angle: 0,
      duration: 1.8,
      ease: 'expo.out',
      onUpdate: () => setRotation(rotationObj.angle),
    }, '<')

    // ── Phase 4: Service pills ──
    .to('#service-pills', {
      opacity: 1, y: 0,
      duration: 1.0,
      ease: 'expo.out',
    }, '-=1.0');

    return () => tl.kill();
  }, []);

  // Continuous subtle auto-orbit ticker
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const delta = currentTime - lastTime;
      lastTime = currentTime;

      if (!isDraggingRef.current) {
        setRotation((prev) => prev - (delta * 0.008)); // Smooth gentle rotation
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Sync active card index with rotation
  useEffect(() => {
    const normalized = ((-rotation % 360) + 360) % 360;
    const closestIdx = Math.round(normalized / angleStep) % numCards;
    setActiveIdx(closestIdx);
  }, [rotation, angleStep, numCards]);

  // Navigate to specific card by smoothly rotating to its angle
  const rotateToCard = (targetIdx) => {
    const targetAngle = -targetIdx * angleStep;
    const currentNorm = rotation % 360;
    let diff = (targetAngle - currentNorm) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    setRotation((prev) => prev + diff);
    setActiveIdx(targetIdx);
  };

  // Pointer drag handlers
  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
    startRotationRef.current = rotation;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const currentX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
    const deltaX = currentX - startXRef.current;
    setRotation(startRotationRef.current + deltaX * 0.25);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const radius =
    typeof window !== 'undefined'
      ? window.innerWidth < 640
        ? 340
        : window.innerWidth < 1024
        ? 460
        : 560
      : 500;

  return (
    <section className="relative min-h-[96vh] flex flex-col border-b border-[var(--line)] pt-8 sm:pt-12 pb-10 overflow-hidden transition-colors duration-400">
      
      {/* Floating Interactive Rotating Stamp in the Top-Right Corner */}
      <div className="hidden lg:block absolute top-6 right-6 sm:top-8 sm:right-10 lg:right-14 z-30 pointer-events-auto">
        <RotatingStamp
          onClick={onOpenContact}
          text="• AUTONOMOUS AI • CUSTOM SOFTWARE • ENTERPRISE ERP • SYSTEMS •"
        />
      </div>

      <div className="w-full max-w-[1840px] px-3 sm:px-6 md:px-10 lg:px-12 mx-auto flex flex-col flex-1">

        {/* ─── SHARED VIEWPORT: Text and Carousel occupy the SAME space ─── */}
        <div className="hero-stage relative flex-1 flex items-center justify-center" style={{ minHeight: 'calc(96vh - 160px)' }}>

          {/* ─── 1. TEXT BLOCK — Absolute on top, vanishes after 5s ─── */}
          <div className="hero-text-block absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4" style={{ willChange: 'opacity, transform' }}>
            <div className="hero-eyebrow eyebrow mb-3 text-[var(--gold)] flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>DEVELOPMENT & AI SYSTEMS PARTNER</span>
            </div>

            <h1 className="font-heading font-extrabold leading-[1.02] tracking-[-0.045em] text-[var(--charcoal)] flex flex-col items-center select-none max-w-[1280px]" style={{ fontSize: 'var(--fs-xxl)' }}>
              <span className="reveal-mask block overflow-hidden pt-1 pb-4">
                <span className="headline-line inline-block">Human-centered digital</span>
              </span>
              <span className="reveal-mask block overflow-hidden pt-1 pb-4">
                <span className="headline-line inline-block">systems, engineered</span>
              </span>
              <span className="reveal-mask block overflow-hidden pt-1 pb-4">
                <span className="headline-line inline-block text-[var(--gold)]">to scale cleanly.</span>
              </span>
            </h1>

            <p className="hero-subtitle text-[var(--slate)] font-normal leading-relaxed max-w-2xl mx-auto mt-4" style={{ fontSize: 'var(--fs-body)' }}>
              We architect high-performance web products, custom integrations, autonomous AI systems, and enterprise data infrastructure for modern organizations.
            </p>
          </div>

          {/* ─── 2. 3D CAROUSEL — Same space, fades in after text vanishes ─── */}
          <div
            className="scene-viewport relative w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-visible"
            style={{ height: 'clamp(380px, 55vh, 520px)', willChange: 'opacity, transform' }}
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            onMouseLeave={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
          >
          <div
            id="cylinder-stage"
            className="cylinder-stage relative w-0 h-0 transition-transform duration-100 ease-out"
            style={{ transform: 'translateY(15px) rotateX(8deg)' }}
          >
            {showcaseItems.map((item, idx) => {
              const cardAngle = (idx * angleStep) + rotation;
              const rad = (cardAngle * Math.PI) / 180;
              const cosVal = Math.cos(rad); // 1 = front, -1 = back
              const isFront = cosVal > 0.65;

              // Dynamic Depth of Field (DoF) calculations
              const blurAmount = Math.max(0, (1 - cosVal) * 5);
              const opacity = Math.max(0.3, ((cosVal + 1) / 2) * 0.7 + 0.3);
              const zIndex = Math.round((cosVal + 1) * 20);

              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    rotateToCard(idx);
                  }}
                  className={`cylinder-card w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] h-[220px] sm:h-[260px] md:h-[290px] lg:h-[310px] -ml-[130px] -mt-[110px] sm:-ml-[160px] sm:-mt-[130px] md:-ml-[190px] md:-mt-[145px] lg:-ml-[210px] lg:-mt-[155px] rounded-3xl bg-[#ffffff] dark:bg-[#181a1c] border border-black/10 dark:border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.14)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden transition-all duration-300 ${
                    isFront ? 'ring-2 ring-[#b88628]/40 shadow-[0_30px_70px_rgba(184,134,40,0.25)]' : 'hover:border-[#b88628]/40'
                  }`}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    filter: `blur(${blurAmount.toFixed(1)}px)`,
                    opacity,
                    zIndex,
                  }}
                >
                  {/* macOS Browser Chrome Header */}
                  <div className="h-9 bg-[#f6f3ed] dark:bg-[#1f2124] border-b border-[#e2ddd5] dark:border-white/10 px-4 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                    </div>

                    <div className="px-3 py-0.5 rounded-full bg-white dark:bg-black/40 border border-black/5 dark:border-white/10 text-[10.5px] font-mono text-[#55575b] dark:text-[#a3a099] flex items-center gap-1.5 shadow-2xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{item.url}</span>
                    </div>

                    <ExternalLink className="w-3 h-3 text-[#8e8a80] dark:text-[#73716b]" />
                  </div>

                  {/* Card Content Stage */}
                  <div className="relative flex-1 bg-[#111315] overflow-hidden flex flex-col justify-between p-5 sm:p-6">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity transition-transform duration-700 hover:scale-105"
                    />

                    {/* Top Status & Badge */}
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#f1c76d]">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/15">
                          {item.badge}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#f1c76d]">{item.stat}</span>
                    </div>

                    {/* Bottom Metadata & CTA */}
                    <div className="relative z-10">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#f1c76d] font-bold mb-0.5">
                        {item.category}
                      </div>
                      <div className="text-lg sm:text-xl font-bold font-heading text-white tracking-tight">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#f6f3ed]/80 line-clamp-2 mt-1 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>{/* end hero-stage */}

        {/* ─── 3. INTERACTIVE CATEGORY SELECTOR PILLS (Syncs with 3D Cylinder) ─── */}
        <div id="service-pills" className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 my-4 sm:my-6">
          {showcaseItems.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.id}
                onClick={() => rotateToCard(idx)}
                className={`tag-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--charcoal)] text-white shadow-md border border-[var(--charcoal)] scale-105 ring-2 ring-[var(--gold)]/30'
                    : 'bg-[var(--parchment-card)] text-[var(--slate)] border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[var(--gold)] animate-pulse' : 'bg-[var(--line)]'}`} />
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

