import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import gsap from 'gsap';
import logoImg from '../assets/three-dot-logo.png';
import ScatterText from './ScatterText';

/* ─── Pixel-art hamburger SVG paths (extracted from Weichie's DOM) ─── */
const HAMBURGER_OPEN =
  'M27.535 2.31C27.535 1.03 26.535 0 25.303 0H6.698C5.465 0 4.465 1.03 4.465 2.31 4.465 3.59 3.465 4.62 2.233 4.62.999 4.62 0 5.66 0 6.93v.76C0 8.97.999 10 2.233 10h.735c1.232 0 2.232-1.03 2.232-2.31 0-1.28 1-2.31 2.232-2.31h17.135c1.232 0 2.232 1.03 2.232 2.31C26.8 8.97 27.8 10 29.032 10h.735C31 10 32 8.97 32 7.69v-.76C32 5.66 31 4.62 29.768 4.62c-1.233 0-2.233-1.03-2.233-2.31zM26.8 13H2.232C1 13 0 14.15 0 15.58v.84C0 17.85 1 19 2.232 19h27.536C31 19 32 17.85 32 16.42v-.84C32 14.15 31 13 29.768 13H26.8zm0 11.31c0 1.28-1 2.31-2.233 2.31H7.433c-1.233 0-2.233-1.03-2.233-2.31 0-1.28-1-2.31-2.232-2.31H2.233C1 22 0 23.03 0 24.31v.76C0 26.34 1 27.38 2.233 27.38c1.232 0 2.232 1.03 2.232 2.31C4.465 30.97 5.465 32 6.698 32h18.604C26.535 32 27.535 30.97 27.535 29.69c0-1.28 1-2.31 2.233-2.31C31 27.38 32 26.34 32 25.07v-.76C32 23.03 31 22 29.768 22h-.736c-1.232 0-2.232 1.03-2.232 2.31z';

const HAMBURGER_CLOSE =
  'M25.38 23.34v-.4c0-.91-.73-1.64-1.64-1.64h-.4c-.91 0-1.64-.73-1.64-1.64v-.4c0-.91-.73-1.64-1.64-1.64h-.4c-.91 0-1.64-.73-1.64-1.64 0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64-.73 1.64-1.64v-.4c0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64-.73 1.64-1.64v-.4c0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64-.73 1.64-1.64v-.81c0-.91-.73-1.64-1.64-1.64h-.81c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64-0.91 0-1.64-.73-1.64-1.64v-.4c0-.91-.73-1.64-1.64-1.64h-.4c-.91 0-1.64-.73-1.64-1.64v-.4c0-.91-.73-1.64-1.64-1.64h-.4c-.91 0-1.64-.73-1.64-1.64v-.4c0-.91-.73-1.64-1.64-1.64h-.4c-.91 0-1.64.73-1.64 1.64v.81c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64v.4c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64v.4c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64v.4c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64 0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.4c0 .91-.73 1.64-1.64 1.64h-.4c-.91 0-1.64.73-1.64 1.64v.81c0 .91.73 1.64 1.64 1.64h.81c.91 0 1.64-.73 1.64-1.64v-.4c0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64-.73 1.64-1.64v-.4c0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64-.73 1.64-1.64v-.4c0-.91.73-1.64 1.64-1.64h.4c.91 0 1.64.73 1.64 1.64v.4c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64v.4c0 .91.73 1.64 1.64 1.64h.4c.91 0 1.64.73 1.64 1.64v.81c0 .91-.73 1.64-1.64 1.64h-.81c-.91 0-1.64-.73-1.64-1.64v-.4c0-.91-.73-1.64-1.64-1.64z';

export default function Navbar({ onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const hamburgerRef = useRef(null);
  const mobileLinksRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  /* Animate hamburger SVG morph */
  useEffect(() => {
    if (!hamburgerRef.current) return;
    const path = hamburgerRef.current;
    gsap.to(path, {
      attr: { d: mobileMenuOpen ? HAMBURGER_CLOSE : HAMBURGER_OPEN },
      duration: 0.45,
      ease: 'power2.inOut',
    });
  }, [mobileMenuOpen]);

  /* Stagger mobile links entrance */
  useEffect(() => {
    if (!mobileLinksRef.current) return;
    const links = mobileLinksRef.current.querySelectorAll('.mobile-nav-link');
    if (mobileMenuOpen) {
      gsap.fromTo(
        links,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.1 }
      );
    }
  }, [mobileMenuOpen]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ];

  const HandSvg = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );

  const PillCTA = ({ onClick, as: Tag = 'button', to, className = '' }) => {
    const props = Tag === 'button'
      ? { onClick, type: 'button' }
      : { to };
    return (
      <Tag {...props} className={`pill-contact cursor-pointer ${className}`} aria-label="Get in touch with ThreeDot">
        <span>Start a project</span>
        <span className="pill-contact__icon" aria-hidden="true"><HandSvg /></span>
      </Tag>
    );
  };

  return (
    <header className="sticky top-0 z-50 h-[78px] flex items-center bg-[var(--parchment)]/92 border-b border-[var(--line)] backdrop-blur-[20px] transition-colors duration-400">
      <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 font-heading font-extrabold text-[20px] tracking-[-0.04em] text-[var(--charcoal)] group shrink-0">
          <img
            src={logoImg}
            alt="ThreeDot logo"
            className="w-[34px] h-[28px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <ScatterText text="THREE•DOT" className="font-extrabold tracking-[-0.04em]" />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-8 text-[15px] sm:text-[16px] font-semibold tracking-tight">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={`relative py-1 select-none transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--gold)] font-bold'
                      : 'text-[var(--charcoal)] hover:text-[var(--gold)]'
                  }`}
                >
                  <ScatterText
                    text={link.name}
                    scatterY={8}
                    scatterX={2}
                    scatterRot={14}
                    className="inline-block"
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Medium Screen Nav Links */}
        <nav className="hidden md:flex lg:hidden items-center gap-6 text-[15px] font-semibold tracking-tight">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={`relative py-1 select-none transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--gold)] font-bold'
                    : 'text-[var(--charcoal)] hover:text-[var(--gold)]'
                }`}
              >
                <ScatterText
                  text={link.name}
                  scatterY={8}
                  scatterX={2}
                  scatterRot={14}
                  className="inline-block"
                />
              </NavLink>
            );
          })}
        </nav>

        {/* Controls: Theme Switcher & CTA Pill */}
        <div className="flex items-center gap-3">
          
          {/* Light / Dark Mode Toggle — Rolling Icon Clip */}
          <button
            onClick={toggleTheme}
            type="button"
            className="w-10 h-10 rounded-full bg-[var(--parchment-card)] border border-[var(--line)] flex items-center justify-center text-[var(--charcoal)] shadow-2xs hover:border-[var(--gold)] transition-all cursor-pointer group theme-toggle-clip"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-pressed={theme === 'dark'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <span
              key={theme}
              className="theme-toggle-clip__icon theme-toggle-clip__icon--enter"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-[var(--slate)] group-hover:text-[var(--gold)]" />
              ) : (
                <Sun className="w-4 h-4 text-[var(--gold-light)] group-hover:text-[var(--gold)]" />
              )}
            </span>
          </button>

          {/* Desktop CTA Pill */}
          <div className="hidden md:flex items-center">
            {onOpenContact ? (
              <PillCTA onClick={onOpenContact} />
            ) : (
              <PillCTA as={Link} to="/contact" />
            )}
          </div>

          {/* Pixel-Art Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-7 h-7" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path ref={hamburgerRef} d={HAMBURGER_OPEN} />
            </svg>
          </button>
        </div>

      </div>

      {/* ─── Fullscreen Mobile Menu Overlay ─── */}
      <div
        className={`fixed inset-0 top-[78px] z-40 bg-[var(--parchment)] flex flex-col justify-between px-8 pt-10 pb-8 md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-4'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out-expo)' }}
      >
        <div ref={mobileLinksRef}>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link py-3 font-heading font-semibold text-[var(--charcoal)] hover:text-[var(--gold)] transition-colors border-b border-[var(--line-subtle)]"
                style={{ fontSize: 'var(--fs-l)' }}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-nav-link pt-6">
          {onOpenContact ? (
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="w-full py-4 rounded-full text-sm font-bold bg-[var(--charcoal)] text-white hover:bg-[var(--gold)] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start a project</span>
              <HandSvg />
            </button>
          ) : (
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-4 rounded-full text-sm font-bold bg-[var(--charcoal)] text-white hover:bg-[var(--gold)] transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <span>Start a project</span>
              <HandSvg />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
