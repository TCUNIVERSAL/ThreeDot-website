import React, { useState } from 'react';
import { Mail, Check, ArrowRight, Sparkles } from 'lucide-react';

export default function FinalCTA({ onOpenContact }) {
  const [selectedServices, setSelectedServices] = useState([
    'Artificial Intelligence',
    'Enterprise ERP / WMS',
  ]);

  const serviceOptions = [
    'Artificial Intelligence',
    'WhatsApp Bot Suite',
    'Enterprise ERP / WMS',
    'Voice AI Dispatch',
    'High-Throughput SaaS',
    'API & MCP Integration',
    'Workflow Automation',
    'Digital Card Ecosystem',
    'Dedicated Engineering SLA',
  ];

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  return (
    <section id="contact" className="min-h-[85vh] flex items-center py-24 md:py-36 bg-[radial-gradient(circle_at_50%_40%,rgba(184,134,40,0.12),transparent_55%)] bg-[#f6f3ed] dark:bg-[#111315] relative overflow-hidden transition-colors duration-400">
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto text-center relative z-10">
        <div className="max-w-[1100px] mx-auto">

          <div className="eyebrow mb-5 text-[#b88628] flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#b88628]" />
            <span>START A SYSTEM CONVERSATION</span>
          </div>

          <h2 className="font-heading font-extrabold text-[clamp(40px,7vw,96px)] tracking-[-0.06em] leading-[0.94] text-[#111315] dark:text-white mb-6">
            Tell us what <span className="text-[#b88628]">you need.</span>
          </h2>

          <p className="text-[#55575b] dark:text-[#a3a099] text-[16px] sm:text-[19px] max-w-[620px] mx-auto leading-[1.7] mb-10 font-normal">
            Select the systems your business requires and we'll engineer a tailored technical blueprint.
          </p>

          {/* ─── INTERACTIVE INQUIRY CHIP CONFIGURATOR ─── */}
          <div className="max-w-[900px] mx-auto mb-12 p-6 sm:p-8 rounded-3xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8e8a80] dark:text-[#a3a099] font-bold mb-5">
              SELECT CAPABILITIES TO INCLUDE IN BLUEPRINT:
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {serviceOptions.map((svc) => {
                const isSelected = selectedServices.includes(svc);
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => toggleService(svc)}
                    aria-pressed={isSelected}
                    className={`tag-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-[13px] font-semibold transition-all duration-250 cursor-pointer select-none ${
                      isSelected
                        ? 'bg-[#111315] dark:bg-white text-[#ffffff] dark:text-[#111315] border border-[#111315] dark:border-white shadow-sm scale-[1.02] ring-2 ring-[#b88628]/30'
                        : 'bg-[#f6f3ed] dark:bg-white/5 text-[#444648] dark:text-[#a3a099] border border-[#e2ddd5] dark:border-white/10 hover:border-[#b88628] hover:text-[#b88628]'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                      isSelected ? 'bg-[#b88628] text-white' : 'bg-white dark:bg-white/10 border border-[#e2ddd5] dark:border-white/10 text-[#8e8a80]'
                    }`}>
                      {isSelected ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '+'}
                    </span>
                    <span>{svc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="pill-contact py-4 px-8 text-sm cursor-pointer shadow-lg hover:shadow-[0_12px_30px_rgba(184,134,40,0.32)]"
            >
              <span>Request System Blueprint ({selectedServices.length} Selected)</span>
              <span className="pill-contact__icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
                  <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </span>
            </button>

            <a
              href="mailto:revflow.co@gmail.com"
              className="button-secondary text-sm py-4 px-8 font-bold dark:bg-[#181a1c] dark:border-white/10 dark:text-white"
            >
              <Mail className="w-4 h-4 text-[#b88628]" />
              <span>revflow.co@gmail.com</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
