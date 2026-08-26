import React from 'react';

export default function Statement() {
  return (
    <section className="min-h-[60vh] flex items-center border-b border-[rgba(215,160,58,0.18)] bg-[linear-gradient(90deg,transparent_0%,rgba(215,160,58,0.045)_100%)] bg-[#141616] py-28 md:py-36">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">
        <div className="eyebrow mb-6">The ThreeDot mindset</div>
        <h2 className="font-heading font-bold text-[clamp(40px,6.5vw,88px)] leading-[0.98] tracking-[-0.06em] text-[#f4f0e7] max-w-[1100px]">
          Less manual work. More <span className="text-[#f1c76d]">intelligent action.</span>
        </h2>
      </div>
    </section>
  );
}
