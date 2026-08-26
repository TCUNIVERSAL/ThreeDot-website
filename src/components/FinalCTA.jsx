import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

export default function FinalCTA({ onOpenContact }) {
  return (
    <section id="contact" className="min-h-[70vh] flex items-center py-28 md:py-36 bg-[radial-gradient(circle_at_50%_40%,rgba(184,134,40,0.12),transparent_40%)] bg-[#f6f3ed]">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto text-center">
        <div className="max-w-[1000px] mx-auto">

          <div className="eyebrow mb-6 text-[#b88628]">Have a problem worth solving?</div>

          <h2 className="font-heading font-extrabold text-[clamp(44px,7.5vw,104px)] tracking-[-0.065em] leading-[0.92] text-[#111315] mb-6">
            Let's build the <span className="text-[#b88628]">right system.</span>
          </h2>

          <p className="text-[#55575b] text-[16px] sm:text-[18px] max-w-[540px] mx-auto leading-[1.7] mb-10 font-normal">
            Tell us what is slowing your business down. We'll help turn it into a practical, scalable digital solution.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="button-primary text-sm py-4 px-8 cursor-pointer shadow-md hover:shadow-[0_10px_25px_rgba(184,134,40,0.3)]"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="mailto:revflow.co@gmail.com"
              className="button-secondary text-sm py-4 px-8"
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
