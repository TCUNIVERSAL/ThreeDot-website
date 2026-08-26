import React from 'react';

export default function ProblemSection() {
  const problems = [
    {
      number: '01',
      title: 'Disconnected Systems',
      subtitle: "Your tools don't communicate.",
      description: 'Different software and databases don’t work together, leading to scattered data, lost information, and a lot of manual work.'
    },
    {
      number: '02',
      title: 'Manual Processes',
      subtitle: 'Your team spends time doing what software should do.',
      description: 'Critical business hours are burned on repetitive data entry, follow-ups, and reconciliation instead of high-leverage growth.'
    },
    {
      number: '03',
      title: 'Missed Opportunities',
      subtitle: "Data exists, but intelligent decisions don't happen fast enough.",
      description: 'Without real-time intelligence and automated triggers, opportunities to capture revenue and retain clients slip away unnoticed.'
    }
  ];

  return (
    <section id="problem" className="py-28 md:py-36 border-b border-[#e2ddd5]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">

        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-[720px]">
            <div className="eyebrow text-[#b88628]">The reality of modern operations</div>
            <h2 className="font-heading font-extrabold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#111315]">
              Your business doesn't need more software.
            </h2>
          </div>
          <p className="text-[#55575b] text-[15px] leading-[1.7] max-w-[380px]">
            It needs software that actually works for the way your business operates.
          </p>
        </div>

        {/* 3 Problems Row */}
        <div className="border-t border-[#e2ddd5]">
          {problems.map((prob) => (
            <div
              key={prob.number}
              className="grid grid-cols-1 md:grid-cols-[100px_1.2fr_1fr] gap-6 md:gap-10 py-9 border-b border-[#e2ddd5] items-start group hover:bg-[#b88628]/[0.03] transition-colors duration-250 px-2 sm:px-4"
            >
              {/* Number */}
              <div className="font-mono text-[#b88628] text-[13px] tracking-widest font-semibold">
                [ {prob.number} ]
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-heading font-bold text-[24px] sm:text-[28px] text-[#111315] mb-2 group-hover:text-[#b88628] transition-colors">
                  {prob.title}
                </h3>
                <div className="text-[15px] text-[#b88628] font-medium">
                  {prob.subtitle}
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-[#55575b] text-[14px] leading-[1.65]">
                  {prob.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
