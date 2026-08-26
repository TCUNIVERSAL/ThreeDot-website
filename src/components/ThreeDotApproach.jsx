import React, { useState } from 'react';
import { Layers, Cpu, Zap, ArrowUpRight } from 'lucide-react';

export default function ThreeDotApproach({ onOpenContact }) {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      id: 'software',
      dotNumber: '01',
      title: 'SOFTWARE',
      subtitle: 'Websites, applications and custom business platforms.',
      description: 'Engineered from scratch to fit your proprietary workflows. High-performance, secure, and scalable architectures that eliminate technical debt.',
      icon: Layers,
      details: ['Enterprise Web Platforms', 'Custom ERP & Portals', 'Scalable Cloud Backend', 'Mobile Applications']
    },
    {
      id: 'automation',
      dotNumber: '02',
      title: 'AUTOMATION',
      subtitle: 'Workflows that remove repetitive operational work.',
      description: 'Background pipelines that connect your tools, databases, and customer communication channels—operating 24/7 without manual intervention.',
      icon: Zap,
      details: ['WhatsApp Business API Bots', 'CRM & Lead Routing', 'Operational Data Sync', 'Automated Financial Reporting']
    },
    {
      id: 'ai',
      dotNumber: '03',
      title: 'AI',
      subtitle: 'Intelligent systems that analyze, decide and assist.',
      description: 'Applied machine intelligence embedded directly inside business operations. RAG knowledge bases, predictive models, and autonomous task agents.',
      icon: Cpu,
      details: ['Autonomous AI Agents', 'Retrieval-Augmented Generation', 'Document Processing', 'Revenue Intelligence']
    }
  ];

  return (
    <section id="methodology" className="py-28 md:py-36 border-b border-[rgba(215,160,58,0.18)] bg-[#141616]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">
        
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-[720px]">
            <div className="eyebrow">The ThreeDot methodology</div>
            <h2 className="font-heading font-bold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#f4f0e7]">
              Three Dots. <span className="text-[#f1c76d]">One Connected System.</span>
            </h2>
          </div>
          <p className="text-[#9d9d98] text-[15px] leading-[1.7] max-w-[360px]">
            We connect software, automation and AI to create systems that work together—not isolated tools that create more complexity.
          </p>
        </div>

        {/* 3 Pillars Triad Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activePillar === idx;

            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setActivePillar(idx)}
                onClick={() => setActivePillar(idx)}
                className={`cursor-pointer rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#1b1d1d] border border-[rgba(215,160,58,0.45)] shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
                    : 'bg-[#0d0e0e] border border-[rgba(215,160,58,0.14)] hover:border-[rgba(215,160,58,0.3)]'
                }`}
              >
                <div>
                  {/* Top row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#f1c76d] shadow-[0_0_12px_#f1c76d]'
                            : 'bg-white/20'
                        }`}
                      />
                      <span className="font-mono text-xs uppercase tracking-widest text-[#9d9d98]">
                        DOT {pillar.dotNumber}
                      </span>
                    </div>
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#f1c76d]' : 'text-[#9d9d98]'}`} />
                  </div>

                  <h3 className="font-heading font-bold text-[22px] text-[#f4f0e7] tracking-wider mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] font-medium text-[#f1c76d] mb-4">
                    {pillar.subtitle}
                  </p>
                  <p className="text-[13px] text-[#9d9d98] leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                {/* Details */}
                <div className="pt-5 border-t border-white/[0.06] flex flex-col gap-2">
                  {pillar.details.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-[12px] text-[#b9b8b1]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d7a03a]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-[#0d0e0e] border border-[rgba(215,160,58,0.18)]">
          <div>
            <div className="text-sm font-bold text-[#f4f0e7]">Unified Engineering Standard</div>
            <div className="text-xs text-[#9d9d98] mt-0.5">From discovery to production deployment, all components are synchronized.</div>
          </div>
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#f1c76d] hover:text-[#d7a03a] transition-colors"
          >
            <span>Consult with our architects</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
