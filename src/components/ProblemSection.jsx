import React from 'react';
import { ArrowRight, AlertCircle, RefreshCw, Zap } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      number: '01',
      icon: AlertCircle,
      title: 'Disconnected Systems',
      subtitle: "Your tools don't communicate.",
      description: 'Different software and databases don’t work together, leading to scattered data, lost customer context, and expensive manual workarounds.',
      impact: 'Up to 3.5 hours lost per employee every day syncing data across platforms.',
    },
    {
      number: '02',
      icon: RefreshCw,
      title: 'Manual Processes',
      subtitle: 'Your team spends time doing what software should do.',
      description: 'Critical business hours are burned on repetitive data entry, follow-ups, invoice matching, and reconciliation instead of high-leverage growth.',
      impact: 'High error rates and operational bottlenecks that scale costs faster than revenue.',
    },
    {
      number: '03',
      icon: Zap,
      title: 'Missed Opportunities',
      subtitle: "Data exists, but intelligent decisions don't happen fast enough.",
      description: 'Without real-time intelligence, automated triggers, and self-healing pipelines, high-value leads and critical operational alerts slip away unnoticed.',
      impact: 'Slow response times reduce client conversion and lower customer retention.',
    }
  ];

  return (
    <section id="problem" className="py-24 md:py-32 border-b border-[#e2ddd5] dark:border-white/10 relative transition-colors duration-400">
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">

        {/* ─── WEICHIE-STYLE STICKY SPLIT LAYOUT (.text-sticky) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Manifesto & Core Philosophy */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="eyebrow text-[#b88628] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]" />
              <span>THE OPERATIONAL REALITY</span>
            </div>

            <h2 className="font-heading font-extrabold text-[clamp(32px,4vw,56px)] leading-[1.04] tracking-[-0.05em] text-[#111315] dark:text-white mb-6">
              Your business doesn't need more software.
            </h2>

            <p className="text-[#55575b] dark:text-[#a3a099] text-[16px] leading-[1.75] mb-8 max-w-[460px]">
              It needs software that actually communicates with the way your team works. We replace manual friction with automated, production-grade infrastructure.
            </p>

            <div className="p-6 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs max-w-[460px]">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#b88628] mb-1">
                OUR ENGINEERING PRINCIPLE
              </div>
              <p className="text-sm font-semibold text-[#111315] dark:text-white leading-snug">
                "We build systems your business runs on—not fragile prototypes."
              </p>
            </div>
          </div>

          {/* Right Column: Scrolling High-Impact Problem Cards */}
          <div className="flex flex-col gap-6">
            {problems.map((prob) => {
              const Icon = prob.icon;
              return (
                <div
                  key={prob.number}
                  className="group relative p-8 sm:p-9 rounded-3xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 hover:border-[#b88628]/60 dark:hover:border-[#b88628]/60 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(184,134,40,0.08)] hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#f6f3ed] dark:bg-white/10 group-hover:bg-[#111315] dark:group-hover:bg-white text-[#b88628] group-hover:text-white dark:group-hover:text-[#111315] flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading font-bold text-[22px] sm:text-[25px] text-[#111315] dark:text-white group-hover:text-[#b88628] transition-colors">
                        {prob.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[#b88628] text-xs font-bold px-3 py-1 rounded-full bg-[#f6f3ed] dark:bg-white/10 border border-[#e2ddd5] dark:border-white/10">
                      [ {prob.number} ]
                    </span>
                  </div>

                  <div className="text-[14.5px] font-semibold text-[#b88628] mb-3">
                    {prob.subtitle}
                  </div>

                  <p className="text-[#55575b] dark:text-[#a3a099] text-[14.5px] leading-[1.7] mb-5">
                    {prob.description}
                  </p>

                  <div className="pt-4 border-t border-[#e2ddd5]/60 dark:border-white/10 flex items-start gap-2.5 text-xs text-[#333538] dark:text-[#e2ddd5] font-medium bg-[#f6f3ed]/60 dark:bg-white/5 -mx-4 -mb-4 p-4 rounded-b-2xl">
                    <span className="font-bold text-[#111315] dark:text-white shrink-0">Impact:</span>
                    <span>{prob.impact}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
