import React, { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import gsap from 'gsap';

const SERVICE_OPTIONS = [
  { label: 'AI Systems', value: 'AI Systems & Custom Software' },
  { label: 'WhatsApp Automation', value: 'WhatsApp Bots & Automation' },
  { label: 'Enterprise ERP', value: 'Enterprise ERP & WMS' },
  { label: 'Voice AI', value: 'Voice AI Hotel Assistant' },
  { label: 'Revflow Engine', value: 'Revflow Hotel Intelligence' },
  { label: 'Digital Cards', value: 'Digital Business Cards' },
];

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    problem: '',
    serviceInterest: 'AI Systems & Custom Software',
  });

  const overlayRef = useRef(null);
  const cardRef = useRef(null);

  const teamContacts = [
    {
      name: 'Vatsal Vachhani',
      phone: '+91 6354283810',
      whatsappUrl:
        'https://wa.me/916354283810?text=Hi%20Vatsal,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
    {
      name: 'Vishwas Chaudhary',
      phone: '+91 9081452843',
      whatsappUrl:
        'https://wa.me/919081452843?text=Hi%20Vishwas,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
    {
      name: 'Dhruvil Patel',
      phone: '+91 7990935258',
      whatsappUrl:
        'https://wa.me/917990935258?text=Hi%20Dhruvil,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
    },
  ];

  /* ─── GSAP entrance / exit ─── */
  useEffect(() => {
    if (!overlayRef.current || !cardRef.current) return;

    if (isOpen) {
      gsap.set(overlayRef.current, { opacity: 0, pointerEvents: 'auto' });
      gsap.set(cardRef.current, { y: 40, scale: 0.96, opacity: 0 });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' })
        .to(cardRef.current, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' }, '-=0.15');
    }
  }, [isOpen]);

  const handleClose = () => {
    if (!overlayRef.current || !cardRef.current) { onClose(); return; }
    const tl = gsap.timeline({
      onComplete: () => {
        setSubmitted(false);
        onClose();
      },
    });
    tl.to(cardRef.current, { y: 30, scale: 0.96, opacity: 0, duration: 0.25, ease: 'power2.in' })
      .to(overlayRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '-=0.1');
  };

  /* ─── Inline validation ─── */
  const validate = (data) => {
    const errs = {};
    if (!data.name.trim()) errs.name = 'Name is required';
    if (!data.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email';
    if (!data.problem.trim()) errs.problem = 'Please describe your challenge';
    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(formData));
  };

  const handleChange = (field, value) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field]) setErrors(validate(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(formData);
    setErrors(errs);
    setTouched({ name: true, email: true, problem: true });
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  if (!isOpen) return null;

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl bg-[var(--parchment-card)] border text-sm text-[var(--charcoal)] placeholder-[var(--muted)] focus:outline-none transition-colors duration-200 ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-[var(--line)] focus:border-[var(--gold)]'
    }`;

  return (
    <div
      ref={overlayRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
      onClick={(e) => { if (e.target === overlayRef.current) handleClose(); }}
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-xl my-8 bg-[var(--parchment-card)] border border-[var(--line)] rounded-3xl p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.18)] overflow-hidden"
      >
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-60 h-60 bg-[rgba(184,134,40,0.08)] rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 p-2 rounded-full text-[var(--slate)] hover:text-[var(--charcoal)] hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="w-14 h-14 rounded-full bg-[rgba(184,134,40,0.12)] flex items-center justify-center text-[var(--gold)] mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-[var(--charcoal)] mb-3">
              Conversation Initiated
            </h3>
            <p className="text-sm text-[var(--slate)] max-w-sm mx-auto mb-6">
              Thank you, {formData.name || 'there'}. We have received your inquiry. You can also reach
              our team immediately on WhatsApp or at{' '}
              <span className="text-[var(--gold)] font-semibold">revflow.co@gmail.com</span>.
            </p>
            <button
              onClick={handleClose}
              className="button-secondary text-xs cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="eyebrow mb-2 text-[var(--gold)]">Direct engagement</div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[var(--charcoal)] mb-2">
              Start a Conversation
            </h3>
            <p className="text-xs sm:text-sm text-[var(--slate)] mb-6 font-normal">
              Tell us about the business problem you need solved, or reach out to our architects
              directly.
            </p>

            {/* WhatsApp Quick Direct Links */}
            <div className="mb-6 p-3.5 rounded-2xl bg-[var(--parchment)] border border-[var(--line)]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--gold)] mb-2.5 flex items-center gap-1.5 font-bold">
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
                    className="p-2.5 rounded-xl bg-[var(--parchment-card)] border border-[var(--line)] hover:border-[var(--gold)] transition-colors block text-left shadow-sm"
                  >
                    <div className="text-[11px] font-bold text-[var(--charcoal)] truncate">
                      {c.name}
                    </div>
                    <div className="text-[10px] font-mono text-[var(--muted)]">{c.phone}</div>
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--slate)] mb-1.5 font-bold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    placeholder="e.g. Alex Morgan"
                    className={inputClass('name')}
                  />
                  {touched.name && errors.name && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--slate)] mb-1.5 font-bold">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="alex@company.com"
                    className={inputClass('email')}
                  />
                  {touched.email && errors.email && (
                    <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* ─── Pill-based Service Selector (Weichie spring-physics toggle) ─── */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--slate)] mb-2 font-bold">
                  Core Discipline Focus
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((opt) => {
                    const isSelected = formData.serviceInterest === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleChange('serviceInterest', opt.value)}
                        className={`tag-pill px-3 py-1.5 text-[12px] font-semibold border rounded-full cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'bg-[var(--charcoal)] text-white border-[var(--charcoal)] shadow-sm'
                            : 'bg-[var(--parchment)] text-[var(--slate)] border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--slate)] mb-1.5 font-bold">
                  Describe The Operational Challenge *
                </label>
                <textarea
                  rows="3"
                  value={formData.problem}
                  onChange={(e) => handleChange('problem', e.target.value)}
                  onBlur={() => handleBlur('problem')}
                  placeholder="What bottlenecks, manual tasks, or technical goals are you aiming to solve?"
                  className={`${inputClass('problem')} resize-none`}
                />
                {touched.problem && errors.problem && (
                  <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.problem}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full button-primary py-3.5 mt-2 shadow-md hover:shadow-[0_10px_25px_rgba(184,134,40,0.3)] cursor-pointer"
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
