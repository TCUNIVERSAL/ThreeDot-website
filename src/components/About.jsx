import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

export default function About({ onOpenContact }) {
  return (
    <section id="about" className="py-28 md:py-36 border-b border-[#e2ddd5] bg-[#ece7de]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">
        <div className="max-w-4xl">
          <div className="eyebrow flex items-center gap-2 mb-6 text-[#b88628]">
            <Terminal className="w-4 h-4 text-[#b88628]" />
            <span>Technology With a Purpose</span>
          </div>

          <h2 className="font-heading font-extrabold text-[clamp(32px,4.5vw,56px)] leading-[1.06] text-[#111315] tracking-[-0.05em] mb-6">
            Technology is only useful when it moves the business forward.
          </h2>

          <p className="text-[17px] sm:text-[19px] text-[#55575b] font-normal leading-relaxed mb-10 max-w-3xl">
            ThreeDot builds practical technology, autonomous workflows, and AI systems for businesses that want to automate, modernize and operate smarter.
          </p>

          <button
            onClick={onOpenContact}
            className="button-primary cursor-pointer"
          >
            <span>Meet ThreeDot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
