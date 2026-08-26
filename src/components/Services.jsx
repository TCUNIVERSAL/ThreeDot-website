import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function Services({ onOpenContact }) {
  const services = [
    {
      id: '01 / AI',
      title: 'AI Systems & Agents',
      description: 'Autonomous AI agents, domain-adapted LLMs, RAG knowledge bases and predictive analytics that execute daily operations.',
      capabilities: ['Autonomous AI Task Agents', 'RAG Knowledge Pipelines', 'Intelligent Document Extraction', 'Predictive Decision Support'],
    },
    {
      id: '02 / AUTOMATION',
      title: 'Business Automation',
      description: 'Background pipelines that connect your tools, databases, and customer communication channels—operating 24/7 without manual intervention.',
      capabilities: ['WhatsApp Business API Bots', 'Automated Lead Routing', 'Data Sync & Reconciliation', 'Automated Executive Reports'],
    },
    {
      id: '03 / ENTERPRISE',
      title: 'Business Systems & ERP',
      description: 'ERP, warehouse, inventory and operations platforms that bring fragmented legacy processes into one high-speed system.',
      capabilities: ['Custom ERP & Inventory (WMS)', 'Order Processing & Billing', 'Multi-Branch Operations', 'Legacy Modernization'],
    },
    {
      id: '04 / SAAS',
      title: 'SaaS & Web Platforms',
      description: 'Engineered for high throughput, sub-second latency, and intuitive user experiences with production-ready cloud architectures.',
      capabilities: ['Multi-Tenant SaaS Products', 'High-Speed Dashboards', 'Enterprise Client Portals', 'Progressive Web Apps'],
    },
    {
      id: '05 / MOBILE',
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile apps engineered with precision for executive oversight, field service teams, and client portals.',
      capabilities: ['iOS & Android Apps', 'Field Operations Portals', 'Push & Biometric Auth', 'Offline-First Data Sync'],
    },
    {
      id: '06 / INTEGRATION',
      title: 'Connected Ecosystems',
      description: 'Connect the systems you already use so information moves reliably without manual handoffs, data loss, or system lag.',
      capabilities: ['Legacy System AI Retrofitting', 'Vector DB Search Layers', 'Custom API Middleware', 'Secure AI Gateways'],
    }
  ];

  // Duplicate list for infinite smooth marquee
  const marqueeItems = [...services, ...services];

  return (
    <section id="solutions" className="py-28 md:py-36 border-b border-[#e2ddd5] overflow-hidden">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto mb-14 md:mb-16">

        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-[720px]">
            <div className="eyebrow flex items-center gap-2 text-[#b88628]">
              <Sparkles className="w-3.5 h-3.5 text-[#b88628]" />
              <span>What we build</span>
            </div>
            <h2 className="font-heading font-extrabold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#111315]">
              Technology designed around the way your business actually works.
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-[#55575b] text-[15px] leading-[1.7] max-w-[360px]">
              From operational bottlenecks to production software, we engineer autonomous systems.
            </p>
          </div>
        </div>

      </div>

      {/* Infinite Horizontal Smooth Slow Marquee Track */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Gradient Fade Edges for Luxury Vignette */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#f6f3ed] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#f6f3ed] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-slow flex gap-6 px-6">
          {marqueeItems.map((service, idx) => (
            <article
              key={`${service.id}-${idx}`}
              className="w-[360px] sm:w-[410px] shrink-0 p-8 sm:p-9 rounded-3xl bg-[#ffffff] border border-[#e2ddd5] hover:border-[#b88628]/60 hover:shadow-[0_15px_40px_rgba(184,134,40,0.12)] transition-all duration-300 flex flex-col justify-between group shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="text-[#b88628] font-mono text-[11px] tracking-[0.18em] uppercase mb-5 flex items-center justify-between font-bold">
                  <span>{service.id}</span>
                  <div className="w-8 h-8 rounded-full border border-[#e2ddd5] flex items-center justify-center text-[#55575b] group-hover:border-[#b88628] group-hover:text-[#b88628] group-hover:bg-[rgba(184,134,40,0.08)] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-heading font-bold text-[22px] sm:text-[24px] text-[#111315] mb-3 group-hover:text-[#b88628] transition-colors">
                  {service.title}
                </h3>

                <p className="text-[#55575b] text-[14px] leading-[1.65] mb-6">
                  {service.description}
                </p>
              </div>

              {/* Capabilities */}
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {service.capabilities.map((cap, i) => (
                    <span
                      key={i}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#f6f3ed] text-[#444648] border border-[#e2ddd5] font-medium"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto mt-14">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-[#ffffff] border border-[#e2ddd5] shadow-sm">
          <div>
            <div className="text-sm font-bold text-[#111315]">Custom System Architectures on Demand</div>
            <div className="text-xs text-[#55575b] mt-0.5">Need a proprietary solution designed around your exact workflows?</div>
          </div>
          <button
            onClick={onOpenContact}
            className="button-primary text-xs py-2.5 px-5"
          >
            <span>Request technical blueprint</span>
          </button>
        </div>
      </div>

    </section>
  );
}
