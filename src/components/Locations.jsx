import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Quote, Sparkles } from 'lucide-react';

export default function Locations() {
  const [office, setOffice] = useState({
    isOpen: false,
    time: '--:--',
    badge: 'Checking...',
    date: '',
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const timeFmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        weekday: 'short',
      });
      const dateFmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      const parts = timeFmt.formatToParts(now);
      const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10);
      const minute = parts.find((p) => p.type === 'minute')?.value || '00';
      const weekday = parts.find((p) => p.type === 'weekday')?.value;
      const isWeekend = ['Sat', 'Sun'].includes(weekday);
      const isOpen = !isWeekend && hour >= 9 && hour < 19;

      setOffice({
        isOpen,
        time: `${hour.toString().padStart(2, '0')}:${minute}`,
        badge: isOpen ? 'Studio is open' : 'Studio is closed',
        date: dateFmt.format(now),
      });
    };

    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="locations" className="py-20 md:py-28 px-6 sm:px-10 lg:px-14 bg-[var(--parchment-card)] border-t border-[var(--line)] transition-colors duration-400">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow flex items-center gap-2 text-[var(--gold)] mb-2">
              <MapPin className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>HEADQUARTERED IN INDIA</span>
            </div>
            <h2 className="font-heading font-extrabold tracking-tight text-[var(--charcoal)]" style={{ fontSize: 'var(--fs-l)' }}>
              Where We Build
            </h2>
          </div>
          <p className="text-sm text-[var(--slate)] max-w-md leading-relaxed">
            Our engineering studio operates from India, serving clients globally with precision-crafted digital systems.
          </p>
        </div>

        {/* Two-Column Layout: Quote + Office Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left: Inspirational Quote Card */}
          <div className="relative p-10 sm:p-12 rounded-3xl border border-[var(--line)] bg-[var(--parchment)] flex flex-col justify-between min-h-[320px] overflow-hidden group hover:border-[var(--gold)]/30 transition-all duration-500">
            {/* Decorative accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--gold)] via-[var(--gold)]/40 to-transparent" />
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-[var(--gold)]/[0.04] rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <Quote className="w-10 h-10 text-[var(--gold)]/30 mb-6 -scale-x-100" />
              <blockquote className="font-heading font-bold text-[clamp(22px,2.5vw,32px)] leading-[1.3] tracking-tight text-[var(--charcoal)] mb-6">
                We don't just write code —<br />
                <span className="text-[var(--gold)]">we engineer systems</span> that<br />
                become the backbone of<br />
                businesses.
              </blockquote>
            </div>

            <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-[var(--line)]">
              <div className="w-10 h-10 rounded-full bg-[var(--charcoal)] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[var(--gold)]" />
              </div>
              <div>
                <div className="text-sm font-bold text-[var(--charcoal)]">Three Dot Philosophy</div>
                <div className="text-xs text-[var(--slate)]">Build with precision • Ship with confidence • Scale without limits</div>
              </div>
            </div>
          </div>

          {/* Right: India Office Card — Live Status */}
          <div className="relative p-10 sm:p-12 rounded-3xl border border-[var(--line)] bg-[var(--parchment)] flex flex-col justify-between min-h-[320px] overflow-hidden hover:border-[var(--gold)]/30 transition-all duration-500">
            {/* Decorative accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--gold)]/40 to-[var(--gold)]" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[var(--gold)]/[0.04] rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Location & Status */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🇮🇳</span>
                    <h3 className="text-3xl font-bold font-heading text-[var(--charcoal)] tracking-tight">India</h3>
                  </div>
                  <p className="text-sm text-[var(--slate)] font-medium">Gujarat, India</p>
                </div>
                <span className={`inline-flex items-center text-xs font-semibold px-3.5 py-1.5 rounded-full border ${
                  office.isOpen
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                    : 'border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400'
                }`}>
                  <span className={`w-2 h-2 rounded-full mr-2 ${
                    office.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'
                  }`} />
                  <span>{office.badge}</span>
                </span>
              </div>

              {/* Office Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-[var(--gold)]" />
                  <span className="text-[var(--charcoal)] font-medium">Mon – Fri: 09:30 – 18:30 IST</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-[var(--gold)]" />
                  <span className="text-[var(--charcoal)] font-medium">UTC+5:30 • Indian Standard Time</span>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-[var(--parchment-card)] border border-[var(--line)]">
                  <div className="text-[10px] font-mono text-[var(--slate)] font-semibold uppercase">Clients</div>
                  <div className="text-lg font-bold text-[var(--charcoal)] mt-0.5">Global</div>
                </div>
                <div className="p-3 rounded-2xl bg-[var(--parchment-card)] border border-[var(--line)]">
                  <div className="text-[10px] font-mono text-[var(--slate)] font-semibold uppercase">Response</div>
                  <div className="text-lg font-bold text-[var(--gold)] mt-0.5">&lt;2hr</div>
                </div>
                <div className="p-3 rounded-2xl bg-[var(--parchment-card)] border border-[var(--line)]">
                  <div className="text-[10px] font-mono text-[var(--slate)] font-semibold uppercase">Uptime</div>
                  <div className="text-lg font-bold text-emerald-700 mt-0.5">99.9%</div>
                </div>
              </div>
            </div>

            {/* Bottom: Live Clock */}
            <div className="relative z-10 flex justify-between items-end border-t border-[var(--line)] pt-5 mt-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)] block">India Standard Time</span>
                <span className="text-[11px] text-[var(--slate)] mt-0.5 block">{office.date}</span>
              </div>
              <span className="text-4xl font-mono font-bold text-[var(--charcoal)] tracking-tight tabular-nums">{office.time}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
