import React from 'react';

export default function WhyThreeDot() {
  const steps = [
    {
      num: '01',
      title: 'Understand',
      desc: 'We map your workflow, constraints and business goals before choosing technology.'
    },
    {
      num: '02',
      title: 'Design',
      desc: 'We turn the problem into a clear product architecture and user experience.'
    },
    {
      num: '03',
      title: 'Build',
      desc: 'We engineer the product with scalable APIs, reliable data and production-ready interfaces.'
    },
    {
      num: '04',
      title: 'Improve',
      desc: 'We measure what matters and keep improving the system as your business evolves.'
    }
  ];

  return (
    <section id="approach" className="py-28 md:py-36 border-b border-[#e2ddd5]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">

        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-[720px]">
            <div className="eyebrow text-[#b88628]">Our approach</div>
            <h2 className="font-heading font-extrabold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#111315]">
              Simple thinking. Serious engineering.
            </h2>
          </div>
          <p className="text-[#55575b] text-[15px] leading-[1.7] max-w-[360px]">
            We keep the process focused: understand the problem, design the right system, then ship it.
          </p>
        </div>

        {/* Process List matching HTML Template */}
        <div className="border-t border-[#e2ddd5]">
          {steps.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-1 sm:grid-cols-[100px_1fr] md:grid-cols-[100px_1fr_1fr] gap-4 md:gap-8 py-7 border-b border-[#e2ddd5] items-start group hover:bg-[#b88628]/[0.03] transition-colors duration-250 px-2 sm:px-4"
            >
              <div className="font-mono text-[#b88628] text-[12px] tracking-widest font-semibold">
                {step.num}
              </div>
              <h3 className="font-heading font-bold text-[22px] sm:text-[25px] text-[#111315] group-hover:text-[#b88628] transition-colors">
                {step.title}
              </h3>
              <p className="text-[#55575b] text-[14px] leading-[1.65] max-w-[430px] sm:col-span-2 md:col-span-1">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
