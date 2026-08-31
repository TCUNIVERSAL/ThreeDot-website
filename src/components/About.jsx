import React from 'react';
import { Terminal, Shield, Cpu, Sparkles } from 'lucide-react';

export default function About({ onOpenContact }) {
  return (
    <section id="about" className="py-28 md:py-36 border-b border-[#e2ddd5] dark:border-white/10 bg-[#ece7de] dark:bg-[#111315] relative overflow-hidden transition-colors duration-400">
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
        <div className="max-w-4xl">
          
          <div className="eyebrow flex items-center gap-2 mb-6 text-[#b88628]">
            <Terminal className="w-4 h-4 text-[#b88628]" />
            <span>TECHNOLOGY WITH PURPOSE</span>
          </div>

          <h2 className="font-heading font-extrabold text-[clamp(34px,5vw,64px)] leading-[1.02] text-[#111315] dark:text-white tracking-[-0.055em] mb-6">
            Technology is only useful when it moves the business forward.
          </h2>

          <p className="text-[17px] sm:text-[19px] text-[#55575b] dark:text-[#a3a099] font-normal leading-relaxed mb-10 max-w-3xl">
            ThreeDot designs practical software architectures, autonomous workflows, and AI systems for companies that refuse to let manual friction bottleneck their expansion.
          </p>

          {/* Credibility Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-mono text-[#b88628] font-bold mb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>CORE ENGINE</span>
              </div>
              <div className="text-sm font-bold text-[#111315] dark:text-white">Autonomous AI & ERP Systems</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-mono text-[#b88628] font-bold mb-1">
                <Shield className="w-3.5 h-3.5" />
                <span>RELIABILITY</span>
              </div>
              <div className="text-sm font-bold text-[#111315] dark:text-white">99.9% Production SLA</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-mono text-[#b88628] font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LATENCY</span>
              </div>
              <div className="text-sm font-bold text-[#111315] dark:text-white">Sub-Second Execution</div>
            </div>
          </div>

          <button
            onClick={onOpenContact}
            className="pill-contact py-3.5 px-7 text-sm cursor-pointer shadow-md"
          >
            <span>Meet ThreeDot & Start Project</span>
            <span className="pill-contact__icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
                <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              </svg>
            </span>
          </button>

        </div>
      </div>
    </section>
  );
}
