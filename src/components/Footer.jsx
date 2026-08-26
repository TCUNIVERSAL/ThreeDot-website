import React from 'react';
import { MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/three-dot-logo.png';

export default function Footer({ onOpenContact }) {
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
    <footer className="border-t border-[#e2ddd5] bg-[#ece7de] text-[#55575b] pt-16 pb-12">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#e2ddd5]">

          {/* Brand Col */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={logoImg}
                alt="ThreeDot Logo"
                className="w-[32px] h-[26px] object-contain"
              />
              <span className="font-heading font-extrabold text-[18px] tracking-tight text-[#111315]">
                THREE<b className="text-[#b88628]">•</b>DOT
              </span>
            </div>
            <p className="text-[13px] text-[#55575b] max-w-sm leading-[1.65] mb-5">
              We turn business problems into working systems through AI, custom software, and intelligent automation.
            </p>
            <div className="text-[11px] font-mono text-[#b88628] font-bold mb-4">
              AI • SOFTWARE • AUTOMATION
            </div>
            <a
              href="mailto:revflow.co@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#111315] hover:text-[#b88628] transition-colors p-2.5 rounded-xl bg-[#ffffff] border border-[#e2ddd5] shadow-sm"
            >
              <Mail className="w-3.5 h-3.5 text-[#b88628]" />
              <span>revflow.co@gmail.com</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111315] font-bold mb-4">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a href="#solutions" className="hover:text-[#b88628] transition-colors">
                  Solutions & What We Build
                </a>
              </li>
              <li>
                <a href="#approach" className="hover:text-[#b88628] transition-colors">
                  Our Engineering Approach
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#b88628] transition-colors">
                  Selected Work & Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#b88628] transition-colors">
                  About ThreeDot
                </a>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Contact Team */}
          <div className="md:col-span-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111315] font-bold mb-4 flex items-center gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-[#b88628]" />
              <span>DIRECT WHATSAPP CONTACT</span>
            </div>

            <div className="space-y-2.5">
              {teamContacts.map((contact) => (
                <a
                  key={contact.name}
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#ffffff] border border-[#e2ddd5] hover:border-[#b88628] hover:bg-[#faf8f5] transition-all group cursor-pointer shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111315] group-hover:text-[#b88628] transition-colors">
                        {contact.name}
                      </div>
                      <div className="text-[11px] font-mono text-[#8e8a80]">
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8e8a80]">
          <span>© 2026 ThreeDot. All rights reserved.</span>
          <button
            onClick={onOpenContact}
            className="text-[11px] font-mono uppercase tracking-widest text-[#b88628] font-bold hover:text-[#8c6218] hover:underline"
          >
            Start a project inquiry →
          </button>
        </div>

      </div>
    </footer>
  );
}
