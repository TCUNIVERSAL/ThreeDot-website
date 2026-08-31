import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import WhyThreeDot from '../components/WhyThreeDot';
import ProblemSection from '../components/ProblemSection';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { Compass, CheckCircle2, XCircle, ArrowRight, ShieldCheck, Zap, RefreshCw, Terminal } from 'lucide-react';

export default function Process() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const comparisons = [
    {
      feature: 'System Flexibility',
      generic: 'Locked into rigid vendor schemas and monthly per-seat licensing fees.',
      threeDot: 'Custom built to fit your exact internal operating logic and data flows.',
    },
    {
      feature: 'AI & Automation Integration',
      generic: 'Superficial chat add-ons with zero access to your ERP or databases.',
      threeDot: 'Native autonomous agents with RAG pipelines directly wired to production data.',
    },
    {
      feature: 'Latency & Throughput',
      generic: 'Generic shared cloud servers with rate limits and unpredictable latency.',
      threeDot: 'Optimized PostgreSQL/Redis clusters with sub-second execution speeds.',
    },
    {
      feature: 'Ownership & IP',
      generic: 'You rent the software; if you leave, your operational workflows vanish.',
      threeDot: 'You own 100% of your source code, infrastructure configs, and models.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f3ed] dark:bg-[#111315] text-[#111315] dark:text-[#f6f3ed] selection:bg-[#b88628] selection:text-[#ffffff] relative transition-colors duration-400">
      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      <main className="site relative z-10">
        {/* Process Hero Header */}
        <section className="pt-20 pb-16 border-b border-[#e2ddd5] dark:border-white/10 bg-gradient-to-b from-[#f6f3ed] to-[#ede8df] dark:from-[#111315] dark:to-[#151719] transition-colors duration-400">
          <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
            <div className="max-w-4xl">
              <div className="eyebrow flex items-center gap-2 mb-4 text-[#b88628]">
                <Compass className="w-4 h-4 text-[#b88628]" />
                <span>ENGINEERING METHODOLOGY & PHILOSOPHY</span>
              </div>
              <h1 className="font-heading font-extrabold text-[clamp(40px,6vw,84px)] leading-[0.98] tracking-[-0.055em] text-[#111315] dark:text-white mb-6">
                From friction audit to high-throughput deployment.
              </h1>
              <p className="text-[17px] sm:text-[20px] text-[#55575b] dark:text-[#a3a099] font-normal leading-relaxed max-w-2xl">
                We replace fragmented spreadsheets, manual handoffs, and generic tools with streamlined, resilient software architectures.
              </p>
            </div>
          </div>
        </section>

        {/* 4-Step Engineering Lifecycle */}
        <WhyThreeDot />

        {/* The Reality of Modern Operations */}
        <ProblemSection />

        {/* Comparison: Generic SaaS vs ThreeDot Custom Engineering */}
        <section className="py-24 md:py-32 border-b border-[#e2ddd5] dark:border-white/10 bg-[#ece7de] dark:bg-[#141618] transition-colors duration-400">
          <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
            <div className="max-w-3xl mb-14">
              <div className="eyebrow text-[#b88628] mb-2">ARCHITECTURAL CONTRAST</div>
              <h2 className="font-heading font-extrabold text-[clamp(32px,4.5vw,56px)] leading-tight text-[#111315] dark:text-white">
                Generic SaaS vs ThreeDot Custom Systems
              </h2>
              <p className="text-[15px] text-[#55575b] dark:text-[#a3a099] mt-3">
                Why modern enterprises choose purpose-built custom engineering over generic off-the-shelf software.
              </p>
            </div>

            <div className="space-y-4">
              {comparisons.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs items-center"
                >
                  <div className="md:col-span-3">
                    <span className="text-xs font-mono font-bold text-[#b88628] uppercase tracking-wider block mb-1">
                      CRITERIA {idx + 1}
                    </span>
                    <span className="text-lg font-bold font-heading text-[#111315] dark:text-white">
                      {item.feature}
                    </span>
                  </div>

                  <div className="md:col-span-4 p-4 rounded-2xl bg-[#faf8f5] dark:bg-black/20 border border-[#e2ddd5]/60 dark:border-white/5 flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#55575b] dark:text-[#a3a099] mb-1">Generic Tooling</div>
                      <div className="text-xs text-[#55575b] dark:text-[#73716b] leading-relaxed">{item.generic}</div>
                    </div>
                  </div>

                  <div className="md:col-span-5 p-4 rounded-2xl bg-[rgba(184,134,40,0.08)] dark:bg-[#b88628]/10 border border-[#b88628]/30 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#b88628] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#b88628] mb-1">ThreeDot Engineering</div>
                      <div className="text-xs text-[#111315] dark:text-white font-medium leading-relaxed">{item.threeDot}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA & Footer */}
        <FinalCTA onOpenContact={() => setContactModalOpen(true)} />
        <Footer onOpenContact={() => setContactModalOpen(true)} />
      </main>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
}
