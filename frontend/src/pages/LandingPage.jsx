import React, { useEffect, useRef, useState } from 'react';

const WASTE_SCROLL_STAGES = [
  {
    step: '01',
    tag: 'TWICE-A-WEEK SCHEDULE',
    title: 'Fixed office pickups with zero follow-ups.',
    desc: 'We visit IT and corporate offices on two fixed days every week to collect A4 papers, cartons, e-waste, and general scrap.',
    metricLabel: 'SCHEDULE CADENCE',
    metricValue: '2× / Week • Fixed Days',
  },
  {
    step: '02',
    tag: 'EXACT WEIGHT & OTP',
    title: 'Verified weighing and OTP handoff confirmation.',
    desc: 'Materials are weighed in front of your facilities team with transparent rates and one-time password (OTP) verification.',
    metricLabel: 'VERIFICATION',
    metricValue: 'Digital Scale + OTP Log',
  },
  {
    step: '03',
    tag: 'SCRAPFLOW HUB SORTING',
    title: 'Sorted cleanly by material stream.',
    desc: 'Collected office waste moves to our hub where paper, packaging cartons, metals, and IT peripherals are separated.',
    metricLabel: 'STREAMS',
    metricValue: 'Paper • Cartons • E-Waste • Scrap',
  },
  {
    step: '04',
    tag: 'RECYCLE & SETTLEMENT',
    title: 'Routed to recycling with clear settlement.',
    desc: 'Recyclable materials go to responsible recycling partners under Sunbrook Private Limited with clear billing and payout.',
    metricLabel: 'OUTCOME',
    metricValue: 'Max Recycling • Clear Bill',
  },
];

function WasteInteractiveVisual({ activeIndex, progress }) {
  const vanShift = activeIndex === 0 ? 0 : activeIndex === 1 ? 18 : activeIndex === 2 ? 32 : 44;
  const ringDashOffset = 226 - progress * 226;

  return (
    <div className="relative w-full rounded-3xl bg-[#0B1220] border border-amber-400/30 p-6 sm:p-8 text-white shadow-2xl overflow-hidden">
      {/* Subtle grid background similar to technical/3D scroll stages */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,202,32,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,202,32,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-amber-300 mb-4">
        <span>SCRAPFLOW // LIVE SCROLL STAGE</span>
        <span>0{activeIndex + 1} / 04</span>
      </div>

      <svg
        viewBox="0 0 440 250"
        className="relative z-10 w-full h-56 sm:h-64 block"
        aria-label="Scrapflow waste management scroll animation"
      >
        {/* Floor / Track Line */}
        <line x1="24" y1="205" x2="416" y2="205" stroke="#334155" strokeWidth="3" />
        <line
          x1="24"
          y1="205"
          x2={24 + progress * 392}
          y2="205"
          stroke="#FFCA20"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Office Building on Left */}
        <g opacity={activeIndex === 0 ? 1 : 0.65}>
          <rect x="28" y="65" width="76" height="140" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <rect x="40" y="82" width="18" height="18" rx="2" fill="#FFCA20" opacity="0.85" />
          <rect x="68" y="82" width="18" height="18" rx="2" fill="#94A3B8" opacity="0.5" />
          <rect x="40" y="112" width="18" height="18" rx="2" fill="#94A3B8" opacity="0.5" />
          <rect x="68" y="112" width="18" height="18" rx="2" fill="#FFCA20" opacity="0.85" />
          <rect x="40" y="142" width="18" height="18" rx="2" fill="#94A3B8" opacity="0.5" />
          <rect x="68" y="142" width="18" height="18" rx="2" fill="#94A3B8" opacity="0.5" />
          <text x="66" y="54" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="700">
            OFFICE
          </text>
        </g>

        {/* Moving Scrapflow Pickup Truck (shifts horizontally with scroll) */}
        <g
          style={{
            transform: `translate(${125 + vanShift * 1.4}px, 145px)`,
            transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect x="0" y="0" width="76" height="44" rx="6" fill="#FFCA20" />
          <path d="M76 12 H100 L114 28 V44 H76 Z" fill="#FACC15" />
          <polygon points="82,17 98,17 107,28 82,28" fill="#0F172A" />
          <text x="38" y="26" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">
            ♻ FLOW
          </text>
          <circle cx="22" cy="48" r="10" fill="#0F172A" stroke="#FFCA20" strokeWidth="2.5" />
          <circle cx="92" cy="48" r="10" fill="#0F172A" stroke="#FFCA20" strokeWidth="2.5" />
        </g>

        {/* Right Side Stage Indicator: OTP / Sorting / Recycling */}
        <g transform="translate(325, 42)">
          <circle cx="52" cy="52" r="36" fill="none" stroke="#1E293B" strokeWidth="7" />
          <circle
            cx="52"
            cy="52"
            r="36"
            fill="none"
            stroke="#22C55E"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="226"
            strokeDashoffset={ringDashOffset}
            transform="rotate(-90 52 52)"
          />
          <text x="52" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
            {activeIndex === 0 && '2×/WK'}
            {activeIndex === 1 && 'OTP ✓'}
            {activeIndex === 2 && 'SORT'}
            {activeIndex === 3 && '100%'}
          </text>
          <text x="52" y="64" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontWeight="700">
            {activeIndex === 0 && 'PICKUP'}
            {activeIndex === 1 && 'VERIFIED'}
            {activeIndex === 2 && 'HUB'}
            {activeIndex === 3 && 'RECYCLE'}
          </text>
        </g>

        {/* Bottom Status Pill inside SVG */}
        <rect x="245" y="132" width="165" height="54" rx="10" fill="#111C33" stroke="#FFCA20" strokeWidth="1.5" />
        <text x="258" y="152" fill="#FFCA20" fontSize="10" fontWeight="800">
          {WASTE_SCROLL_STAGES[activeIndex].metricLabel}
        </text>
        <text x="258" y="171" fill="#F8FAFC" fontSize="11" fontWeight="700">
          {WASTE_SCROLL_STAGES[activeIndex].metricValue}
        </text>
      </svg>

      {/* Progress Bar */}
      <div className="relative z-10 mt-4">
        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-[#FFCA20] transition-all duration-150"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function WasteScrollShowcase() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const scrollableDistance = Math.max(1, el.offsetHeight - viewportHeight * 0.7);
      const rawProgress = (-rect.top + viewportHeight * 0.25) / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      setProgress(clamped);
      const nextIdx = Math.min(
        WASTE_SCROLL_STAGES.length - 1,
        Math.floor(clamped * WASTE_SCROLL_STAGES.length)
      );
      setActiveIndex(nextIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const currentStage = WASTE_SCROLL_STAGES[activeIndex];

  return (
    <section
      ref={containerRef}
      id="waste-flow-scroll"
      className="max-w-7xl mx-auto px-6 py-20 border-t border-amber-200/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Step Index + Active Waste Management Details */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-xs font-black uppercase tracking-wider mb-3">
              Scroll-Synced Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">
              How Office Waste Flows
            </h2>
          </div>

          {/* Clickable / Scroll-synced Step Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
            {WASTE_SCROLL_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-[#FFCA20] border-neutral-900 text-neutral-950 shadow-xs'
                      : 'bg-[#FFFDF5] border-amber-200 text-neutral-700 hover:border-amber-400'
                  }`}
                >
                  <div className="text-[11px] font-black opacity-75">STEP {stage.step}</div>
                  <div className="text-xs font-extrabold truncate">{stage.tag}</div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Card */}
          <div className="rounded-3xl bg-[#FFFDF5] border border-amber-200 p-6 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-black text-[#D97706]">
              <span>{currentStage.tag}</span>
              <span>{currentStage.step} / 04</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-neutral-900 leading-snug">
              {currentStage.title}
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {currentStage.desc}
            </p>
          </div>
        </div>

        {/* Right Column: Sticky Animated Visual Stage */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <WasteInteractiveVisual activeIndex={activeIndex} progress={progress} />
        </div>
      </div>
    </section>
  );
}