import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AnimatedCounter from '../components/AnimatedCounter';
import HoverImagePreview from '../components/HoverImagePreview';
import WhatWeEngineer from '../components/WhatWeEngineer';
import Services from '../components/Services';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { useTextReveal } from '../components/useTextReveal';
import useSectionReveal from '../components/useSectionReveal';
import { Bot, Cpu, MessageSquare, Mic, Globe, Shield, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const heroTitleRef = useTextReveal({ delay: 0.15, splitWords: true });
  const capGridRef = useSectionReveal({ threshold: 0.08 });

  /* Weichie-style arrow icon for the intro text */
  const ArrowIcon = () => (
    <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block mr-3 text-[var(--gold)] shrink-0" style={{ marginTop: '0.15em' }}>
      <path d="M-3.90187e-05 15.7711V5.82933e-05H1.49096V14.2801H6.53096C5.87996 13.5451 5.18696 12.4111 4.51496 10.9411H5.71196C7.18196 12.6421 8.73596 13.9231 10.332 14.7211V15.3301C8.73596 16.1281 7.18196 17.3881 5.71196 19.1101H4.51496C5.18696 17.6401 5.87996 16.5061 6.53096 15.7711H-3.90187e-05Z" fill="currentColor" />
    </svg>
  );

  const serviceItems = [
    {
      icon: Bot,
      slug: 'ai-systems',
      name: 'Autonomous Multi-Agent AI Systems',
      description: 'Self-healing RAG pipelines, fine-tuned domain LLMs, executive intelligence dispatchers.',
      tech: ['LangChain', 'LlamaIndex', 'Claude MCP', 'PyTorch', 'Vector DBs'],
    },
    {
      icon: Cpu,
      slug: 'enterprise-software',
      name: 'Custom ERP, WMS & Business Engines',
      description: 'Centralized multi-warehouse inventory telemetry, multi-branch accounting engines.',
      tech: ['React', 'Node.js / Go', 'PostgreSQL', 'Redis', 'Docker & K8s'],
    },
    {
      icon: MessageSquare,
      slug: 'growth-automation',
      name: 'WhatsApp Automation & CRM Routing',
      description: 'Official WhatsApp Business Cloud API with full-cycle catalog checkouts and lead capture.',
      tech: ['WhatsApp Cloud API', 'Webhooks', 'Stripe / Razorpay', 'Node.js'],
    },
    {
      icon: Mic,
      slug: 'voice-ai',
      name: 'Real-Time Voice AI Dispatch',
      description: 'Sub-250ms latency neural speech-to-task pipelines for concierge and logistics.',
      tech: ['OpenAI Realtime API', 'LiveKit WebRTC', 'Deepgram', 'ElevenLabs'],
    },
    {
      icon: Globe,
      slug: 'cloud-infrastructure',
      name: 'High-Throughput SaaS & MCP Infrastructure',
      description: 'Distributed microservices, custom MCP server endpoints, global edge caching.',
      tech: ['Model Context Protocol', 'AWS / GCP', 'Terraform', 'Next.js / Vite'],
    },
    {
      icon: Shield,
      slug: 'sla-maintenance',
      name: 'Mission-Critical Engineering Maintenance',
      description: 'Guaranteed 99.9% uptime SLA, 24/7 telemetry, proactive vulnerability patches.',
      tech: ['Datadog / Prometheus', 'Grafana', 'Health Probes', 'WhatsApp Dispatch'],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--parchment)] text-[var(--charcoal)] selection:bg-[var(--gold)] selection:text-white relative transition-colors duration-400">
      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      <main className="site relative z-10">

        {/* ─── Services Hero (Weichie hero-page pattern with animated counter) ─── */}
        <section className="border-b border-[var(--line)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="max-w-4xl">
              <h1 ref={heroTitleRef} className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)] mb-8" style={{ fontSize: 'var(--fs-xxl)', lineHeight: 1 }}>
                Our services
              </h1>

              <div className="flex items-start text-[var(--slate)]" style={{ fontSize: 'var(--fs-body-lg, 1.125rem)', lineHeight: 1.35 }}>
                <ArrowIcon />
                <span>
                  We engineer scalable custom software architectures, autonomous workflows, and intelligent AI layers — tailored to eliminate manual bottlenecks and accelerate your operations.
                </span>
              </div>
            </div>

            {/* Animated Project Counter */}
            <div className="mt-16 flex items-baseline gap-3">
              <span className="font-heading font-extrabold text-[var(--charcoal)]" style={{ fontSize: 'var(--fs-display)', lineHeight: 1 }}>
                <AnimatedCounter target={128} suffix="+" duration={2.2} />
              </span>
              <span className="text-[var(--muted)] font-medium" style={{ fontSize: 'var(--fs-body-sm)' }}>
                projects delivered
              </span>
            </div>
          </div>
        </section>

        {/* ─── Service List-Preview Table (Weichie's hover image pattern) ─── */}
        <section className="border-b border-[var(--line)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="eyebrow text-[var(--gold)] mb-6">CORE DISCIPLINES</div>
            <HoverImagePreview
              items={serviceItems}
              onItemClick={(item) => {
                const section = document.getElementById('capability-grid');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>
        </section>

        {/* ─── Signature "What We Engineer" Accordion ─── */}
        <WhatWeEngineer />

        {/* ─── Comprehensive Discipline Grid ─── */}
        <section ref={capGridRef} id="capability-grid" className="border-b border-[var(--line)] bg-[var(--parchment)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
              <div>
                <div className="eyebrow text-[var(--gold)] mb-2">FULL CAPABILITY MATRIX</div>
                <h2 className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)]" style={{ fontSize: 'var(--fs-xl)', lineHeight: 1.05 }}>
                  Built to scale from prototype to enterprise.
                </h2>
              </div>
              <p className="text-[var(--slate)] max-w-md" style={{ fontSize: 'var(--fs-body-sm)', lineHeight: 1.4 }}>
                Every discipline is backed by production-tested codebases, dedicated SLA monitoring, and modular architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {serviceItems.map((cap, i) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={i}
                    className="p-8 rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] hover:border-[var(--gold)] transition-all duration-300 shadow-xs flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[rgba(184,134,40,0.1)] border border-[var(--gold)]/20 flex items-center justify-center text-[var(--gold)]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-mono text-[var(--muted)] font-bold">
                          {String(i + 1).padStart(2, '0')} / {cap.slug.toUpperCase().replace(/-/g, ' ')}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-[var(--charcoal)] mb-3 group-hover:text-[var(--gold)] transition-colors" style={{ fontSize: 'var(--fs-xs)' }}>
                        {cap.name}
                      </h3>

                      <p className="text-[14px] text-[var(--slate)] leading-relaxed mb-6">
                        {cap.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)] font-semibold mb-2.5">
                        CORE STACK & TOOLING
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cap.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-[var(--parchment)] border border-[var(--line)] text-[11px] font-mono text-[var(--slate)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Marquee Strip */}
        <Services onOpenContact={() => setContactModalOpen(true)} />

        {/* CTA & Footer */}
        <FinalCTA onOpenContact={() => setContactModalOpen(true)} />
        <Footer onOpenContact={() => setContactModalOpen(true)} />
      </main>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
}
