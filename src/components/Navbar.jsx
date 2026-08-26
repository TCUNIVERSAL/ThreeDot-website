import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/three-dot-logo.png';

export default function Navbar({ onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Solutions', href: '#solutions' },
    { name: 'Approach', href: '#approach' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 h-[78px] flex items-center bg-[#f6f3ed]/90 border-b border-[#e2ddd5] backdrop-blur-[18px] transition-all">
      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto flex items-center justify-between">
        {/* Brand */}
        <a href="#company" className="flex items-center gap-2.5 font-heading font-extrabold text-[20px] tracking-[-0.04em] text-[#111315] group">
          <img
            src={logoImg}
            alt="ThreeDot logo"
            className="w-[35px] h-[28px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span>
            THREE<b className="text-[#b88628] font-extrabold">•</b>DOT
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-[#55575b] text-[13px] font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#b88628] transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenContact}
            className="px-5 py-2.5 bg-[#111315] text-[#ffffff] hover:bg-[#b88628] rounded-full text-[12px] font-bold tracking-wide transition-all duration-250 cursor-pointer shadow-sm"
          >
            Start a project
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#111315] hover:text-[#b88628] transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[78px] z-40 bg-[#f6f3ed] border-b border-[#e2ddd5] flex flex-col justify-start px-8 pt-10 md:hidden transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col gap-6 text-left">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-heading font-semibold text-[#111315] hover:text-[#b88628] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-6 border-t border-[#e2ddd5]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#111315] text-[#ffffff] hover:bg-[#b88628] transition-colors shadow-md"
            >
              Start a project
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
