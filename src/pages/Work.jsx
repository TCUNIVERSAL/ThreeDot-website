import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AnimatedCounter from '../components/AnimatedCounter';
import CylinderShowcase from '../components/CylinderShowcase';
import ProjectShowcase from '../components/ProjectShowcase';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { useTextReveal } from '../components/useTextReveal';
import { Bot, Cpu, MessageSquare, Globe, Shield, Mic } from 'lucide-react';

export default function Work() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const heroTitleRef = useTextReveal({ delay: 0.15, splitWords: true });

  /* Weichie-style arrow icon */
  const ArrowIcon = () => (
    <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block mr-3 text-[var(--gold)] shrink-0" style={{ marginTop: '0.15em' }}>
      <path d="M-3.90187e-05 15.7711V5.82933e-05H1.49096V14.2801H6.53096C5.87996 13.5451 5.18696 12.4111 4.51496 10.9411H5.71196C7.18196 12.6421 8.73596 13.9231 10.332 14.7211V15.3301C8.73596 16.1281 7.18196 17.3881 5.71196 19.1101H4.51496C5.18696 17.6401 5.87996 16.5061 6.53096 15.7711H-3.90187e-05Z" fill="currentColor" />
    </svg>
  );

  const filterChips = [
    { label: 'All', icon: null },
    { label: 'AI Systems', icon: Bot },
    { label: 'Enterprise', icon: Cpu },
    { label: 'Automation', icon: MessageSquare },
    { label: 'Voice AI', icon: Mic },
    { label: 'Infrastructure', icon: Globe },
    { label: 'SLA & Support', icon: Shield },
  ];

  const stats = [
    { value: 4.2, suffix: 'M+', prefix: '$', label: 'Client Revenue Transacted' },
    { value: 99.9, suffix: '%', prefix: '', label: 'Production Uptime SLA' },
    { value: 250, suffix: 'ms', prefix: '<', label: 'Voice & API Latency' },
    { value: 45, suffix: 'K+', prefix: '', label: 'Daily Automated Tasks' },
  ];

  return (
    <div className="min-h-screen bg-[var(--parchment)] text-[var(--charcoal)] selection:bg-[var(--gold)] selection:text-white relative transition-colors duration-400">
      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      <main className="site relative z-10">

        {/* ─── Work Page Hero (Weichie archive hero pattern) ─── */}
        <section className="border-b border-[var(--line)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="max-w-4xl">
              <h1 ref={heroTitleRef} className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)] mb-8" style={{ fontSize: 'var(--fs-xxl)', lineHeight: 1 }}>
                Our Work
              </h1>

              <div className="flex items-start text-[var(--slate)]" style={{ fontSize: 'var(--fs-body)', lineHeight: 1.35 }}>
                <ArrowIcon />
                <span>
                  Explore our live autonomous workflows, enterprise ERP systems, voice AI agents, and high-throughput platforms built for industry leaders.
                </span>
              </div>
            </div>

            {/* ─── Filter Chips (Weichie archive__chips pattern) ─── */}
            <div className="flex flex-wrap gap-2 mt-12">
              {filterChips.map((chip) => {
                const Icon = chip.icon;
                const isActive = activeFilter === chip.label;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => setActiveFilter(chip.label)}
                    className={`tag-pill px-4 py-2 text-sm font-semibold border rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--charcoal)] text-white border-[var(--charcoal)]'
                        : 'bg-[var(--parchment-card)] text-[var(--slate)] border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                    }`}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {/* ─── Impact Metric Strip with Animated Counters ─── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-6 rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] shadow-xs card-hover-lift"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[var(--charcoal)] tracking-tight mb-2">
                    {stat.prefix}
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={1.8 + i * 0.2} />
                  </div>
                  <div className="text-xs font-mono font-bold text-[var(--gold)] uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pinned Scroll-Driven 3D Cylinder Showcase */}
        <CylinderShowcase onOpenContact={() => setContactModalOpen(true)} />

        {/* The Interactive Production Showcase */}
        <ProjectShowcase onOpenContact={() => setContactModalOpen(true)} />

        {/* Final CTA & Footer */}
        <FinalCTA onOpenContact={() => setContactModalOpen(true)} />
        <Footer onOpenContact={() => setContactModalOpen(true)} />
      </main>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
}
