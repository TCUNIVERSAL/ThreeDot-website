import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { useTextReveal } from '../components/useTextReveal';
import { BookOpen, Sparkles, Clock, ArrowRight, ArrowUpRight, Tag, User } from 'lucide-react';

export default function Insights() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroTitleRef = useTextReveal({ delay: 0.15, splitWords: true });

  // Dynamic reading scroll progress tracker
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['All', 'AI Engineering', 'Architecture', 'ERP & Systems', 'Web Performance'];

  const articles = [
    {
      id: 1,
      title: 'Architecting Autonomous Multi-Agent AI Pipelines for Real-Time Enterprise Operations',
      category: 'AI Engineering',
      readTime: '6 min read',
      date: 'Aug 2026',
      author: 'ThreeDot Labs',
      summary: 'How self-healing autonomous agents orchestrate live vector searches, document comprehension, and executive alerting with sub-second execution.',
      featured: true,
      image: '/what-we-engineer/ai-systems.jpg',
      badge: 'FEATURED EDITORIAL',
    },
    {
      id: 2,
      title: 'Eliminating Latency in Global Voice AI Assistants: Neural Speech-to-Intent in <250ms',
      category: 'AI Engineering',
      readTime: '4 min read',
      date: 'Jul 2026',
      author: 'Engineering Team',
      summary: 'Optimizing WebSocket duplex streaming and local buffer chunks for natural conversational voice interfaces.',
      featured: false,
      image: '/what-we-engineer/cloud-infra.jpg',
      badge: 'SPEECH AI',
    },
    {
      id: 3,
      title: 'Modernizing Supply Chain WMS: Moving from Legacy Silos to Distributed Microservices',
      category: 'ERP & Systems',
      readTime: '8 min read',
      date: 'Jun 2026',
      author: 'Systems Lead',
      summary: 'Lessons learned coordinating 14 multi-branch fulfillment hubs with live telemetry and zero data desynchronization.',
      featured: false,
      image: '/what-we-engineer/custom-software.jpg',
      badge: 'ENTERPRISE ERP',
    },
    {
      id: 4,
      title: '3D Web Trigonometry and ScrollTrigger Pinned Physics at 60fps',
      category: 'Web Performance',
      readTime: '5 min read',
      date: 'May 2026',
      author: 'Creative Frontend',
      summary: 'Reverse-engineering mathematical cylindrical arc projections, dynamic depth-of-field blur, and inertial momentum scrubbing.',
      featured: false,
      image: '/creation-bg.jpg',
      badge: 'CREATIVE DEV',
    },
    {
      id: 5,
      title: 'Automated WhatsApp Ordering & CRM Ingestion: Turning Chats into Revenue',
      category: 'Architecture',
      readTime: '4 min read',
      date: 'Apr 2026',
      author: 'Solutions Team',
      summary: 'Building self-serve interactive catalogs, webhook dispatchers, and automated multi-tenant customer service bots.',
      featured: false,
      image: '/what-we-engineer/automation.jpg',
      badge: 'AUTOMATION',
    },
  ];

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((art) => art.category === activeCategory);

  const featuredArticle = articles.find((art) => art.featured);

  return (
    <div className="min-h-screen bg-[#f6f3ed] dark:bg-[#111315] text-[#111315] dark:text-[#f6f3ed] selection:bg-[#b88628] selection:text-[#ffffff] relative transition-colors duration-400">
      
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-[var(--gold)] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      <main className="site relative z-10 pt-20">
        
        {/* Page Hero Header */}
        <section className="py-16 sm:py-20 border-b border-[var(--line)] bg-gradient-to-b from-[var(--parchment)] to-[var(--parchment-subtle)] transition-colors duration-400">
          <div className="w-full max-w-[1840px] px-4 sm:px-8 lg:px-14 mx-auto">
            <div className="max-w-4xl">
              <div className="eyebrow flex items-center gap-2 mb-4 text-[var(--gold)]">
                <BookOpen className="w-4 h-4 text-[var(--gold)]" />
                <span>STUDIO INSIGHTS & ENGINEERING EDITORIALS</span>
              </div>
              <h1 ref={heroTitleRef} className="font-heading font-extrabold leading-[0.98] tracking-[-0.055em] text-[var(--charcoal)] mb-6" style={{ fontSize: 'var(--fs-xxl)' }}>
                Technical thinking, modern systems & architecture.
              </h1>
              <p className="text-[var(--slate)] font-normal leading-relaxed max-w-2xl" style={{ fontSize: 'var(--fs-body)' }}>
                Deep dives into autonomous AI orchestration, custom enterprise software, creative 3D web physics, and operational automation.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`tag-pill px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[var(--charcoal)] text-white border-[var(--charcoal)]'
                      : 'bg-[var(--parchment-card)] border-[var(--line)] text-[var(--slate)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Editorial Spotlight */}
        {featuredArticle && activeCategory === 'All' && (
          <section className="py-14 border-b border-[var(--line)]">
            <div className="w-full max-w-[1840px] px-4 sm:px-8 lg:px-14 mx-auto">
              <div
                onClick={() => setContactModalOpen(true)}
                className="group cursor-pointer rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="px-3 py-1 rounded-full bg-[var(--gold)]/15 text-[var(--gold)] text-xs font-mono font-bold">
                        {featuredArticle.badge}
                      </span>
                      <span className="text-xs font-mono text-[var(--slate)]">
                        {featuredArticle.readTime} • {featuredArticle.date}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[var(--charcoal)] tracking-tight leading-snug group-hover:text-[var(--gold)] transition-colors mb-4">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-8 border-t border-[var(--line)] mt-8 text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] group-hover:text-[var(--gold)] transition-colors">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[440px] bg-[var(--charcoal)] overflow-hidden">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Secondary Articles Grid */}
        <section className="py-16">
          <div className="w-full max-w-[1840px] px-4 sm:px-8 lg:px-14 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredArticles
                .filter((art) => (activeCategory === 'All' ? !art.featured : true))
                .map((art) => (
                  <div
                    key={art.id}
                    onClick={() => setContactModalOpen(true)}
                    className="group cursor-pointer rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] overflow-hidden flex flex-col justify-between p-6 sm:p-8 shadow-2xs card-hover-lift"
                  >
                    <div>
                      <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-[var(--charcoal)]">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#f1c76d] text-[10.5px] font-mono font-bold">
                          {art.badge}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono text-[var(--slate)] mb-3">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{art.readTime}</span>
                        <span>•</span>
                        <span>{art.category}</span>
                      </div>

                      <h3 className="text-xl font-heading font-bold text-[var(--charcoal)] tracking-tight leading-snug group-hover:text-[var(--gold)] transition-colors mb-3">
                        {art.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed line-clamp-3">
                        {art.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-[var(--line)] mt-6 text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] group-hover:text-[var(--gold)] transition-colors">
                      <span>Read Insight</span>
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Final CTA & Minimal Dark Footer */}
        <FinalCTA onOpenContact={() => setContactModalOpen(true)} />
        <Footer onOpenContact={() => setContactModalOpen(true)} />
      </main>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
}
