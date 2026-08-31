import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, ArrowUpRight, Clock, Globe } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import logoImg from '../assets/three-dot-logo.png';

export default function Footer({ onOpenContact }) {
  const [studioStatus, setStudioStatus] = useState({
    india: { isOpen: true, displayTime: '' },
  });

  const getStudioStatus = (timeZone) => {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
      weekday: 'short',
    });

    const parts = formatter.formatToParts(now);
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '12', 10);
    const day = parts.find((p) => p.type === 'weekday')?.value;

    const isWeekend = ['Sat', 'Sun'].includes(day);
    const isOpen = !isWeekend && hour >= 9 && hour < 19;

    const displayTime = now.toLocaleTimeString('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    return { isOpen, displayTime };
  };

  useEffect(() => {
    const updateTimes = () => {
      setStudioStatus({
        india: getStudioStatus('Asia/Kolkata'),
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 10000);
    return () => clearInterval(interval);
  }, []);

  const teamContacts = [
    {
      name: 'Vatsal Vachhani',
      phone: '+91 6354283810',
      whatsappUrl: 'https://wa.me/916354283810?text=Hi%20Vatsal,%20I%20would%20like%20to%20connect%20with%20ThreeDot.'
    },
    {
      name: 'Vishwas Chaudhary',
      phone: '+91 9081452843',
      whatsappUrl: 'https://wa.me/919081452843?text=Hi%20Vishwas,%20I%20would%20like%20to%20connect%20with%20ThreeDot.'
    },
    {
      name: 'Dhruvil Patel',
      phone: '+91 7990935258',
      whatsappUrl: 'https://wa.me/917990935258?text=Hi%20Dhruvil,%20I%20would%20like%20to%20connect%20with%20ThreeDot.'
    }
  ];

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--parchment-subtle)] text-[var(--slate)] pt-16 pb-12 relative transition-colors duration-400">
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">

        {/* Live Studio Clock — India HQ */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-[#e2ddd5] dark:border-white/10 mb-12 text-xs font-mono text-[#55575b] dark:text-[#a3a099]">
          <div className="flex items-center gap-2 font-bold text-[#111315] dark:text-white">
            <Globe className="w-3.5 h-3.5 text-[#b88628]" />
            <span>INDIA HQ — LIVE STATUS:</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${studioStatus.india.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span className="font-semibold text-[#111315] dark:text-white">IST:</span>
            <span>{studioStatus.india.displayTime || '04:30 PM'}</span>
            <span className="text-[10px] text-[#8e8a80]">({studioStatus.india.isOpen ? 'OPEN' : 'AFTER HOURS'})</span>
          </div>
        </div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#e2ddd5] dark:border-white/10">

          {/* Brand Col */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={logoImg}
                alt="ThreeDot Logo"
                className="w-[32px] h-[26px] object-contain"
              />
              <span className="font-heading font-extrabold text-[18px] tracking-tight text-[#111315] dark:text-white">
                THREE<b className="text-[#b88628]">•</b>DOT
              </span>
            </div>
            <p className="text-[13px] text-[var(--slate)] max-w-sm leading-[1.65] mb-5">
              We turn business problems into working systems through AI, custom software, and intelligent automation.
            </p>

            {/* Animated Project Counter (Weichie footer pattern) */}
            <div className="flex items-baseline gap-2 mb-5">
              <span className="font-heading font-extrabold text-2xl text-[var(--charcoal)]">
                <AnimatedCounter target={128} suffix="+" duration={2} />
              </span>
              <span className="text-[11px] font-mono text-[var(--muted)] font-semibold">PROJECTS DELIVERED</span>
            </div>

            <div className="text-[11px] font-mono text-[var(--gold)] font-bold mb-4">
              AI • SOFTWARE • AUTOMATION
            </div>
            <a
              href="mailto:revflow.co@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-mono text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors p-2.5 rounded-xl bg-[var(--parchment-card)] border border-[var(--line)] shadow-xs"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>revflow.co@gmail.com</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111315] dark:text-white font-bold mb-4">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-[13.5px] font-medium">
              <li>
                <Link to="/work" className="hover:text-[#b88628] transition-colors">
                  Work & Projects
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#b88628] transition-colors">
                  Services & Systems
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#b88628] transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#b88628] transition-colors">
                  Insights & Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#b88628] transition-colors">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Contact Team */}
          <div className="md:col-span-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111315] dark:text-white font-bold mb-4 flex items-center gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-[#b88628]" />
              <span>DIRECT TECHNICAL DISPATCH</span>
            </div>

            <div className="space-y-2.5">
              {teamContacts.map((contact) => (
                <a
                  key={contact.name}
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#ffffff] dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 hover:border-[#b88628] dark:hover:border-[#b88628] hover:bg-[#faf8f5] dark:hover:bg-[#202225] transition-all group cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111315] dark:text-white group-hover:text-[#b88628] transition-colors">
                        {contact.name}
                      </div>
                      <div className="text-[11px] font-mono text-[#8e8a80] dark:text-[#a3a099]">
                        {contact.phone}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#b88628] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Chat on WhatsApp <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8e8a80] dark:text-[#73716b]">
          <span>© 2026 ThreeDot Software Solutions. All rights reserved.</span>
          <button
            onClick={onOpenContact}
            className="text-[11px] font-mono uppercase tracking-widest text-[#b88628] font-bold hover:text-[#8c6218] hover:underline cursor-pointer"
          >
            Start a project inquiry →
          </button>
        </div>

      </div>
    </footer>
  );
}
