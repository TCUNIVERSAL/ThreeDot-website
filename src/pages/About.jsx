import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AnimatedCounter from '../components/AnimatedCounter';
import AboutComponent from '../components/About';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import Locations from '../components/Locations';
import { useTextReveal } from '../components/useTextReveal';
import useSectionReveal from '../components/useSectionReveal';
import { Terminal, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function AboutPage() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const heroTitleRef = useTextReveal({ delay: 0.15, splitWords: true });
  const valuesRef = useSectionReveal({ threshold: 0.1 });
  const teamRef = useSectionReveal({ threshold: 0.1 });

  /* Weichie-style arrow icon */
  const ArrowIcon = () => (
    <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block mr-3 text-[var(--gold)] shrink-0" style={{ marginTop: '0.15em' }}>
      <path d="M-3.90187e-05 15.7711V5.82933e-05H1.49096V14.2801H6.53096C5.87996 13.5451 5.18696 12.4111 4.51496 10.9411H5.71196C7.18196 12.6421 8.73596 13.9231 10.332 14.7211V15.3301C8.73596 16.1281 7.18196 17.3881 5.71196 19.1101H4.51496C5.18696 17.6401 5.87996 16.5061 6.53096 15.7711H-3.90187e-05Z" fill="currentColor" />
    </svg>
  );

  const teamContacts = [
    {
      name: 'Vatsal Vachhani',
      role: 'Founding Engineer & AI Architect',
      phone: '+91 6354283810',
      whatsappUrl: 'https://wa.me/916354283810?text=Hi%20Vatsal,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
      focus: 'Multi-agent LLM systems, RAG topologies, and core algorithmic scaling.',
    },
    {
      name: 'Vishwas Chaudhary',
      role: 'Full-Stack & Systems Lead',
      phone: '+91 9081452843',
      whatsappUrl: 'https://wa.me/919081452843?text=Hi%20Vishwas,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
      focus: 'Distributed backend architecture, high-throughput databases, and cloud edge.',
    },
    {
      name: 'Dhruvil Patel',
      role: 'Automation & Product Specialist',
      phone: '+91 7990935258',
      whatsappUrl: 'https://wa.me/917990935258?text=Hi%20Dhruvil,%20I%20would%20like%20to%20connect%20with%20ThreeDot.',
      focus: 'WhatsApp Cloud API suites, business operations automation, and client integrations.',
    },
  ];

  const values = [
    {
      title: 'Pragmatic Engineering Over Hype',
      desc: 'We do not add technology for its own sake. Every AI model, database index, and automation webhook must have a direct, measurable ROI.',
    },
    {
      title: 'Obsession with Latency & Uptime',
      desc: 'Our architectures are benchmarked for sub-second execution speeds and fault tolerance. Systems run with 99.9% uptime SLA.',
    },
    {
      title: 'Full Source Code Ownership',
      desc: 'You own 100% of your codebase, deployment blueprints, and data schemas. No vendor lock-in, no per-seat hostage pricing.',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--parchment)] text-[var(--charcoal)] selection:bg-[var(--gold)] selection:text-white relative transition-colors duration-400">
      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      <main className="site relative z-10">

        {/* ─── About Hero (Weichie hero-page pattern) ─── */}
        <section className="border-b border-[var(--line)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="max-w-4xl">
              <h1 ref={heroTitleRef} className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)] mb-8" style={{ fontSize: 'var(--fs-xxl)', lineHeight: 1 }}>
                About ThreeDot
              </h1>

              <div className="flex items-start text-[var(--slate)]" style={{ fontSize: 'var(--fs-body)', lineHeight: 1.35 }}>
                <ArrowIcon />
                <span>
                  A pragmatic, result-oriented, and high-velocity digital engineering studio turning complex business bottlenecks into robust, autonomous systems.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── About Statement with Decorative Background ─── */}
        <section className="relative overflow-hidden border-b border-[var(--line)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          {/* Decorative pixel-art SVG watermark (Weichie's simple-text__background-svg pattern) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]" aria-hidden="true">
            <svg width="800" height="700" viewBox="0 0 1217 1108" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[80%] h-auto">
              <path d="M1131.01 132.508V120.374C1131.01 100.472 1114.54 84.2939 1094.18 84.2939H1081.79C1061.48 84.2939 1044.97 68.1613 1044.97 48.2139V36.08C1044.97 16.1785 1028.5 0 1008.14 0H725.199C704.885 0 688.371 16.1326 688.371 36.08V48.2139C688.371 68.1153 671.904 84.2939 651.544 84.2939H565.503C545.189 84.2939 528.676 68.1613 528.676 48.2139V36.08C528.676 16.1785 512.209 0 491.848 0H208.909C188.595 0 172.081 16.1326 172.081 36.08V48.2139C172.081 68.1153 155.614 84.2939 135.253 84.2939H122.868C102.554 84.2939 86.0406 100.426 86.0406 120.374V132.508C86.0406 152.409 69.5737 168.588 49.2129 168.588H36.8276C16.5138 168.588 0 184.72 0 204.668V566.157C0 586.058 16.4669 602.237 36.8276 602.237H49.2129C69.5268 602.237 86.0406 618.37 86.0406 638.317V650.451C86.0406 670.352 102.507 686.531 122.868 686.531H135.253C155.567 686.531 172.081 702.663 172.081 722.611V734.745C172.081 754.646 188.548 770.825 208.909 770.825H221.294C241.608 770.825 258.122 786.957 258.122 806.905V819.039C258.122 838.94 274.589 855.118 294.949 855.118H307.335C327.648 855.118 344.162 871.251 344.162 891.198V903.332C344.162 923.234 360.629 939.412 380.99 939.412H393.375C413.689 939.412 430.203 955.545 430.203 975.492V987.626C430.203 1007.53 446.67 1023.71 467.03 1023.71H479.416C499.73 1023.71 516.243 1039.84 516.243 1059.79V1071.92C516.243 1091.82 532.71 1108 553.071 1108H663.929C684.243 1108 700.757 1091.87 700.757 1071.92V1059.79C700.757 1039.88 717.224 1023.71 737.584 1023.71H749.97C770.283 1023.71 786.797 1007.57 786.797 987.626V975.492C786.797 955.591 803.264 939.412 823.625 939.412H836.01C856.324 939.412 872.838 923.28 872.838 903.332V891.198C872.838 871.297 889.305 855.118 909.665 855.118H922.051C942.364 855.118 958.878 838.986 958.878 819.039V806.905C958.878 787.003 975.345 770.825 995.706 770.825H1008.09C1028.41 770.825 1044.92 754.692 1044.92 734.745V722.611C1044.92 702.709 1061.39 686.531 1081.75 686.531H1094.13C1114.45 686.531 1130.96 670.398 1130.96 650.451V638.317C1130.96 618.415 1147.43 602.237 1167.79 602.237H1180.17C1200.49 602.237 1217 586.104 1217 566.157V204.668C1217 184.766 1200.53 168.588 1180.17 168.588H1167.79C1147.47 168.588 1130.96 152.455 1130.96 132.508H1131.01Z" fill="currentColor" />
            </svg>
          </div>

          <div className="relative z-10 w-full max-w-[var(--container-md)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <p className="font-heading font-semibold text-[var(--charcoal)] leading-[1.2]" style={{ fontSize: 'var(--fs-m)' }}>
              ThreeDot was founded with a singular conviction: that most software doesn't solve real problems. We exist to design and deploy systems that work silently, reliably, and at scale — freeing businesses to focus on what humans do best.
            </p>
            <p className="mt-8 text-[var(--slate)]" style={{ fontSize: 'var(--fs-body)', lineHeight: 1.5 }}>
              From autonomous multi-agent AI architectures to custom ERP systems handling thousands of daily warehouse operations, we engineer software that earns its place in your stack. No bloatware, no consultant theater — just clean, maintainable, production-grade engineering.
            </p>
          </div>
        </section>

        {/* ─── Core Studio Values ─── */}
        <section ref={valuesRef} className="border-b border-[var(--line)] bg-[var(--parchment)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="max-w-3xl mb-14">
              <div className="eyebrow text-[var(--gold)] mb-2">OUR PRINCIPLES</div>
              <h2 className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)]" style={{ fontSize: 'var(--fs-xl)', lineHeight: 1.05 }}>
                How we think and engineer.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {values.map((v, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] shadow-xs card-hover-lift"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[rgba(184,134,40,0.1)] flex items-center justify-center text-[var(--gold)] font-mono font-bold mb-6">
                    0{i + 1}
                  </div>
                  <h3 className="font-heading font-bold text-[var(--charcoal)] mb-3" style={{ fontSize: 'var(--fs-xs)' }}>
                    {v.title}
                  </h3>
                  <p className="text-[14px] text-[var(--slate)] leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Team Section ─── */}
        <section ref={teamRef} className="border-b border-[var(--line)] bg-[var(--parchment-subtle)]" style={{ paddingTop: 'var(--pad)', paddingBottom: 'var(--pad)' }}>
          <div className="w-full max-w-[var(--container-xl)] mx-auto" style={{ paddingInline: 'var(--gutter)' }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
              <div>
                <div className="eyebrow text-[var(--gold)] mb-2">TECHNICAL LEADERSHIP</div>
                <h2 className="font-heading font-extrabold tracking-[-0.03em] text-[var(--charcoal)]" style={{ fontSize: 'var(--fs-xl)', lineHeight: 1.05 }}>
                  Meet the Architects.
                </h2>
              </div>
              <p className="text-[var(--slate)] max-w-md" style={{ fontSize: 'var(--fs-body-sm)', lineHeight: 1.4 }}>
                You work directly with principal engineers who write the code and design your infrastructure. No middle management.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {teamContacts.map((c) => (
                <div
                  key={c.name}
                  className="p-8 rounded-3xl bg-[var(--parchment-card)] border border-[var(--line)] flex flex-col justify-between shadow-xs hover:border-[var(--gold)] transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[rgba(184,134,40,0.1)] flex items-center justify-center font-heading font-extrabold text-lg text-[var(--gold)]">
                        {c.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        AVAILABLE
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-[var(--charcoal)] mb-1 group-hover:text-[var(--gold)] transition-colors" style={{ fontSize: 'var(--fs-xs)' }}>
                      {c.name}
                    </h3>
                    <div className="text-xs font-mono text-[var(--gold)] font-semibold mb-4">
                      {c.role}
                    </div>
                    <p className="text-xs text-[var(--slate)] leading-relaxed mb-6">
                      {c.focus}
                    </p>
                  </div>

                  <a
                    href={c.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-[var(--parchment)] border border-[var(--line)] hover:border-[var(--gold)] text-xs font-mono text-[var(--charcoal)] font-bold transition-all shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>Direct WhatsApp Chat</span>
                    <ArrowUpRight className="w-3 h-3 text-[var(--gold)]" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Multi-Timezone Studio Status */}
        <Locations />

        {/* Final CTA & Footer */}
        <FinalCTA onOpenContact={() => setContactModalOpen(true)} />
        <Footer onOpenContact={() => setContactModalOpen(true)} />
      </main>

      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </div>
  );
}
