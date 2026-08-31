import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bot, Cpu, MessageSquare, Mic, Globe, Sparkles, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const showcaseItems = [
  {
    id: 'ai-agents',
    title: 'Revflow AI Engine',
    category: 'AI SYSTEMS',
    number: '01',
    url: 'revflow.threedot.tech',
    icon: Bot,
    image: '/what-we-engineer/ai-systems.jpg',
    stat: '99.7% Accuracy',
    desc: 'Autonomous multi-agent orchestration for enterprise intelligence, predictive analysis, and dynamic pricing.',
    color: '#092B21',
    accent: '#34d399',
  },
  {
    id: 'automation',
    title: 'WhatsApp Bot Suite',
    category: 'AUTOMATION',
    number: '02',
    url: 'whatsapp.threedot.tech',
    icon: MessageSquare,
    image: '/what-we-engineer/automation.jpg',
    stat: '0ms Response Lag',
    desc: 'Self-serve catalog ordering, CRM synchronization, broadcast campaigns, and multi-tenant webhook dispatch.',
    color: '#18181b',
    accent: '#fbbf24',
  },
  {
    id: 'erp-wms',
    title: 'Aura Enterprise WMS',
    category: 'ENTERPRISE ERP',
    number: '03',
    url: 'aura.threedot.tech',
    icon: Cpu,
    image: '/what-we-engineer/custom-software.jpg',
    stat: '14 Hubs Live',
    desc: 'Real-time telemetry and supply-chain logistics coordination across warehouse branch networks.',
    color: '#1e293b',
    accent: '#60a5fa',
  },
  {
    id: 'voice-ai',
    title: 'Voice AI Dispatch',
    category: 'VOICE AI',
    number: '04',
    url: 'voice.threedot.tech',
    icon: Mic,
    image: '/what-we-engineer/cloud-infra.jpg',
    stat: '<250ms Dispatch',
    desc: 'Real-time neural speech-to-intent engine for hands-free field operations and autonomous task dispatch.',
    color: '#134E4A',
    accent: '#2dd4bf',
  },
  {
    id: 'saas-cloud',
    title: 'Digital Card SaaS',
    category: 'SAAS PLATFORM',
    number: '05',
    url: 'digitalcard.threedot.tech',
    icon: Globe,
    image: '/creation-bg.jpg',
    stat: 'Sub-Second Sync',
    desc: 'NFC contactless business cards with cloud-connected identity management and lead analytics.',
    color: '#312E81',
    accent: '#a78bfa',
  },
  {
    id: 'custom-infra',
    title: 'Data & Cloud Core',
    category: 'CLOUD INFRA',
    number: '06',
    url: 'cloud.threedot.tech',
    icon: Sparkles,
    image: '/what-we-engineer/cloud-infra.jpg',
    stat: '99.99% SLA',
    desc: 'High-availability microservices, distributed cache clusters, and zero-downtime deployment rollouts.',
    color: '#7C2D12',
    accent: '#fb923c',
  },
];

export default function CylinderShowcase({ onOpenContact }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const headingRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Calculate how far to scroll horizontally
      const totalScrollWidth = track.scrollWidth - window.innerWidth;

      // Pin the section and translate the track horizontally on scroll
      const horizontalScroll = gsap.to(track, {
        x: () => -totalScrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScrollWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Individual card entrance animations
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        
        gsap.fromTo(card, 
          { 
            y: 40 + (i % 2 === 0 ? 0 : 20),
            rotateZ: -1 + (i * 0.4),
            scale: 0.92,
            opacity: 0.3,
          },
          {
            y: 0,
            rotateZ: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalScroll,
              start: 'left 90%',
              end: 'left 40%',
              scrub: 1,
            },
          }
        );
      });

      // Heading parallax — moves left slower than cards
      if (headingRef.current) {
        gsap.to(headingRef.current, {
          xPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${totalScrollWidth}`,
            scrub: 1,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cylinder-showcase"
      className="relative w-full bg-[var(--parchment)] border-b border-[var(--line)] transition-colors duration-400 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[rgba(184,134,40,0.04)] rounded-full blur-[140px] pointer-events-none" />

      {/* Horizontal scrolling track */}
      <div
        ref={trackRef}
        className="flex items-stretch min-h-screen"
        style={{ width: 'max-content' }}
      >
        {/* ─── Intro Panel (takes up first viewport width) ─── */}
        <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 shrink-0" style={{ width: '100vw' }}>
          <div ref={headingRef} className="max-w-[800px]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(184,134,40,0.08)] border border-[rgba(184,134,40,0.15)] mb-6">
              <Sparkles className="w-3 h-3 text-[var(--gold)]" />
              <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] text-[var(--gold)] uppercase">What we engineer</span>
            </div>

            <h2 className="font-heading font-extrabold tracking-[-0.04em] text-[var(--charcoal)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(38px, 5.5vw, 72px)' }}>
              Curated<br />Engineering<br />
              <span className="text-[var(--gold)]">Showcase</span>
            </h2>

            <p className="text-[var(--slate)] text-base sm:text-lg leading-relaxed max-w-[480px] mb-8">
              Scroll to explore our production systems — each card is a real product built and shipped by Three Dot.
            </p>

            <div className="flex items-center gap-3 text-sm text-[var(--slate)]">
              <div className="flex items-center gap-1.5">
                <span className="w-8 h-[2px] bg-[var(--gold)]" />
                <span className="w-4 h-[2px] bg-[var(--gold)]/30" />
                <span className="w-2 h-[2px] bg-[var(--gold)]/15" />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider">Scroll to explore →</span>
            </div>
          </div>
        </div>

        {/* ─── Cards ─── */}
        <div className="flex items-center gap-8 sm:gap-10 pr-20 pl-6 sm:pl-10 shrink-0">
          {showcaseItems.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                onClick={onOpenContact}
                className="group relative w-[340px] sm:w-[400px] lg:w-[440px] h-[500px] sm:h-[560px] lg:h-[600px] rounded-[32px] overflow-hidden cursor-pointer shrink-0 select-none"
                style={{
                  background: item.color,
                  boxShadow: '0 30px 80px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
                }}
              >
                {/* Background image with overlay */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.1)] to-[rgba(0,0,0,0.7)]" />

                {/* Card content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-7 sm:p-9">
                  
                  {/* Top: Number + Category + Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <span className="text-[42px] sm:text-[52px] font-heading font-black text-white/[0.08] leading-none select-none">{item.number}</span>
                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase block" style={{ color: item.accent }}>
                            {item.category}
                          </span>
                          <span className="text-[11px] font-mono text-white/40 mt-0.5 block">{item.url}</span>
                        </div>
                      </div>
                      <div className="w-11 h-11 rounded-2xl border border-white/[0.1] bg-white/[0.06] backdrop-blur-sm flex items-center justify-center group-hover:bg-white/[0.12] transition-colors duration-300" style={{ color: item.accent }}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Stat Badge */}
                    <div
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.06] backdrop-blur-sm text-[11px] font-mono font-bold tracking-wide"
                      style={{ color: item.accent }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: item.accent }} />
                      {item.stat}
                    </div>
                  </div>

                  {/* Bottom: Title + Desc + CTA */}
                  <div>
                    <h3 className="text-[26px] sm:text-[30px] lg:text-[34px] font-heading font-extrabold text-white tracking-tight leading-[1.1] mb-3 group-hover:translate-x-1 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] text-white/60 leading-[1.7] mb-6 max-w-[340px]">
                      {item.desc}
                    </p>

                    {/* CTA Row */}
                    <div className="flex items-center justify-between pt-5 border-t border-white/[0.08]">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/60 group-hover:text-white transition-colors duration-300">
                        View Case Study
                      </span>
                      <div
                        className="w-10 h-10 rounded-full border border-white/[0.1] flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                        style={{ background: `${item.accent}20` }}
                      >
                        <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover glow edge */}
                <div 
                  className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${item.accent}30, 0 0 40px ${item.accent}10` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
