import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import Services from '../components/Services';
import WhatWeEngineer from '../components/WhatWeEngineer';
import WhyThreeDot from '../components/WhyThreeDot';
import CylinderShowcase from '../components/CylinderShowcase';
import ProjectShowcase from '../components/ProjectShowcase';
import About from '../components/About';
import FinalCTA from '../components/FinalCTA';
import Locations from '../components/Locations';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import InfiniteMarquee from '../components/InfiniteMarquee';

export default function Home() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleOpenContact = () => setContactModalOpen(true);
  const handleCloseContact = () => setContactModalOpen(false);

  return (
    <div className="min-h-screen bg-[var(--parchment)] text-[var(--charcoal)] selection:bg-[var(--gold)] selection:text-white relative transition-colors duration-400">

      {/* 2A. Desktop: Fixed Static 16:9 Background */}
      <div
        className="hidden md:flex fixed inset-0 z-0 w-full h-full pointer-events-none overflow-hidden items-center justify-center"
        aria-hidden="true"
      >
        <img
          src="/creation-bg.jpg"
          alt=""
          className="w-full h-full object-cover scale-[1.06] opacity-[0.38] dark:opacity-[0.08] mix-blend-multiply dark:mix-blend-screen select-none"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(184,134,40,0.06),transparent_60%)] pointer-events-none" />
      </div>

      {/* 2B. Mobile: Vertical Background Matching Screenshot 2 */}
      <div
        className="md:hidden absolute top-0 left-0 right-0 h-[880px] pointer-events-none overflow-hidden z-0"
        aria-hidden="true"
      >
        <img
          src="/creation-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center scale-[1.12] opacity-[0.34] dark:opacity-[0.08] mix-blend-multiply dark:mix-blend-screen select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f6f3ed]/30 dark:via-[#111315]/30 to-[#f6f3ed] dark:to-[#111315] pointer-events-none" />
      </div>

      {/* 3. Main Website Shell (Information Section) */}
      <main
        id="company"
        className="site relative z-10 min-h-screen bg-transparent"
      >
        {/* Sticky Navbar with Brand, Links, & Gold Pill CTA */}
        <Navbar onOpenContact={handleOpenContact} />

        {/* Hero Section (Contains Apple Wallpaper Depth Effect & Cloud Fade on Mobile) */}
        <Hero onOpenContact={handleOpenContact} />

        {/* Reality of Modern Operations: Problems */}
        <ProblemSection />

        {/* Infinite Marquee Strip — Services */}
        <InfiniteMarquee
          items={['Web Development', 'AI Systems', 'Enterprise ERP', 'Cloud Infrastructure', 'Custom Integrations', 'Data Pipelines', 'Mobile Apps', 'E-Commerce']}
          separator="✦"
          speed={35}
          className="py-6 border-y border-[var(--line)]"
        />

        {/* Solutions & What We Build (Horizontal Marquee) */}
        <Services onOpenContact={handleOpenContact} />

        {/* What We Engineer: Interactive Showcase */}
        <WhatWeEngineer />

        {/* Our Approach: 4-Step Process List */}
        <WhyThreeDot />

        {/* Scroll-Driven Pinned 3D Cylinder Showcase */}
        <CylinderShowcase onOpenContact={handleOpenContact} />

        {/* Products & Solutions Showcase (Left Details + Right Animated Mockup) */}
        <ProjectShowcase onOpenContact={handleOpenContact} />

        {/* Who We Are: About Statement */}
        <About onOpenContact={handleOpenContact} />

        {/* Final CTA Spotlight */}
        {/* Infinite Marquee Strip — Capabilities (Reverse) */}
        <InfiniteMarquee
          items={['Strategy', 'Design', 'Engineering', 'Automation', 'Analytics', 'Security', 'DevOps', 'Scale']}
          separator="•"
          speed={40}
          reverse
          className="py-6 border-y border-[var(--line)]"
        />

        {/* Final CTA Spotlight */}
        <FinalCTA onOpenContact={handleOpenContact} />

        {/* Dynamic Multi-Timezone Studio Locations & Operating Status */}
        <Locations />

        {/* Minimal Luxury Dark Footer */}
        <Footer onOpenContact={handleOpenContact} />
      </main>

      {/* Contact Inquiry Modal */}
      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />
    </div>
  );
}
