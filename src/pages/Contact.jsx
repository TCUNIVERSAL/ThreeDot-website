import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import { useTextReveal } from '../components/useTextReveal';
import { OfficeStatusBar } from '../components/OfficeStatus';
import { Mail, Check, Send, CheckCircle2, MessageCircle, ArrowUpRight, Sparkles, Clock, Shield } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const heroTitleRef = useTextReveal({ delay: 0.15, splitWords: true });
  const [selectedServices, setSelectedServices] = useState([
    'Artificial Intelligence',
    'Enterprise ERP / WMS',
  ]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    problem: '',
    timeline: 'Within 2-4 weeks',
  });

  const serviceOptions = [
    'Artificial Intelligence',
    'WhatsApp Bot Suite',
    'Enterprise ERP / WMS',
    'Voice AI Dispatch',
    'High-Throughput SaaS',
    'API & MCP Integration',
    'Workflow Automation',
    'Digital Card Ecosystem',
    'Dedicated Engineering SLA',
  ];

  const teamContacts = [
    {
      name: 'Vatsal Vachhani',
      role: 'Founding Engineer & AI Architect',
      phone: '+91 6354283810',
      whatsappUrl: 'https://wa.me/916354283810?text=Hi%20Vatsal,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
    {
      name: 'Vishwas Chaudhary',
      role: 'Full-Stack & Systems Lead',
      phone: '+91 9081452843',
      whatsappUrl: 'https://wa.me/919081452843?text=Hi%20Vishwas,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
    {
      name: 'Dhruvil Patel',
      role: 'Automation & Product Specialist',
      phone: '+91 7990935258',
      whatsappUrl: 'https://wa.me/917990935258?text=Hi%20Dhruvil,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
  ];

  const faqs = [
    {
      q: 'How fast can a project sprint start?',
      a: 'Following our initial friction audit and architecture blueprint (typically 2-3 business days), production sprints begin within the same week.',
    },
    {
      q: 'Do we own the software and source code?',
      a: 'Yes. You receive 100% full intellectual property ownership, source repositories, documentation, and infrastructure configs upon handoff.',
    },
    {
      q: 'Do you offer ongoing SLA and maintenance?',
      a: 'Yes. We provide dedicated 99.9% uptime SLA monitoring, security audits, and continuous model/engine optimization retainers.',
    },
  ];

  const toggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[var(--parchment)] text-[var(--charcoal)] selection:bg-[var(--gold)] selection:text-white relative transition-colors duration-400">
      <Navbar />

      <main className="site relative z-10">
        {/* Contact Hero Header */}
        <section className="pt-20 pb-16 border-b border-[var(--line)] bg-gradient-to-b from-[var(--parchment)] to-[var(--parchment-subtle)] transition-colors duration-400">
          <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
            <div className="max-w-4xl">
              <div className="eyebrow flex items-center gap-2 mb-4 text-[var(--gold)]">
                <Sparkles className="w-4 h-4 text-[var(--gold)]" />
                <span>START A TECHNICAL CONVERSATION</span>
              </div>
              <h1 ref={heroTitleRef} className="font-heading font-extrabold leading-[0.98] tracking-[-0.055em] text-[var(--charcoal)] mb-6" style={{ fontSize: 'var(--fs-xxl)' }}>
                Tell us what <span className="text-[var(--gold)]">you need.</span>
              </h1>
              <p className="text-[var(--slate)] font-normal leading-relaxed max-w-2xl" style={{ fontSize: 'var(--fs-body)' }}>
                Select your required capabilities below and our team will engineer a tailored architectural blueprint and execution plan.
              </p>
            </div>

            {/* Office Status Bar */}
            <div className="mt-10">
              <OfficeStatusBar />
            </div>
          </div>
        </section>

        {/* Main Interactive Contact Section */}
        <section className="py-20 md:py-28 border-b border-[var(--line)] bg-[var(--parchment)] transition-colors duration-400">
          <div className="w-full max-w-[1720px] px-6 sm:px-10 lg:px-14 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

              {/* Left Column: Form & Blueprint Configurator */}
              <div className="lg:col-span-7">
                <div className="p-8 sm:p-12 rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] shadow-xs relative overflow-hidden">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)] font-bold mb-5">
                    STEP 1: SELECT CAPABILITIES FOR BLUEPRINT ({selectedServices.length} SELECTED)
                  </div>

                  {/* Capability Chips */}
                  <div className="flex flex-wrap gap-2.5 mb-10">
                    {serviceOptions.map((svc) => {
                      const isSelected = selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all duration-200 cursor-pointer select-none ${
                            isSelected
                              ? 'bg-[#111315] dark:bg-white text-[#ffffff] dark:text-[#111315] border border-[#111315] dark:border-white shadow-sm ring-2 ring-[#b88628]/30 scale-[1.02]'
                              : 'bg-[#f6f3ed] dark:bg-white/5 text-[#444648] dark:text-[#a3a099] border border-[#e2ddd5] dark:border-white/10 hover:border-[#b88628]'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] ${
                            isSelected ? 'bg-[#b88628] text-white' : 'bg-white dark:bg-white/10 text-[#8e8a80]'
                          }`}>
                            {isSelected ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '+'}
                          </span>
                          <span>{svc}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8e8a80] dark:text-[#a3a099] font-bold mb-5">
                    STEP 2: PROJECT & OPERATIONAL DETAILS
                  </div>

                  {submitted ? (
                    <div className="py-12 text-center">
                      <div className="w-14 h-14 rounded-full bg-[rgba(184,134,40,0.12)] flex items-center justify-center text-[#b88628] mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[#111315] dark:text-white mb-3">Blueprint Request Received</h3>
                      <p className="text-sm text-[#55575b] dark:text-[#a3a099] max-w-md mx-auto mb-6">
                        Thank you, {formData.name || 'there'}. Our architects will analyze your requirements and reach out within 24 hours. You can also chat directly on WhatsApp.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="button-secondary text-xs"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] dark:text-[#a3a099] mb-1.5 font-bold">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Sarah Jenkins"
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] dark:bg-[#202225] border border-[#d4cec2] dark:border-white/10 text-sm text-[#111315] dark:text-white placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] dark:text-[#a3a099] mb-1.5 font-bold">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="sarah@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] dark:bg-[#202225] border border-[#d4cec2] dark:border-white/10 text-sm text-[#111315] dark:text-white placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] dark:text-[#a3a099] mb-1.5 font-bold">
                            Company Name
                          </label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g. Apex Global Logistics"
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] dark:bg-[#202225] border border-[#d4cec2] dark:border-white/10 text-sm text-[#111315] dark:text-white placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] dark:text-[#a3a099] mb-1.5 font-bold">
                            Desired Launch Window
                          </label>
                          <select
                            value={formData.timeline}
                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] dark:bg-[#202225] border border-[#d4cec2] dark:border-white/10 text-sm text-[#111315] dark:text-white focus:outline-none focus:border-[#b88628]"
                          >
                            <option value="Immediate (1-2 weeks)">Immediate (1-2 weeks)</option>
                            <option value="Within 2-4 weeks">Within 2-4 weeks</option>
                            <option value="Next Quarter (1-3 months)">Next Quarter (1-3 months)</option>
                            <option value="Exploring Feasibility">Exploring Feasibility</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] dark:text-[#a3a099] mb-1.5 font-bold">
                          Describe the Operational Challenge / Scope *
                        </label>
                        <textarea
                          rows="4"
                          required
                          value={formData.problem}
                          onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                          placeholder="What bottlenecks, manual tasks, or technical goals are you aiming to solve?"
                          className="w-full px-4 py-3 rounded-xl bg-[#faf8f5] dark:bg-[#202225] border border-[#d4cec2] dark:border-white/10 text-sm text-[#111315] dark:text-white placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full button-primary py-4 mt-2 shadow-lg hover:shadow-[0_12px_30px_rgba(184,134,40,0.3)] cursor-pointer"
                      >
                        <span>Submit Technical Blueprint Request ({selectedServices.length} Selected)</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: Direct Dispatch WhatsApp & FAQ */}
              <div className="lg:col-span-5 space-y-8">
                {/* Instant WhatsApp Connect */}
                <div className="p-8 rounded-3xl bg-white dark:bg-[#181a1c] border border-[#e2ddd5] dark:border-white/10 shadow-xs">
                  <div className="flex items-center gap-2 mb-2 text-xs font-mono font-bold text-[#b88628] uppercase tracking-wider">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>INSTANT TECHNICAL DISPATCH</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#111315] dark:text-white mb-2">
                    Need an immediate answer?
                  </h3>
                  <p className="text-xs text-[#55575b] dark:text-[#a3a099] leading-relaxed mb-6">
                    Chat directly with our founding architects on WhatsApp for quick scoping and feasibility reviews.
                  </p>

                  <div className="space-y-3">
                    {teamContacts.map((c) => (
                      <a
                        key={c.name}
                        href={c.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-[#faf8f5] dark:bg-[#202225] border border-[#e2ddd5] dark:border-white/10 hover:border-[#b88628] transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <MessageCircle className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#111315] dark:text-white group-hover:text-[#b88628] transition-colors">
                              {c.name}
                            </div>
                            <div className="text-[10px] font-mono text-[#8e8a80]">{c.phone}</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-[#b88628] font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                          Chat <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-[#e2ddd5] dark:border-white/10">
                    <a
                      href="mailto:revflow.co@gmail.com"
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#111315] dark:text-white hover:text-[#b88628] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#b88628]" />
                      <span>revflow.co@gmail.com</span>
                    </a>
                  </div>
                </div>

                {/* FAQ Box */}
                <div className="p-8 rounded-3xl bg-[#ece7de] dark:bg-[#141618] border border-[#e2ddd5] dark:border-white/10">
                  <h4 className="font-heading font-bold text-lg text-[#111315] dark:text-white mb-4">
                    Frequently Asked Questions
                  </h4>
                  <div className="space-y-4">
                    {faqs.map((faq, i) => (
                      <div key={i} className="pb-3 border-b border-[#e2ddd5]/60 dark:border-white/5 last:border-none last:pb-0">
                        <div className="text-xs font-bold text-[#111315] dark:text-white mb-1">{faq.q}</div>
                        <div className="text-xs text-[#55575b] dark:text-[#a3a099] leading-relaxed">{faq.a}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Live Studio Clocks Footer */}
        <Footer />
      </main>
    </div>
  );
}
