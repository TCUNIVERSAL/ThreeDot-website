import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    problem: '',
    serviceInterest: 'AI Systems & Custom Software'
  });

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

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
    >
      <div className="relative w-full max-w-xl my-8 bg-[#ffffff] border border-[#e2ddd5] rounded-3xl p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.18)] overflow-hidden">

        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-60 h-60 bg-[rgba(184,134,40,0.08)] rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-[#55575b] hover:text-[#111315] hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="w-14 h-14 rounded-full bg-[rgba(184,134,40,0.12)] flex items-center justify-center text-[#b88628] mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#111315] mb-3">Conversation Initiated</h3>
            <p className="text-sm text-[#55575b] max-w-sm mx-auto mb-6">
              Thank you, {formData.name || 'there'}. We have received your inquiry. You can also reach our team immediately on WhatsApp or at <span className="text-[#b88628] font-semibold">revflow.co@gmail.com</span>.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="button-secondary text-xs"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="eyebrow mb-2 text-[#b88628]">Direct engagement</div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#111315] mb-2">
              Start a Conversation
            </h3>
            <p className="text-xs sm:text-sm text-[#55575b] mb-6 font-normal">
              Tell us about the business problem you need solved, or reach out to our architects directly.
            </p>

            {/* WhatsApp Quick Direct Links */}
            <div className="mb-6 p-3.5 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#b88628] mb-2.5 flex items-center gap-1.5 font-bold">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Instant WhatsApp Direct Connect</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {teamContacts.map((c) => (
                  <a
                    key={c.name}
                    href={c.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#ffffff] border border-[#e2ddd5] hover:border-[#b88628] transition-colors block text-left shadow-sm"
                  >
                    <div className="text-[11px] font-bold text-[#111315] truncate">{c.name}</div>
                    <div className="text-[10px] font-mono text-[#8e8a80]">{c.phone}</div>
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] mb-1.5 font-bold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-[#d4cec2] text-sm text-[#111315] placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] mb-1.5 font-bold">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-[#d4cec2] text-sm text-[#111315] placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] mb-1.5 font-bold">
                  Core Discipline Focus
                </label>
                <select
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-[#d4cec2] text-sm text-[#111315] focus:outline-none focus:border-[#b88628]"
                >
                  <option value="Revflow Hotel Intelligence">Revflow Hotel Revenue Engine</option>
                  <option value="Digital Business Cards">Digital Card Service Platform</option>
                  <option value="WhatsApp Bots & Automation">WhatsApp Automation & Growth Bots</option>
                  <option value="Voice AI Hotel Assistant">Voice AI Hotel Staff Assistant</option>
                  <option value="AI Systems & Custom Software">AI Systems & Custom Software</option>
                  <option value="Enterprise ERP & WMS">Enterprise ERP, WMS & Business Systems</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#55575b] mb-1.5 font-bold">
                  Describe The Operational Challenge *
                </label>
                <textarea
                  rows="3"
                  required
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  placeholder="What bottlenecks, manual tasks, or technical goals are you aiming to solve?"
                  className="w-full px-4 py-3 rounded-xl bg-[#ffffff] border border-[#d4cec2] text-sm text-[#111315] placeholder-[#8e8a80] focus:outline-none focus:border-[#b88628] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full button-primary py-3.5 mt-2 shadow-md hover:shadow-[0_10px_25px_rgba(184,134,40,0.3)]"
              >
                <span>Submit Technical Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
