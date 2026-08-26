import React from 'react';
import { ArrowRight, TrendingUp, ShieldCheck, Activity, Sparkles, Building2 } from 'lucide-react';

export default function RevflowSection({ onOpenContact }) {
  return (
    <section id="revflow" className="py-28 md:py-36 border-b border-[rgba(215,160,58,0.18)] bg-[#141616] relative overflow-hidden">
      {/* Background Ambient Gold Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[rgba(215,160,58,0.06)] rounded-full blur-3xl pointer-events-none" />

      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(215,160,58,0.1)] border border-[rgba(215,160,58,0.3)] text-[#f1c76d] text-[11px] font-mono tracking-widest uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FLAGSHIP PRODUCT • BUILT BY THREEDOT</span>
            </div>

            <div className="font-mono text-xs uppercase tracking-widest text-[#9d9d98] mb-2">REVFLOW ENGINE</div>
            <h2 className="font-heading font-bold text-[clamp(30px,4vw,52px)] text-[#f4f0e7] leading-tight mb-6">
              Revenue Intelligence for Modern Hotels.
            </h2>

            <p className="text-[15px] sm:text-[16px] text-[#9d9d98] leading-relaxed mb-8">
              Revflow uses AI, competitor intelligence and live hotel booking curves to help revenue managers execute optimal dynamic pricing in real time.
            </p>

            {/* Feature Highlights */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[rgba(215,160,58,0.2)] flex items-center justify-center text-[#f1c76d] mt-0.5 shrink-0">
                  <TrendingUp className="w-3 h-3" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#f4f0e7]">Autonomous Dynamic Pricing</div>
                  <div className="text-xs text-[#9d9d98]">Real-time algorithmic rate adjustments based on live occupancy curves.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[rgba(215,160,58,0.2)] flex items-center justify-center text-[#f1c76d] mt-0.5 shrink-0">
                  <Activity className="w-3 h-3" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#f4f0e7]">Competitor Market Radar</div>
                  <div className="text-xs text-[#9d9d98]">Sub-minute rate scanning and sentiment analysis across direct competitors.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[rgba(215,160,58,0.2)] flex items-center justify-center text-[#f1c76d] mt-0.5 shrink-0">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#f4f0e7]">PMS & Channel Manager Sync</div>
                  <div className="text-xs text-[#9d9d98]">Two-way zero-delay integration with Opera, Cloudbeds, and major OTAs.</div>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenContact}
              className="button-primary cursor-pointer"
            >
              <span>Explore Revflow</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column: Dashboard Visual Mockup */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl bg-[#0d0e0e] border border-[rgba(215,160,58,0.25)] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-5 border-b border-[rgba(215,160,58,0.15)] mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="h-4 w-[1px] bg-white/10 mx-1" />
                  <span className="text-xs font-mono text-[#f4f0e7] font-semibold flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#f1c76d]" />
                    REVFLOW // THE GRAND RESORT • LIVE
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">AI OPTIMIZING</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#141616] border border-white/[0.05]">
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#9d9d98]">RevPAR DELTA</div>
                  <div className="text-lg sm:text-2xl font-bold text-[#f1c76d] mt-1">+28.4%</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">↑ Above CompSet</div>
                </div>
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#141616] border border-white/[0.05]">
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#9d9d98]">OCCUPANCY</div>
                  <div className="text-lg sm:text-2xl font-bold text-[#f4f0e7] mt-1">94.2%</div>
                  <div className="text-[10px] text-[#9d9d98] mt-0.5">Optimal Capacity</div>
                </div>
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#141616] border border-white/[0.05]">
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#9d9d98]">AVG DAILY RATE</div>
                  <div className="text-lg sm:text-2xl font-bold text-[#f4f0e7] mt-1">$418</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">+14% vs Market</div>
                </div>
              </div>

              {/* SVG Waveform Curve */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#141616] border border-white/[0.05] mb-5">
                <div className="flex items-center justify-between text-xs font-mono text-[#9d9d98] mb-3">
                  <span>AI RATE RECOMMENDATION CURVE</span>
                  <span className="text-[#f1c76d]">PREDICTED PEAK: 21:00 UTC</span>
                </div>
                <div className="w-full h-28 relative flex items-end">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f1c76d" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#d7a03a" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,80 Q50,40 100,60 T200,20 T300,45 T400,10 L400,100 L0,100 Z"
                      fill="url(#goldArea)"
                    />
                    <path
                      d="M0,80 Q50,40 100,60 T200,20 T300,45 T400,10"
                      fill="none"
                      stroke="#f1c76d"
                      strokeWidth="2.5"
                    />
                    <circle cx="200" cy="20" r="4" fill="#f1c76d" />
                    <circle cx="400" cy="10" r="4" fill="#f1c76d" />
                  </svg>
                </div>
              </div>

              {/* Decision Feed */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#1b1d1d] border border-[rgba(215,160,58,0.2)] text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#f1c76d]" />
                  <span className="text-[#f4f0e7] font-medium">Auto-Adjusted 48 Deluxe Suites rate to $435</span>
                </div>
                <span className="font-mono text-[10px] text-[#9d9d98]">2 mins ago</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
