import React from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, Smartphone, MessageSquare, Mic, Layers, TrendingUp } from 'lucide-react';

export default function Work({ onOpenContact }) {
  const projects = [
    {
      id: '01',
      title: 'Revflow Hotel Revenue Engine',
      category: 'HOSPITALITY AI & PRICING INTELLIGENCE',
      icon: TrendingUp,
      client: 'Luxury Hotel Chains & Boutique Resorts',
      description: 'Autonomous AI engine analyzing competitor rates, live booking velocity, and occupancy curves to execute sub-minute dynamic rate updates across OTAs and PMS.',
      tech: ['Python / FastAPI', 'Time-Series Forecasting', 'Opera PMS API', 'PostgreSQL', 'Cloudbeds'],
      outcome: '+28.4% RevPAR growth & optimal 94% average occupancy',
      tag: 'FLAGSHIP PRODUCT'
    },
    {
      id: '02',
      title: 'Digital Card Service Platform',
      category: 'DYNAMIC IDENTITY & NFC COMMERCE',
      icon: Smartphone,
      client: 'Enterprises, Executives & Sales Teams',
      description: 'Next-generation digital business card system allowing teams to generate contactless NFC & QR profile cards with live contact saving, custom branding, and instant CRM lead sync.',
      tech: ['React', 'Next.js', 'NFC Encoding Engine', 'Dynamic QR Generator', 'Node.js'],
      outcome: '5x higher contact exchange rate & zero paper waste across 10,000+ users',
      tag: 'DIGITAL IDENTITY'
    },
    {
      id: '03',
      title: 'WhatsApp Automation & Growth Bots',
      category: 'CONVERSATIONAL COMMERCE & MARKETING',
      icon: MessageSquare,
      client: 'Retailers, D2C Brands & Service Businesses',
      description: 'End-to-end WhatsApp bots engineered for automated customer enquiry handling, multi-segment promotional broadcasts, catalog browsing, and instant payment links with 24/7 reliability.',
      tech: ['WhatsApp Cloud API', 'Node.js', 'Webhook Pipeline', 'Redis', 'Stripe / Razorpay'],
      outcome: '98% open rate, 4.2x faster enquiry resolution & 60% automated conversion',
      tag: 'WHATSAPP BOTS'
    },
    {
      id: '04',
      title: 'Voice AI Hotel Staff Assistant',
      category: 'VOICE AI & OPERATIONS AUTOMATION',
      icon: Mic,
      client: 'Resorts & Multi-Property Hospitality Groups',
      description: 'Voice-based AI assistant that listens to manager instructions and guest requests, automatically assigns housekeeping/room-service tickets to staff devices, and tracks task completion in real time.',
      tech: ['Whisper AI', 'Real-Time Voice LLM', 'WebSockets', 'Staff PWA', 'Cloud Architecture'],
      outcome: '70% reduction in dispatch delays & 100% SLA compliance tracking',
      tag: 'VOICE AI DISPATCH'
    },
    {
      id: '05',
      title: 'Aura Logistics Platform',
      category: 'ENTERPRISE ERP & WMS',
      icon: Layers,
      client: 'Global Freight & Supply Network',
      description: 'Unified 14 distribution centers into a real-time warehouse execution platform. Eliminated manual inventory manifests and integrated automated barcode & IoT telemetry.',
      tech: ['React', 'Python / Flask', 'PostgreSQL', 'Docker', 'IoT Webhooks'],
      outcome: '42% faster fulfillment & zero misplaced freight in 12 months',
      tag: 'LOGISTICS AUTOMATION'
    },
    {
      id: '06',
      title: 'Apex Financial Intelligence',
      category: 'AI-POWERED SAAS & RAG',
      icon: Sparkles,
      client: 'Commercial Investment Group',
      description: 'Autonomous document synthesis and RAG vector engine that reads 500+ page quarterly earnings filings and outputs comparative risk matrices in seconds.',
      tech: ['Next.js', 'OpenAI API', 'Pinecone Vector DB', 'FastAPI', 'AWS'],
      outcome: 'Reduced research prep time from 4 days to 6 minutes',
      tag: 'FINANCIAL AI'
    }
  ];

  return (
    <section id="work" className="py-28 md:py-36 border-b border-[rgba(215,160,58,0.18)]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">
        
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-[720px]">
            <div className="eyebrow flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#f1c76d]" />
              <span>Proven solutions & products</span>
            </div>
            <h2 className="font-heading font-bold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#f4f0e7]">
              Built for the real world.
            </h2>
          </div>
          <p className="text-[#9d9d98] text-[15px] leading-[1.7] max-w-[360px]">
            Every system we build is measured by operational velocity, measurable ROI, and architectural durability.
          </p>
        </div>

        {/* Editorial Case Studies Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="group rounded-2xl bg-[#141616] border border-[rgba(215,160,58,0.18)] p-8 sm:p-10 hover:border-[rgba(215,160,58,0.45)] hover:bg-[#181a1a] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top category & tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#f1c76d] font-bold">
                        [{project.id}]
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#9d9d98]">
                        {project.category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#0d0e0e] text-[#d7a03a] border border-[rgba(215,160,58,0.25)]">
                      {project.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[rgba(215,160,58,0.1)] flex items-center justify-center text-[#f1c76d] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-heading font-bold text-[22px] sm:text-[24px] text-[#f4f0e7] group-hover:text-[#f1c76d] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-[14px] text-[#9d9d98] leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  {/* Outcome Metric Badge */}
                  <div className="inline-flex items-center gap-2.5 p-3 rounded-xl bg-[#0d0e0e] border border-[rgba(215,160,58,0.2)] mb-6 w-full">
                    <CheckCircle2 className="w-4 h-4 text-[#f1c76d] shrink-0" />
                    <span className="text-xs sm:text-[13px] font-medium text-[#f4f0e7]">
                      {project.outcome}
                    </span>
                  </div>
                </div>

                {/* Bottom Tech & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#0d0e0e] text-[#9d9d98] border border-white/[0.05]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[rgba(215,160,58,0.12)] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#9d9d98]">STATUS: <span className="text-emerald-400 font-semibold">PRODUCTION LIVE</span></span>
                    <button
                      onClick={onOpenContact}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#f1c76d] hover:text-[#d7a03a] group-hover:translate-x-0.5 transition-all cursor-pointer"
                    >
                      <span>Inquire Blueprint</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
