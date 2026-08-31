import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Layers, ShieldCheck, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WhyThreeDot() {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  const steps = [
    {
      num: '01',
      title: 'Diagnose & Blueprint',
      subtitle: 'Mapping workflows before writing code',
      desc: 'We audit your manual bottlenecks, data fragmentation, and core business objectives to architect an exact production blueprint.',
      icon: Sparkles,
    },
    {
      num: '02',
      title: 'Prototype & Validate',
      subtitle: 'Real interface & live data testing',
      desc: 'We construct working prototypes connected to test data so your stakeholders validate usability before full-scale deployment.',
      icon: Layers,
    },
    {
      num: '03',
      title: 'Engineering & Integration',
      subtitle: 'Production infrastructure & API mesh',
      desc: 'We engineer resilient software with sub-second queries, scalable APIs, and automated failovers built directly into your stack.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'Scale & Autonomous Operations',
      subtitle: '24/7 self-healing execution & telemetry',
      desc: 'We monitor live performance, automate recurring operations, and continuously evolve the system as your transaction volume grows.',
      icon: Rocket,
    }
  ];

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const validSteps = stepsRef.current.filter(Boolean);
      if (validSteps.length === 0) return;

      gsap.fromTo(
        validSteps,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="py-28 md:py-36 border-b border-[#e2ddd5] dark:border-white/10 bg-[#f6f3ed] dark:bg-[#111315] relative transition-colors duration-400"
    >
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">

        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-[760px]">
            <div className="eyebrow text-[#b88628] flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]" />
              <span>OUR METHODOLOGY</span>
            </div>
            <h2 className="font-heading font-extrabold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#111315] dark:text-white">
              Simple thinking. Serious engineering.
            </h2>
          </div>
          <p className="text-[#55575b] dark:text-[#a3a099] text-[15px] leading-[1.7] max-w-[380px]">
            We keep the process rigorous: understand the operational bottleneck, architect the right system, then ship production infrastructure.
          </p>
        </div>

        {/* 4-Step Process List */}
        <div className="border-t border-[#e2ddd5] dark:border-white/10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                ref={(el) => (stepsRef.current[idx] = el)}
                className="grid grid-cols-1 sm:grid-cols-[90px_1.2fr_1.4fr] gap-4 sm:gap-8 py-8 border-b border-[#e2ddd5] dark:border-white/10 items-start group hover:bg-[#ffffff] dark:hover:bg-[#181a1c] transition-all duration-300 px-4 sm:px-6 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#b88628] text-xs tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#f6f3ed] dark:bg-white/10 border border-[#e2ddd5] dark:border-white/10 group-hover:border-[#b88628]/40">
                    {step.num}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <Icon className="w-4 h-4 text-[#b88628] group-hover:scale-110 transition-transform" />
                    <h3 className="font-heading font-bold text-[20px] sm:text-[23px] text-[#111315] dark:text-white group-hover:text-[#b88628] transition-colors">
                      {step.title}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-[#8e8a80] dark:text-[#a3a099] uppercase tracking-wider">
                    {step.subtitle}
                  </div>
                </div>

                <p className="text-[#55575b] dark:text-[#a3a099] text-[14.5px] leading-[1.7] max-w-[460px]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
