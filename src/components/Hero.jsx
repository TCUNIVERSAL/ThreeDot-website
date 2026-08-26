import React from 'react';
import { ArrowRight } from 'lucide-react';
import SplitText from './SplitText';

export default function Hero({ onOpenContact }) {
  return (
    <section className="relative min-h-[80vh] md:min-h-[85vh] flex items-center border-b border-[#e2ddd5] py-14 sm:py-20 md:py-28">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">

        {/* ─── DESKTOP HERO (md and above) ─── */}
        <div className="hidden md:grid md:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-center">
          {/* Left Column: Eyebrow + SplitText Heading */}
          <div className="w-full flex flex-col justify-center">
            <div className="eyebrow mb-5 text-[#b88628] text-[11px] font-bold tracking-[0.22em] uppercase">
              Digital transformation / AI / Software
            </div>

            <SplitText
              tag="h1"
              className="font-heading font-extrabold text-[clamp(42px,6.4vw,86px)] leading-[1.02] tracking-[-0.06em] text-[#111315] max-w-[900px]"
              delay={30}
              duration={0.8}
              ease="power3.out"
              splitType="words, chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              textAlign="left"
            >
              We turn business problems into <span className="text-[#b88628]">working systems.</span>
            </SplitText>
          </div>

          {/* Right Column: Copy + CTA Buttons wrapped in frosted transparent card */}
          <div className="flex flex-col justify-center lg:pl-4">
            <div className="bg-[#f6f3ed]/2 backdrop-blur-md border border-[#e2ddd5]/80 rounded-2xl p-6 sm:p-8 shadow-[0_10px_32px_rgba(17,19,21,0.04)]">
              <p className="text-[#333538] text-[16px] sm:text-[17px] leading-[1.75] max-w-[440px] mb-7 font-normal">
                ThreeDot builds AI-powered software, custom applications, and automation that make everyday business work easier and more efficient.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenContact}
                  className="button-primary cursor-pointer"
                >
                  <span>Build with us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#solutions"
                  className="button-secondary"
                >
                  <span>Explore solutions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── MOBILE HERO (below md) ─── */}
        <div className="block md:hidden relative pt-2 pb-10">
          <div className="eyebrow mb-4 text-[#b88628] text-[10.5px] font-bold tracking-[0.22em] uppercase">
            DIGITAL TRANSFORMATION / AI / SOFTWARE
          </div>

          <div className="mb-6">
            <SplitText
              tag="h1"
              className="font-heading font-extrabold text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.055em] text-[#111315]"
              delay={30}
              duration={0.8}
              ease="power3.out"
              splitType="words, chars"
              from={{ opacity: 0, y: 30 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              textAlign="left"
            >
              We turn business problems into <span className="text-[#b88628]">working systems.</span>
            </SplitText>
          </div>

          <div className="bg-[#f6f3ed]/75 backdrop-blur-md border border-[#e2ddd5]/80 rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(17,19,21,0.04)]">
            <p className="text-[#333538] text-[14.5px] leading-[1.65] mb-6 font-normal max-w-[360px]">
              ThreeDot builds AI-powered software, custom applications, and automation that make everyday business work easier and more efficient.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenContact}
                className="button-primary text-xs py-3.5 px-6 cursor-pointer"
              >
                <span>Build with us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="#solutions"
                className="button-secondary text-xs py-3.5 px-6"
              >
                <span>Explore solutions</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
