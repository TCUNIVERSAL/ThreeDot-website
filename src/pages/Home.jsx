import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import Services from '../components/Services';
import WhyThreeDot from '../components/WhyThreeDot';
import ProjectShowcase from '../components/ProjectShowcase';
import About from '../components/About';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function Home() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleOpenContact = () => setContactModalOpen(true);
  const handleCloseContact = () => setContactModalOpen(false);

  return (
    <div className="min-h-screen bg-[#f6f3ed] text-[#111315] selection:bg-[#b88628] selection:text-[#ffffff] relative">

      {/* 2A. Desktop: Fixed Static 16:9 Background */}
      <div
        className="hidden md:flex fixed inset-0 z-0 w-full h-full pointer-events-none overflow-hidden items-center justify-center"
        aria-hidden="true"
      >
        <img
          src="/creation-bg.jpg"
          alt=""
          className="w-full h-full object-cover scale-[1.06] opacity-[0.38] mix-blend-multiply select-none"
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
          className="w-full h-full object-cover object-center scale-[1.12] opacity-[0.34] mix-blend-multiply select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f6f3ed]/30 to-[#f6f3ed] pointer-events-none" />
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

        {/* Solutions & What We Build (Horizontal Marquee) */}
        <Services onOpenContact={handleOpenContact} />

        {/* Our Approach: 4-Step Process List */}
        <WhyThreeDot />

        {/* Products & Solutions Showcase (Left Details + Right Animated Mockup) */}
        <ProjectShowcase onOpenContact={handleOpenContact} />

        {/* Who We Are: About Statement */}
        <About onOpenContact={handleOpenContact} />

        {/* Final CTA Spotlight */}
        <FinalCTA onOpenContact={handleOpenContact} />

        {/* Minimal Luxury Dark Footer */}
        <Footer onOpenContact={handleOpenContact} />
      </main>

      {/* Contact Inquiry Modal */}
      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />
    </div>
  );
}
