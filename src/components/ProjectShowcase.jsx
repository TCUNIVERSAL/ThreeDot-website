import React, { useState } from 'react';
import {
  ArrowRight, TrendingUp, ShieldCheck, Activity, Sparkles, Building2,
  Phone, Mail, Globe, RotateCcw, MessageCircle, Send, Megaphone,
  Mic, Headphones, Package, FileSearch, BrainCircuit, Bot, Users,
  ClipboardCheck, Layers, BarChart3, PieChart, QrCode, Share2
} from 'lucide-react';

/* ─── Project Data ─── */
const projects = [
  {
    id: 'revflow',
    badge: 'FLAGSHIP PRODUCT • BUILT BY THREEDOT',
    label: 'REVFLOW ENGINE',
    title: 'Revenue Intelligence for Modern Hotels.',
    description: 'Revflow uses AI, competitor intelligence and live hotel booking curves to help revenue managers execute optimal dynamic pricing in real time.',
    features: [
      { icon: TrendingUp, name: 'Autonomous Dynamic Pricing', desc: 'Real-time algorithmic rate adjustments based on live occupancy curves.' },
      { icon: Activity, name: 'Competitor Market Radar', desc: 'Sub-minute rate scanning and sentiment analysis across direct competitors.' },
      { icon: ShieldCheck, name: 'PMS & Channel Manager Sync', desc: 'Two-way zero-delay integration with Opera, Cloudbeds, and major OTAs.' },
    ],
    cta: 'Explore Revflow',
  },
  {
    id: 'digitalcard',
    badge: 'SAAS PRODUCT • BUILT BY THREEDOT',
    label: 'DIGITAL CARD PLATFORM',
    title: 'Generate Stunning Digital Business Cards.',
    description: 'Next-generation contactless NFC & QR profile cards with live contact saving, custom branding, analytics dashboards, and instant CRM lead sync for teams and enterprises.',
    features: [
      { icon: QrCode, name: 'NFC & QR Instant Share', desc: 'Tap-to-share cards with dynamic QR codes and NFC chip encoding.' },
      { icon: Share2, name: 'Brand-Custom Profiles', desc: 'Fully branded landing pages with social links, appointment booking & portfolios.' },
      { icon: BarChart3, name: 'Lead Analytics Dashboard', desc: 'Track card views, contact saves, link clicks and conversion funnels in real time.' },
    ],
    cta: 'Explore Digital Cards',
  },
  {
    id: 'whatsapp',
    badge: 'AUTOMATION ENGINE • BUILT BY THREEDOT',
    label: 'WHATSAPP BOT SUITE',
    title: 'WhatsApp Bots for Promotions & Enquiry Handling.',
    description: 'End-to-end WhatsApp automation for broadcast campaigns, multi-segment promotions, 24/7 enquiry qualification, catalog browsing, and instant payment link generation.',
    features: [
      { icon: Megaphone, name: 'Broadcast Campaign Engine', desc: 'Segment-targeted promotional blasts with rich media, CTAs and scheduling.' },
      { icon: Bot, name: 'AI Enquiry Auto-Handling', desc: 'Autonomous chatbot that qualifies leads, answers FAQs and routes to sales.' },
      { icon: Send, name: 'Instant Payment & Catalog', desc: 'Browse product catalogs and generate secure Razorpay/Stripe payment links inline.' },
    ],
    cta: 'Explore WhatsApp Bots',
  },
  {
    id: 'voiceai',
    badge: 'AI INNOVATION • BUILT BY THREEDOT',
    label: 'VOICE AI ASSISTANT',
    title: 'AI Voice Solution for Hotel Staff Management.',
    description: 'A voice-based AI assistant that listens to manager instructions and guest requests, automatically assigns housekeeping and room-service tasks to staff devices, and tracks completion in real time.',
    features: [
      { icon: Mic, name: 'Voice Command Dispatch', desc: 'Speak naturally to assign tasks—AI converts voice to structured work orders instantly.' },
      { icon: Users, name: 'Staff Roster Intelligence', desc: 'AI auto-selects the optimal available team member based on workload & proximity.' },
      { icon: ClipboardCheck, name: 'Real-Time SLA Tracking', desc: 'Live dashboards tracking task completion, escalation triggers and guest satisfaction.' },
    ],
    cta: 'Explore Voice AI',
  },
  {
    id: 'logistics',
    badge: 'ENTERPRISE SYSTEM • BUILT BY THREEDOT',
    label: 'AURA LOGISTICS',
    title: 'Unified Warehouse Execution Platform.',
    description: 'Connected 14 distribution centers into one real-time warehouse management system with automated barcode scanning, IoT telemetry, and zero-error fulfillment pipelines.',
    features: [
      { icon: Package, name: 'Automated Barcode Telemetry', desc: 'IoT-connected scanners with real-time inventory position tracking.' },
      { icon: Layers, name: 'Multi-Hub Orchestration', desc: 'Unified view across 14+ distribution centers with cross-dock optimization.' },
      { icon: BarChart3, name: 'Fulfillment Velocity Analytics', desc: '42% faster fulfillment with predictive reorder and zero misplaced freight.' },
    ],
    cta: 'Explore Aura Platform',
  },
  {
    id: 'finai',
    badge: 'AI SAAS • BUILT BY THREEDOT',
    label: 'APEX FINANCIAL AI',
    title: 'Autonomous Financial Document Intelligence.',
    description: 'RAG vector engine that reads 500+ page quarterly earnings filings, extracts risk factors, and outputs comparative matrices and investment signals in seconds.',
    features: [
      { icon: FileSearch, name: 'RAG Document Synthesis', desc: 'Ingests massive filings and outputs structured risk/opportunity matrices.' },
      { icon: BrainCircuit, name: 'Predictive Signal Detection', desc: 'AI identifies hidden patterns and anomalies across financial time-series.' },
      { icon: PieChart, name: 'Executive Intelligence Briefs', desc: 'Auto-generated one-pagers with charts, comparisons and actionable insights.' },
    ],
    cta: 'Explore Apex AI',
  },
];

/* ─── Right-Side Visual Mockups ─── */

function RevflowMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ffffff] border border-[#e2ddd5] p-5 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 border-b border-[#e2ddd5] mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="h-4 w-[1px] bg-[#e2ddd5] mx-1" />
          <span className="text-[11px] font-mono text-[#111315] font-semibold flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#b88628]" />
            REVFLOW // THE GRAND RESORT • LIVE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-bold">AI OPTIMIZING</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
          <div className="text-[10px] font-mono text-[#5e6064] font-semibold">RevPAR DELTA</div>
          <div className="text-lg font-bold text-[#b88628] mt-1">+28.4%</div>
          <div className="text-[10px] text-emerald-700 font-medium mt-0.5">↑ Above CompSet</div>
        </div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
          <div className="text-[10px] font-mono text-[#5e6064] font-semibold">OCCUPANCY</div>
          <div className="text-lg font-bold text-[#111315] mt-1">94.2%</div>
          <div className="text-[10px] text-[#5e6064] mt-0.5">Optimal Capacity</div>
        </div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
          <div className="text-[10px] font-mono text-[#5e6064] font-semibold">AVG DAILY RATE</div>
          <div className="text-lg font-bold text-[#111315] mt-1">$418</div>
          <div className="text-[10px] text-emerald-700 font-medium mt-0.5">+14% vs Market</div>
        </div>
      </div>
      <div className="p-4 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] mb-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#5e6064] mb-2 font-semibold">
          <span>AI RATE RECOMMENDATION CURVE</span>
          <span className="text-[#b88628]">PREDICTED PEAK: 21:00 UTC</span>
        </div>
        <div className="w-full h-24">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b88628" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#b88628" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path d="M0,80 Q50,40 100,60 T200,20 T300,45 T400,10 L400,100 L0,100 Z" fill="url(#ga)" />
            <path d="M0,80 Q50,40 100,60 T200,20 T300,45 T400,10" fill="none" stroke="#b88628" strokeWidth="2.5" />
            <circle cx="200" cy="20" r="4" fill="#b88628" /><circle cx="400" cy="10" r="4" fill="#b88628" />
          </svg>
        </div>
      </div>
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#ece7de] border border-[#e2ddd5] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#b88628]" />
          <span className="text-[#111315] font-medium">Auto-Adjusted 48 Deluxe Suites rate to $435</span>
        </div>
        <span className="font-mono text-[10px] text-[#5e6064]">2 mins ago</span>
      </div>
    </div>
  );
}

function DigitalCardMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ece7de] p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex flex-col items-center select-none overflow-hidden border border-[#e2ddd5]">
      {/* Ambient background decoration */}
      <div className="text-center mb-6 z-10">
        <div className="text-[11px] font-mono tracking-[0.25em] text-[#b88628] uppercase font-bold mb-1">
          DIGITAL BUSINESS CARD
        </div>
        <div className="text-[13px] text-[#8e8a80] font-medium tracking-wide">
          RevFlow · Vatsal Vachhani
        </div>
      </div>

      {/* Main Digital Card matching screenshot */}
      <div className="relative w-full max-w-[480px] rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fcfbf9] to-[#f6f2ea] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-[#e2ddd5] overflow-hidden">
        {/* Left Gold Accent Stripe */}
        <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-gradient-to-b from-[#c89b3c] via-[#e2b755] to-[#b3832b]" />

        {/* Decorative Concentric Radial Rings on Top-Right */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full border border-[#b88628]/15 pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full border border-[#b88628]/15 pointer-events-none" />
        <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full border border-[#b88628]/15 pointer-events-none" />

        {/* Top Header Row */}
        <div className="flex items-start justify-between mb-8 pl-1">
          {/* Top Left: Dots + THREE DOT COMPANY */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#b88628]/60" />
            </div>
            <div className="font-heading font-extrabold text-[12px] tracking-[0.16em] text-[#111111]">
              THREE DOT
            </div>
            <div className="text-[9px] font-mono tracking-[0.24em] text-[#b88628] uppercase font-bold">
              COMPANY
            </div>
          </div>

          {/* Top Right: REV FLOW Logo */}
          <div className="text-right z-10">
            <div className="font-heading font-extrabold text-[16px] tracking-wide text-[#111111] leading-none">
              REV
            </div>
            <div className="font-heading font-bold text-[13px] tracking-[0.24em] text-[#b88628] leading-none mt-1">
              FLOW
            </div>
          </div>
        </div>

        {/* Name & Title */}
        <div className="mb-5 pl-1">
          <div className="font-heading font-medium text-[26px] sm:text-[30px] text-[#6b6e72] leading-none">
            Vatsal
          </div>
          <div className="font-heading font-black text-[34px] sm:text-[42px] text-[#0d0e0e] tracking-tight leading-[0.95] mt-1">
            VACHHANI
          </div>
          <div className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.22em] text-[#b88628] uppercase mt-3">
            CHIEF EXECUTIVE OFFICER
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full max-w-[320px] h-[1px] bg-[#e4dfd6] mb-5 ml-1" />

        {/* Contact Details */}
        <div className="space-y-2 mb-4 pl-1 text-[12px] sm:text-[13px] text-[#4a4a48] font-medium">
          <div className="flex items-center gap-2.5">
            <Phone className="w-3.5 h-3.5 text-[#b88628] shrink-0" />
            <span>+91 63542 83810</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-3.5 h-3.5 text-[#b88628] shrink-0" />
            <span>revflow.co@gmail.com</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Globe className="w-3.5 h-3.5 text-[#b88628] shrink-0" />
            <span>revflow-ai.vercel.app</span>
          </div>
        </div>

        {/* Bottom Right Interaction Hint */}
        <div className="flex justify-end items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#9d9d98] uppercase">
          <RotateCcw className="w-3 h-3 text-[#b88628]" />
          <span>TAP · SWIPE · SHAKE</span>
        </div>
      </div>
    </div>
  );
}

function WhatsAppMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ffffff] border border-[#e2ddd5] p-5 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 border-b border-[#e2ddd5] mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
          <div className="h-4 w-[1px] bg-[#e2ddd5] mx-1" />
          <span className="text-[11px] font-mono text-[#111315] font-semibold flex items-center gap-1.5"><MessageCircle className="w-3.5 h-3.5 text-emerald-600" />WHATSAPP BOT // DASHBOARD</span>
        </div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /><span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-bold">ACTIVE</span></div>
      </div>
      {/* Chat-like Conversation Preview */}
      <div className="space-y-3 mb-5">
        <div className="flex justify-end"><div className="max-w-[75%] p-3 rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-medium">🎉 <span className="font-bold">PROMO BLAST:</span> Flash Sale — 40% off all Premium Suites this weekend! Book now ↓</div></div>
        <div className="flex justify-start"><div className="max-w-[75%] p-3 rounded-2xl rounded-tl-sm bg-[#f6f3ed] border border-[#e2ddd5] text-xs text-[#111315] font-medium">Hi! I'd like to book a Premium Suite for Saturday. What's the price?</div></div>
        <div className="flex justify-end"><div className="max-w-[75%] p-3 rounded-2xl rounded-tr-sm bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-medium">🤖 Great choice! Premium Suite — <span className="text-[#b88628] font-bold">₹8,400/night</span> (40% off). Tap below to book instantly ↓</div></div>
        <div className="flex justify-end"><div className="px-4 py-2 rounded-full bg-[#111315] text-emerald-400 text-xs font-mono font-bold shadow-sm">💳 PAY ₹8,400 • SECURE CHECKOUT →</div></div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">MESSAGES</div><div className="text-lg font-bold text-[#b88628] mt-1">48.2K</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">OPEN RATE</div><div className="text-lg font-bold text-emerald-700 mt-1">98%</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">CONVERSIONS</div><div className="text-lg font-bold text-[#111315] mt-1">4.2x</div></div>
      </div>
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#ece7de] border border-[#e2ddd5] text-xs">
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-600" /><span className="text-[#111315] font-medium">Broadcast #47 delivered to 3,200 contacts</span></div>
        <span className="font-mono text-[10px] text-[#5e6064]">4 mins ago</span>
      </div>
    </div>
  );
}

function VoiceAIMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ffffff] border border-[#e2ddd5] p-5 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 border-b border-[#e2ddd5] mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
          <div className="h-4 w-[1px] bg-[#e2ddd5] mx-1" />
          <span className="text-[11px] font-mono text-[#111315] font-semibold flex items-center gap-1.5"><Headphones className="w-3.5 h-3.5 text-[#b88628]" />VOICE AI // STAFF DISPATCH</span>
        </div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#b88628] animate-pulse" /><span className="text-[10px] font-mono uppercase tracking-wider text-[#b88628] font-bold">LISTENING</span></div>
      </div>
      {/* Voice Waveform Animation */}
      <div className="p-5 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] mb-5 text-center">
        <div className="flex items-center justify-center gap-1 mb-4 h-14">
          {[28, 52, 36, 68, 44, 72, 38, 56, 30, 62, 48, 70, 34, 58, 42].map((h, i) => (
            <div key={i} className="w-1.5 rounded-full bg-gradient-to-t from-[#8c6218] to-[#b88628]" style={{ height: `${h}%`, animation: `pulse ${0.6 + i * 0.08}s ease-in-out infinite alternate` }} />
          ))}
        </div>
        <div className="text-xs font-mono text-[#b88628] font-bold mb-1">"Send housekeeping to Room 412 — extra towels and minibar restock"</div>
        <div className="text-[10px] text-[#5e6064]">Voice command recognized • Processing dispatch...</div>
      </div>
      {/* Task Assignment Feed */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
          <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center text-[10px] font-bold">RK</span><div><div className="text-xs font-semibold text-[#111315]">Raj Kumar — Housekeeping</div><div className="text-[10px] text-[#5e6064]">Assigned: Room 412 — Towels + Minibar</div></div></div>
          <span className="text-[10px] font-mono text-emerald-700 font-bold">DISPATCHED</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5]">
          <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-full bg-[rgba(184,134,40,0.15)] border border-[#b88628]/30 text-[#b88628] flex items-center justify-center text-[10px] font-bold">SP</span><div><div className="text-xs font-semibold text-[#111315]">Sita Patel — Room Service</div><div className="text-[10px] text-[#5e6064]">Completed: Room 308 — Dinner Tray</div></div></div>
          <span className="text-[10px] font-mono text-[#b88628] font-bold">DONE ✓</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">TASKS TODAY</div><div className="text-lg font-bold text-[#b88628] mt-1">127</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">AVG RESPONSE</div><div className="text-lg font-bold text-[#111315] mt-1">2.4m</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">SLA MET</div><div className="text-lg font-bold text-emerald-700 mt-1">100%</div></div>
      </div>
    </div>
  );
}

function LogisticsMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ffffff] border border-[#e2ddd5] p-5 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 border-b border-[#e2ddd5] mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
          <div className="h-4 w-[1px] bg-[#e2ddd5] mx-1" />
          <span className="text-[11px] font-mono text-[#111315] font-semibold flex items-center gap-1.5"><Package className="w-3.5 h-3.5 text-[#b88628]" />AURA WMS // CENTRAL HUB</span>
        </div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /><span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-bold">14 HUBS LIVE</span></div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">THROUGHPUT</div><div className="text-lg font-bold text-[#b88628] mt-1">+42%</div><div className="text-[10px] text-emerald-700 font-medium">Faster</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">MISPLACED</div><div className="text-lg font-bold text-emerald-700 mt-1">0</div><div className="text-[10px] text-[#5e6064]">12 Months</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">ACTIVE HUBS</div><div className="text-lg font-bold text-[#111315] mt-1">14</div><div className="text-[10px] text-[#5e6064]">Connected</div></div>
      </div>
      {/* Warehouse Flow Visualization */}
      <div className="p-4 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] mb-4">
        <div className="text-[11px] font-mono text-[#5e6064] mb-3 font-semibold">REAL-TIME FULFILLMENT PIPELINE</div>
        <div className="flex items-center justify-between gap-2">
          {['INBOUND', 'SCAN', 'SORT', 'PICK', 'PACK', 'SHIP'].map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${i < 4 ? 'bg-emerald-100 border border-emerald-300 text-emerald-800' : 'bg-[#ece7de] border border-[#e2ddd5] text-[#5e6064]'}`}>{i + 1}</div>
                <span className="text-[9px] font-mono text-[#5e6064] font-semibold">{step}</span>
              </div>
              {i < 5 && <div className={`flex-1 h-[2px] ${i < 3 ? 'bg-emerald-500/50' : 'bg-[#e2ddd5]'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#ece7de] border border-[#e2ddd5] text-xs">
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-600" /><span className="text-[#111315] font-medium">Order #AUR-48291 shipped from Hub-07 Mumbai</span></div>
        <span className="font-mono text-[10px] text-[#5e6064]">1 min ago</span>
      </div>
    </div>
  );
}

function FinAIMockup() {
  return (
    <div className="relative rounded-3xl bg-[#ffffff] border border-[#e2ddd5] p-5 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 border-b border-[#e2ddd5] mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>
          <div className="h-4 w-[1px] bg-[#e2ddd5] mx-1" />
          <span className="text-[11px] font-mono text-[#111315] font-semibold flex items-center gap-1.5"><BrainCircuit className="w-3.5 h-3.5 text-[#b88628]" />APEX AI // DOCUMENT ENGINE</span>
        </div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#b88628] animate-pulse" /><span className="text-[10px] font-mono uppercase tracking-wider text-[#b88628] font-bold">ANALYZING</span></div>
      </div>
      <div className="p-4 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] mb-5">
        <div className="text-[11px] font-mono text-[#5e6064] mb-3 font-semibold">DOCUMENT INGESTION PIPELINE</div>
        <div className="space-y-2">
          {[
            { name: 'Q3_Earnings_AAPL.pdf', pages: '247 pages', status: 'INDEXED', color: 'emerald' },
            { name: 'Q3_Earnings_MSFT.pdf', pages: '312 pages', status: 'INDEXED', color: 'emerald' },
            { name: 'Q3_Earnings_GOOGL.pdf', pages: '198 pages', status: 'PROCESSING', color: 'gold' },
          ].map((doc) => (
            <div key={doc.name} className="flex items-center justify-between p-2.5 rounded-xl bg-[#ffffff] border border-[#e2ddd5]">
              <div className="flex items-center gap-2"><FileSearch className="w-3.5 h-3.5 text-[#b88628]" /><div><div className="text-[11px] text-[#111315] font-semibold">{doc.name}</div><div className="text-[10px] text-[#5e6064]">{doc.pages}</div></div></div>
              <span className={`text-[10px] font-mono font-bold ${doc.color === 'emerald' ? 'text-emerald-700' : 'text-[#b88628]'}`}>{doc.status}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">TIME SAVED</div><div className="text-lg font-bold text-[#b88628] mt-1">99.7%</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">PAGES READ</div><div className="text-lg font-bold text-[#111315] mt-1">757</div></div>
        <div className="p-3 rounded-2xl bg-[#f6f3ed] border border-[#e2ddd5] text-center"><div className="text-[10px] font-mono text-[#5e6064] font-semibold">SIGNALS</div><div className="text-lg font-bold text-emerald-700 mt-1">24</div></div>
      </div>
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#ece7de] border border-[#e2ddd5] text-xs">
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#b88628]" /><span className="text-[#111315] font-medium">Risk matrix generated — 3 anomalies flagged</span></div>
        <span className="font-mono text-[10px] text-[#5e6064]">6 sec ago</span>
      </div>
    </div>
  );
}

const mockupComponents = {
  revflow: RevflowMockup,
  digitalcard: DigitalCardMockup,
  whatsapp: WhatsAppMockup,
  voiceai: VoiceAIMockup,
  logistics: LogisticsMockup,
  finai: FinAIMockup,
};

/* ─── Main Showcase Component ─── */
export default function ProjectShowcase({ onOpenContact }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = projects[activeIdx];
  const MockupComponent = mockupComponents[active.id];

  return (
    <section id="work" className="py-28 md:py-36 border-b border-[#e2ddd5] bg-[#ece7de] relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[rgba(184,134,40,0.08)] rounded-full blur-3xl pointer-events-none" />

      <div className="w-[min(var(--max),calc(100%-10vw))] mx-auto relative z-10">

        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <div className="max-w-[720px]">
            <div className="eyebrow flex items-center gap-2 text-[#b88628]">
              <Sparkles className="w-3.5 h-3.5 text-[#b88628]" />
              <span>Our products & solutions</span>
            </div>
            <h2 className="font-heading font-extrabold text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.055em] text-[#111315]">
              Built for the real world.
            </h2>
          </div>
          <p className="text-[#55575b] text-[15px] leading-[1.7] max-w-[360px]">
            Every system is measured by operational velocity, revenue impact, and architectural durability.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 overflow-x-auto pb-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveIdx(i)}
              className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${activeIdx === i
                ? 'bg-[#111315] text-[#ffffff] font-bold shadow-sm'
                : 'bg-[#ffffff] text-[#5e6064] border border-[#e2ddd5] hover:border-[#b88628] hover:text-[#b88628]'
                }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Active Project: Left Details + Right Animated Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Product Details */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(184,134,40,0.1)] border border-[rgba(184,134,40,0.3)] text-[#b88628] text-[11px] font-mono tracking-widest uppercase mb-6 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{active.badge}</span>
            </div>

            <div className="font-mono text-xs uppercase tracking-widest text-[#8e8a80] mb-2 font-semibold">{active.label}</div>
            <h2 className="font-heading font-extrabold text-[clamp(28px,3.5vw,48px)] text-[#111315] leading-tight mb-6">
              {active.title}
            </h2>

            <p className="text-[15px] text-[#55575b] leading-relaxed mb-8">
              {active.description}
            </p>

            {/* Feature Highlights */}
            <div className="space-y-4 mb-8">
              {active.features.map((feat, i) => {
                const FeatIcon = feat.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[rgba(184,134,40,0.12)] flex items-center justify-center text-[#b88628] mt-0.5 shrink-0">
                      <FeatIcon className="w-3 h-3" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#111315]">{feat.name}</div>
                      <div className="text-xs text-[#55575b]">{feat.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={onOpenContact} className="button-primary cursor-pointer">
              <span>{active.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column: Animated Visual Mockup */}
          <div className="lg:col-span-7">
            <MockupComponent />
          </div>
        </div>
      </div>
    </section>
  );
}
