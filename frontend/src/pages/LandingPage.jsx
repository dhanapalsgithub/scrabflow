import React, { useState } from 'react';

const LINEAR_STREAM_ITEMS = [
  'Pickup Scheduled',
  'LiveSync Active',
  'Weight Verified',
  'Hub Dispatched',
  'Audit Trail Logged',
  'Web & Android Sync',
];

const WASTE_CATALOG = [
  { id: 'paper-cardboard', name: 'Paper & Cardboard', unit: 'kg', defaultRate: 14 },
  { id: 'plastic-pet', name: 'Plastic & PET Bottles', unit: 'kg', defaultRate: 12 },
  { id: 'iron-steel', name: 'Iron & Steel Scrap', unit: 'kg', defaultRate: 28 },
  { id: 'copper-brass', name: 'Copper & Brass', unit: 'kg', defaultRate: 420 },
  { id: 'aluminum', name: 'Aluminum & Cans', unit: 'kg', defaultRate: 115 },
  { id: 'e-waste', name: 'E-Waste / Appliances', unit: 'unit', defaultRate: 85 },
  { id: 'custom', name: 'Custom Waste Type', unit: 'kg', defaultRate: 20 },
];

function MascotBookingCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Public user booking scrap cartoon">
      <circle cx="60" cy="48" r="40" fill="#FFF9E6" stroke="#FFCA20" strokeWidth="2.5" />
      <circle cx="48" cy="44" r="13" fill="#FDE68A" stroke="#183B6B" strokeWidth="2" />
      <path d="M35 41 C36 28, 60 28, 61 41 Z" fill="#183B6B" />
      <circle cx="44" cy="44" r="1.7" fill="#183B6B" />
      <circle cx="52" cy="44" r="1.7" fill="#183B6B" />
      <path d="M45 49 Q48 53 51 49" fill="none" stroke="#183B6B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 69 C36 58, 60 58, 60 69 Z" fill="#183B6B" />
      <rect x="65" y="34" width="24" height="34" rx="4" fill="#183B6B" stroke="#FFCA20" strokeWidth="2" />
      <rect x="69" y="39" width="16" height="8" rx="1.5" fill="#FFCA20" />
      <line x1="69" y1="52" x2="82" y2="52" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <line x1="69" y1="57" x2="79" y2="57" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MascotPickupCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Delivery partner picking up waste cartoon">
      <circle cx="60" cy="48" r="40" fill="#EFF6FF" stroke="#183B6B" strokeWidth="2.5" />
      <circle cx="38" cy="41" r="11" fill="#FDE68A" stroke="#183B6B" strokeWidth="2" />
      <path d="M27 38 C28 27, 48 27, 49 38 Z" fill="#FFCA20" stroke="#183B6B" strokeWidth="1.5" />
      <circle cx="35" cy="41" r="1.5" fill="#183B6B" />
      <circle cx="41" cy="41" r="1.5" fill="#183B6B" />
      <path d="M35 45 Q38 48 41 45" fill="none" stroke="#183B6B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M27 66 C27 55, 49 55, 49 66 Z" fill="#183B6B" />
      <rect x="54" y="45" width="36" height="18" rx="4" fill="#FFCA20" stroke="#183B6B" strokeWidth="2" />
      <path d="M90 50 H99 L103 56 V63 H90 Z" fill="#FDE047" stroke="#183B6B" strokeWidth="2" />
      <circle cx="63" cy="65" r="5" fill="#183B6B" />
      <circle cx="94" cy="65" r="5" fill="#183B6B" />
    </svg>
  );
}

function MascotHubCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Scrapflow Hub receiving and processing waste cartoon">
      <circle cx="60" cy="48" r="40" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
      <rect x="28" y="38" width="52" height="32" rx="4" fill="#183B6B" />
      <path d="M25 38 L54 23 L83 38 Z" fill="#FFCA20" />
      <rect x="35" y="45" width="12" height="10" rx="1.5" fill="#FFCA20" />
      <rect x="53" y="45" width="18" height="18" rx="2" fill="#0F2747" />
      <circle cx="84" cy="64" r="14" fill="#FFCA20" stroke="#183B6B" strokeWidth="2" />
      <path
        d="M78 63 A6 6 0 0 1 89 61 M90 65 A6 6 0 0 1 79 67"
        fill="none"
        stroke="#183B6B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MascotOtpCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="OTP confirmation mascot cartoon">
      <circle cx="60" cy="48" r="40" fill="#FFF9E6" stroke="#FFCA20" strokeWidth="2.5" />
      <rect x="34" y="24" width="52" height="48" rx="8" fill="#183B6B" stroke="#FFCA20" strokeWidth="2" />
      <rect x="41" y="36" width="8" height="10" rx="2" fill="#FFCA20" />
      <rect x="51" y="36" width="8" height="10" rx="2" fill="#FFCA20" />
      <rect x="61" y="36" width="8" height="10" rx="2" fill="#FFCA20" />
      <rect x="71" y="36" width="8" height="10" rx="2" fill="#FFCA20" />
      <text x="45" y="44" textAnchor="middle" fill="#183B6B" fontSize="7" fontWeight="900">4</text>
      <text x="55" y="44" textAnchor="middle" fill="#183B6B" fontSize="7" fontWeight="900">8</text>
      <text x="65" y="44" textAnchor="middle" fill="#183B6B" fontSize="7" fontWeight="900">2</text>
      <text x="75" y="44" textAnchor="middle" fill="#183B6B" fontSize="7" fontWeight="900">9</text>
      <circle cx="60" cy="59" r="7" fill="#10B981" />
      <path d="M56.5 59 L59 61.5 L64 56.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MascotCashCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Cash on delivery settlement mascot cartoon">
      <circle cx="60" cy="48" r="40" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
      <rect x="28" y="34" width="46" height="28" rx="5" fill="#10B981" stroke="#183B6B" strokeWidth="2" />
      <circle cx="51" cy="48" r="8" fill="#A7F3D0" stroke="#065F46" strokeWidth="1.5" />
      <text x="51" y="51.5" textAnchor="middle" fill="#064E3B" fontSize="9" fontWeight="900">₹</text>
      <ellipse cx="85" cy="60" rx="11" ry="4" fill="#FFCA20" stroke="#183B6B" strokeWidth="1.5" />
      <ellipse cx="85" cy="55" rx="11" ry="4" fill="#FDE047" stroke="#183B6B" strokeWidth="1.5" />
      <ellipse cx="85" cy="50" rx="11" ry="4" fill="#FFCA20" stroke="#183B6B" strokeWidth="1.5" />
    </svg>
  );
}

function MascotTrustedStaffCartoon() {
  return (
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Trustable staff badge mascot cartoon">
      <circle cx="60" cy="48" r="40" fill="#EFF6FF" stroke="#183B6B" strokeWidth="2.5" />
      <circle cx="52" cy="41" r="12" fill="#FDE68A" stroke="#183B6B" strokeWidth="2" />
      <path d="M40 38 C41 26, 63 26, 64 38 Z" fill="#183B6B" />
      <circle cx="48" cy="41" r="1.5" fill="#183B6B" />
      <circle cx="56" cy="41" r="1.5" fill="#183B6B" />
      <path d="M49 45 Q52 48 55 45" fill="none" stroke="#183B6B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M36 68 C36 56, 68 56, 68 68 Z" fill="#183B6B" />
      <path
        d="M78 36 L91 41 V52 C91 60 85 65 78 68 C71 65 65 60 65 52 V41 Z"
        fill="#FFCA20"
        stroke="#183B6B"
        strokeWidth="2"
      />
      <path d="M74 51 L77 54 L83 47" fill="none" stroke="#183B6B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function LandingPage({ onNavigateToLogin }) {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);
  const [selectedWasteId, setSelectedWasteId] = useState('paper-cardboard');
  const [customWasteName, setCustomWasteName] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [ratePerUnit, setRatePerUnit] = useState('14');

  const activeWaste =
    WASTE_CATALOG.find((item) => item.id === selectedWasteId) || WASTE_CATALOG[0];

  const handleSelectWaste = (nextId) => {
    setSelectedWasteId(nextId);
    const found = WASTE_CATALOG.find((item) => item.id === nextId);
    if (found) {
      setRatePerUnit(String(found.defaultRate));
    }
  };

  const parsedQty = Math.max(0, parseFloat(quantity) || 0);
  const parsedRate = Math.max(0, parseFloat(ratePerUnit) || 0);
  const estimatedValue = parsedQty * parsedRate;

  const displayWasteLabel =
    selectedWasteId === 'custom'
      ? customWasteName.trim() || 'Custom Waste'
      : activeWaste.name;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-neutral-900 flex flex-col font-sans overflow-x-clip">
      <style>{`
        @keyframes sfLinearMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes sfVanTravel {
          0% { transform: translateX(26px); }
          100% { transform: translateX(318px); }
        }
        @keyframes sfLinearDash {
          to { stroke-dashoffset: -48; }
        }
        @keyframes sfLoopRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .sf-linear-marquee {
          display: flex;
          width: max-content;
          animation: sfLinearMarquee 22s linear infinite;
        }
        .sf-linear-marquee:hover {
          animation-play-state: paused;
        }
        .sf-van-travel {
          animation: sfVanTravel 4.8s linear infinite;
        }
        .sf-linear-dash {
          animation: sfLinearDash 1.8s linear infinite;
        }
        .sf-loop-rotate {
          transform-origin: 295px 72px;
          animation: sfLoopRotate 18s linear infinite;
        }
        .sf-yellow-banner-img {
          filter: brightness(1.04) contrast(1.04) saturate(1.22) sepia(0.24) hue-rotate(-10deg);
        }
      `}</style>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#FFFDF7]/95 backdrop-blur border-b border-amber-200/70">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo3.png"
              alt="ReLoop"
              className="h-10 w-10 rounded-full object-contain bg-[#FFCA20] p-1 shadow-2xs"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            <span className="text-2xl font-black tracking-tight text-neutral-900">
              SCRAP<span className="text-[#EAB308]">FLOW</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-700">
            <a href="#services" className="hover:text-black transition">Services</a>
            <button
              type="button"
              onClick={() => setIsWorkflowOpen(true)}
              className="hover:text-black transition cursor-pointer font-semibold"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => setIsSafetyOpen(true)}
              className="hover:text-black transition cursor-pointer font-semibold"
            >
              Safety &amp; Sync
            </button>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsCalculatorOpen(true)}
              className="px-4 sm:px-5 py-2.5 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-extrabold text-xs sm:text-sm transition cursor-pointer shadow-xs"
            >
              Value Your Waste
            </button>
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="px-5 sm:px-6 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section (Split Layout) */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF3C4] via-[#FFF9E6] to-[#FFFDF7]">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content + Motion Picture */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFCA20]/45 border border-amber-300 text-neutral-900 text-xs font-bold uppercase tracking-wider">
                LiveSync Enabled • Web &amp; Android
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-neutral-900 leading-[1.1]">
                Fast, Verified Scrap Pickups at Your{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">Fingertips.</span>
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-[#FFCA20] -z-0 rounded-sm"></span>
                </span>
              </h1>

              <p className="text-lg text-neutral-700 max-w-xl leading-relaxed">
                Track every pickup on a real-time timeline, verify submissions instantly, and manage unified data tables across all your devices with <strong>SCRAPFLOW</strong>.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onNavigateToLogin}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-base transition shadow-md cursor-pointer"
                >
                  Open Dashboard →
                </button>
                <button
                  type="button"
                  onClick={() => setIsWorkflowOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FFF7D6] border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white text-neutral-900 font-bold text-base text-center transition cursor-pointer"
                >
                  How It Works
                </button>
                <button
                  type="button"
                  onClick={() => setIsSafetyOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border-2 border-[#183B6B] hover:bg-[#183B6B] hover:text-white text-[#183B6B] font-bold text-base text-center transition cursor-pointer"
                >
                  Safety &amp; Sync
                </button>
              </div>

              {/* Animated Motion Picture (Linear Pickup Van + Scrapflow Hub) */}
              <div className="pt-2 max-w-xl">
                <div className="rounded-3xl bg-[#183B6B] text-white p-4 shadow-lg border border-amber-300/40">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-amber-200 mb-2 px-1">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#FFCA20] animate-ping" />
                      scrapflow
                    </span>
                    <span className="text-[#FFCA20]">PICKUP → HUB → LOOP</span>
                  </div>

                  <svg
                    viewBox="0 0 380 150"
                    className="w-full h-32 md:h-36 rounded-2xl bg-[#0F2747] p-2 overflow-hidden"
                    aria-label="Animated pickup van moving toward Scrapflow Hub"
                  >
                    <line
                      x1="28"
                      y1="84"
                      x2="352"
                      y2="84"
                      stroke="rgba(255, 202, 32, 0.25)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="84"
                      x2="352"
                      y2="84"
                      stroke="#FFCA20"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="10 14"
                      className="sf-linear-dash"
                    />

                    <g className="sf-loop-rotate">
                      <circle
                        cx="295"
                        cy="72"
                        r="28"
                        fill="none"
                        stroke="rgba(255, 202, 32, 0.45)"
                        strokeWidth="2.5"
                        strokeDasharray="12 8"
                      />
                    </g>

                    <circle cx="48" cy="84" r="5" fill="#FFCA20" />
                    <text x="48" y="112" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="700">
                      Request
                    </text>

                    <circle cx="170" cy="84" r="5" fill="#FDE047" />
                    <text x="170" y="112" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="700">
                      LiveSync
                    </text>

                    <circle cx="295" cy="84" r="7" fill="#FFCA20" />
                    <text x="295" y="128" textAnchor="middle" fill="#FFCA20" fontSize="10" fontWeight="800">
                      Scrapflow Hub
                    </text>

                    <g className="sf-van-travel">
                      <rect x="-24" y="54" width="34" height="20" rx="5" fill="#FFCA20" />
                      <path d="M10 60 L20 60 L25 67 L25 74 L10 74 Z" fill="#FDE047" />
                      <path d="M13 63 L18.5 63 L21.5 67 L13 67 Z" fill="#0F2747" />
                      <rect x="-19" y="61" width="22" height="3" rx="1.5" fill="#183B6B" />
                      <circle cx="-13" cy="76" r="5" fill="#0F2747" stroke="#FFFFFF" strokeWidth="1.5" />
                      <circle cx="16" cy="76" r="5" fill="#0F2747" stroke="#FFFFFF" strokeWidth="1.5" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Quick-Action Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFDF5] rounded-3xl shadow-xl border border-amber-200 p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black text-neutral-900">Get Started Now</h2>
                  <span className="px-3 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-xs font-bold">
                    Live
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#FFF7D6] border border-amber-200/80">
                    <span className="w-3 h-3 rounded-full bg-[#EAB308] shrink-0"></span>
                    <div>
                      <p className="text-xs font-semibold text-amber-900/70">PICKUP TIMELINE</p>
                      <p className="text-sm font-bold text-neutral-900">Real-time collection tracking</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#FFF7D6] border border-amber-200/80">
                    <span className="w-3 h-3 rounded-full bg-[#183B6B] shrink-0"></span>
                    <div>
                      <p className="text-xs font-semibold text-amber-900/70">VERIFICATION</p>
                      <p className="text-sm font-bold text-neutral-900">Instant entry checks &amp; controls</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setIsCalculatorOpen(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm transition cursor-pointer shadow-xs"
                  >
                    Value Your Waste
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateToLogin}
                    className="w-full py-4 rounded-2xl bg-neutral-900 hover:bg-black text-[#FFCA20] font-black text-base transition cursor-pointer"
                  >
                    Continue to Login
                  </button>
                </div>

                <p className="text-center text-xs text-neutral-500">
                  Powered by scrapflow • Instant access for authorized accounts
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Continuous Linear Status Strip */}
        <div className="border-y border-amber-300 bg-[#183B6B] text-[#FEF9C3] py-3.5 overflow-hidden">
          <div className="sf-linear-marquee items-center gap-8 text-xs font-bold uppercase tracking-wider">
            {[...LINEAR_STREAM_ITEMS, ...LINEAR_STREAM_ITEMS].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-[#FFCA20]"></span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <section id="services" className="max-w-7xl mx-auto px-6 py-20">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">
              Our Services
            </h2>
            <div className="w-16 h-1.5 bg-[#FFCA20] mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FFFDF2] hover:bg-[#FFF3C4] border border-amber-200/80 transition group">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCA20] text-neutral-900 font-black text-xl flex items-center justify-center mb-6">
                01
              </div>
              <h3 className="text-xl font-black text-neutral-900 mb-3">Pickup Timeline</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Monitor every collection step in real time with clear status updates, timestamps, and live tracking.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FFFDF2] hover:bg-[#FFF3C4] border border-amber-200/80 transition group">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCA20] text-neutral-900 font-black text-xl flex items-center justify-center mb-6">
                02
              </div>
              <h3 className="text-xl font-black text-neutral-900 mb-3">LiveSync &amp; Data Tables</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Keep your records, files, and field entries synchronized automatically across web and Android.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FFFDF2] hover:bg-[#FFF3C4] border border-amber-200/80 transition group">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCA20] text-neutral-900 font-black text-xl flex items-center justify-center mb-6">
                03
              </div>
              <h3 className="text-xl font-black text-neutral-900 mb-3">Verification &amp; Controls</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Review entries in the Verification view and manage settings and data safely from your dashboard.
              </p>
            </div>
          </div>
        </section>

        {/* Yellowish ScrapFlow Banner Section with /banner.png */}
        <section id="workflow" className="w-full bg-gradient-to-r from-[#FDE047] via-[#FFCA20] to-[#FACC15] text-neutral-900 py-14 md:py-16 border-y border-amber-400/60">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Left Rounded Visual Card using /banner.png from public folder */}
            <div className="md:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-[#FFFDF2] border-2 border-amber-400/80 shadow-xl">
                <img
                  src="/banner.png"
                  alt="ScrapFlow pickup partner and waste collection truck"
                  className="w-full h-56 sm:h-64 md:h-72 object-cover sf-yellow-banner-img block"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FFCA20]/25 via-transparent to-[#FDE047]/20 mix-blend-multiply" />
              </div>
            </div>

            {/* Right Copy & Dark CTA */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white/85 text-neutral-900 text-xs font-black uppercase tracking-wider mb-2">
                  Recycle • Earn • Go Green
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-950">
                  Operate with SCRAPFLOW
                </h2>
                <div className="w-20 h-1.5 bg-neutral-950 mt-3 rounded-full"></div>
              </div>

              <p className="text-base md:text-lg text-neutral-900/90 max-w-xl leading-relaxed font-medium">
                Book doorstep scrap pickups, verify handoffs with OTP, earn cash on delivery, and track every load to the Scrapflow Hub.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onNavigateToLogin}
                  className="px-7 py-3.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-[#FFCA20] font-bold text-sm md:text-base inline-flex items-center gap-2 transition shadow-md cursor-pointer"
                >
                  <span>Go to Login</span>
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsCalculatorOpen(true)}
                  className="px-7 py-3.5 rounded-full bg-[#FFFDF2] hover:bg-white text-neutral-950 border border-neutral-900/20 font-bold text-sm md:text-base transition cursor-pointer"
                >
                  Value Your Waste
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="safety" className="border-t border-amber-200 bg-[#FFFDF2] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <span className="font-black text-neutral-900">
            SCRAP<span className="text-[#EAB308]">FLOW</span>
          </span>
          <span>© {new Date().getFullYear()} scrapflow. All rights reserved.</span>
        </div>
      </footer>

      {/* Safety & Sync Modal */}
      {isSafetyOpen && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scrapflow-safety-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FFFDF7] border border-amber-200 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-[11px] font-black uppercase tracking-wider">
                  SCRAPFLOW Safety &amp; LiveSync
                </span>
                <h2 id="scrapflow-safety-title" className="text-2xl font-black text-neutral-900 mt-2">
                  Safety, OTP Confirmation &amp; Trustable Staff
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Every pickup is protected with OTP verification, instant cash-on-delivery settlement, and verified staff.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSafetyOpen(false)}
                aria-label="Close safety and sync modal"
                className="h-9 w-9 rounded-full bg-amber-100 hover:bg-amber-200 text-neutral-800 font-bold flex items-center justify-center transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotOtpCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFCA20] text-neutral-950 text-[11px] font-black">
                    01 • OTP CONFIRMATION
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Confirm Pickup &amp; Completion by OTP
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Every pickup handoff and final weight confirmation is secured with a one-time password (OTP) so only verified pickups are marked completed and synced.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFFDF2] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotCashCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-black">
                    02 • CASH ON DELIVERY
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Cash on Delivery &amp; Transparent Payouts
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Get clear rate calculation by kilo or unit with cash-on-delivery settlement right upon pickup verification—no hidden deductions or confusion.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotTrustedStaffCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#183B6B] text-white text-[11px] font-black">
                    03 • TRUSTABLE STAFF
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Verified &amp; Trustable Field Staff
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    All delivery partners and hub operators are onboarded under verified profiles with LiveSync status tracking and complete activity logs.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsSafetyOpen(false);
                  onNavigateToLogin();
                }}
                className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm transition cursor-pointer"
              >
                Continue to SCRAPFLOW →
              </button>
              <button
                type="button"
                onClick={() => setIsSafetyOpen(false)}
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-amber-300 hover:bg-amber-100 text-neutral-800 font-bold text-sm transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* How It Works Workflow Modal */}
      {isWorkflowOpen && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scrapflow-workflow-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FFFDF7] border border-amber-200 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-[11px] font-black uppercase tracking-wider">
                  SCRAPFLOW End-to-End Workflow
                </span>
                <h2 id="scrapflow-workflow-title" className="text-2xl font-black text-neutral-900 mt-2">
                  How SCRAPFLOW Works
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  From public scrap booking to partner pickup and Scrapflow Hub settlement.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsWorkflowOpen(false)}
                aria-label="Close workflow modal"
                className="h-9 w-9 rounded-full bg-amber-100 hover:bg-amber-200 text-neutral-800 font-bold flex items-center justify-center transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotBookingCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFCA20] text-neutral-950 text-[11px] font-black">
                    STEP 01 • PUBLIC BOOKING
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Public Books Scrap Request
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Citizens or businesses select waste type, enter weight/units, check estimated value, and schedule a doorstep pickup slot on SCRAPFLOW.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFFDF2] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotPickupCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#183B6B] text-white text-[11px] font-black">
                    STEP 02 • FIELD PICKUP
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Delivery Partner Picks Up Waste
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Assigned delivery partners arrive at the doorstep, verify item segregation &amp; weight with LiveSync, and load the scrap into the pickup van.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotHubCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-black">
                    STEP 03 • SCRAPFLOW HUB
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Sent to Scrapflow Hub &amp; Recorded
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Collected scrap is transported to the Scrapflow Hub for final weight check, inventory sorting, payout/audit logging, and recycling dispatch.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsWorkflowOpen(false);
                  onNavigateToLogin();
                }}
                className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm transition cursor-pointer"
              >
                Start a Pickup on SCRAPFLOW →
              </button>
              <button
                type="button"
                onClick={() => setIsWorkflowOpen(false)}
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-amber-300 hover:bg-amber-100 text-neutral-800 font-bold text-sm transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Value Your Waste Calculator Modal */}
    {isCalculatorOpen && (() => {
  const MIN_BOOKING_QTY = 5;
  const isKgUnit =
    typeof activeWaste?.unit === 'string' &&
    activeWaste.unit.toLowerCase().trim() === 'kg';
  const meetsMinimum = !isKgUnit || parsedQty >= MIN_BOOKING_QTY;

  return (
    <div
      className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waste-calculator-title"
    >
      <style>{`
        @keyframes scrapflowLinearWalk {
          0%, 100% {
            transform: translateX(0px);
          }
          45%, 55% {
            transform: translateX(34px);
          }
        }
        @keyframes scrapflowLinearDrop {
          0%, 28% {
            transform: translate(0px, 0px);
            opacity: 0;
          }
          35% {
            transform: translate(0px, 0px);
            opacity: 1;
          }
          62% {
            transform: translate(38px, 34px);
            opacity: 1;
          }
          68%, 100% {
            transform: translate(38px, 44px);
            opacity: 0;
          }
        }
        @keyframes scrapflowLinearCoin {
          0%, 58% {
            transform: translate(0px, 0px);
            opacity: 0;
          }
          66% {
            transform: translate(0px, 0px);
            opacity: 1;
          }
          95% {
            transform: translate(62px, -18px);
            opacity: 1;
          }
          100% {
            transform: translate(72px, -22px);
            opacity: 0;
          }
        }
        .scrapflow-linear-person {
          animation: scrapflowLinearWalk 3.2s linear infinite;
        }
        .scrapflow-linear-scrap {
          animation: scrapflowLinearDrop 3.2s linear infinite;
        }
        .scrapflow-linear-coin {
          animation: scrapflowLinearCoin 3.2s linear infinite;
        }
      `}</style>

      <div className="w-full max-w-lg rounded-3xl bg-[#FFFDF7] border border-amber-200 shadow-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFCA20]/40 text-amber-950 text-[11px] font-black uppercase tracking-wider">
              SCRAPFLOW Estimator
            </span>
            <h2 id="waste-calculator-title" className="text-2xl font-black text-amber-950 mt-2">
              Value Your Waste
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCalculatorOpen(false)}
            aria-label="Close calculator"
            className="h-9 w-9 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Linear motion animation: person places scrap into SCRAPFLOW bin and earns ₹ */}
        <div className="rounded-2xl border border-amber-200/90 bg-amber-50/70 px-4 py-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
              How SCRAPFLOW Works
            </span>
            <span className="text-[11px] font-semibold text-amber-800/80">
              Drop scrap → Get paid in ₹
            </span>
          </div>

          <svg
            viewBox="0 0 360 86"
            className="w-full h-20 overflow-visible"
            role="img"
            aria-label="A person moves linearly to put waste into the SCRAPFLOW bin and earns rupees"
          >
            {/* Ground track */}
            <line
              x1="14"
              y1="74"
              x2="346"
              y2="74"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="5 5"
            />

            {/* Person moving linearly toward the bin */}
            <g className="scrapflow-linear-person">
              {/* Head */}
              <circle cx="48" cy="24" r="6" fill="#451A03" />
              {/* Torso */}
              <line x1="48" y1="30" x2="48" y2="52" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
              {/* Arm holding scrap */}
              <line x1="48" y1="36" x2="64" y2="39" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
              {/* Legs */}
              <line x1="48" y1="52" x2="40" y2="73" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="48" y1="52" x2="56" y2="73" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
            </g>

            {/* Scrap item moving linearly into the bin */}
            <g className="scrapflow-linear-scrap">
              <rect
                x="63"
                y="31"
                width="13"
                height="11"
                rx="2.5"
                fill="#FFCA20"
                stroke="#92400E"
                strokeWidth="1.5"
              />
            </g>

            {/* SCRAPFLOW Bin */}
            <g transform="translate(132, 34)">
              <rect
                x="0"
                y="8"
                width="54"
                height="32"
                rx="6"
                fill="#451A03"
                stroke="#D97706"
                strokeWidth="2"
              />
              <rect x="-3" y="2" width="60" height="7" rx="3" fill="#FFCA20" />
              <text
                x="27"
                y="27"
                textAnchor="middle"
                fill="#FFCA20"
                fontSize="7.5"
                fontWeight="800"
                letterSpacing="0.5"
              >
                SCRAPFLOW
              </text>
            </g>

            {/* Rupee coin moving linearly as reward */}
            <g className="scrapflow-linear-coin">
              <circle
                cx="198"
                y="46"
                r="11"
                fill="#FFCA20"
                stroke="#92400E"
                strokeWidth="1.8"
              />
              <text
                x="198"
                y="50"
                textAnchor="middle"
                fill="#451A03"
                fontSize="11.5"
                fontWeight="900"
              >
                ₹
              </text>
            </g>

            {/* Payout wallet / earnings badge on the right */}
            <g transform="translate(274, 22)">
              <rect
                x="0"
                y="4"
                width="62"
                height="36"
                rx="8"
                fill="#FFFBEB"
                stroke="#F59E0B"
                strokeWidth="2"
              />
              <text
                x="31"
                y="20"
                textAnchor="middle"
                fill="#92400E"
                fontSize="7.5"
                fontWeight="800"
              >
                EARN ₹
              </text>
              <text
                x="31"
                y="32"
                textAnchor="middle"
                fill="#451A03"
                fontSize="9.5"
                fontWeight="900"
              >
                +CASH
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-800/80 mb-1.5">
              Select Waste Type
            </label>
            <select
              value={selectedWasteId}
              onChange={(e) => handleSelectWaste(e.target.value)}
              className="w-full rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-bold text-amber-950 focus:border-amber-500 focus:outline-none"
            >
              {WASTE_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.unit})
                </option>
              ))}
            </select>
          </div>

          {selectedWasteId === 'custom' && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-800/80 mb-1.5">
                Waste Name
              </label>
              <input
                type="text"
                value={customWasteName}
                onChange={(e) => setCustomWasteName(e.target.value)}
                placeholder="e.g. Mixed Metal, Scrap Paper"
                className="w-full rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-semibold text-amber-950 focus:border-amber-500 focus:outline-none"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-800/80 mb-1.5">
                Quantity ({activeWaste.unit})
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter kilo or unit"
                className="w-full rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-bold text-amber-950 focus:border-amber-500 focus:outline-none"
              />
              {isKgUnit && (
                <p
                  className={`mt-1 text-[11px] font-medium ${
                    meetsMinimum ? 'text-amber-800/75' : 'text-red-600 font-semibold'
                  }`}
                >
                  Minimum {MIN_BOOKING_QTY} kg required to book pickup.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-800/80 mb-1.5">
                Rate per {activeWaste.unit} (₹)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={ratePerUnit}
                onChange={(e) => setRatePerUnit(e.target.value)}
                placeholder="Rate per kg / unit"
                className="w-full rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-bold text-amber-950 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-amber-950 text-amber-50 p-5 flex items-center justify-between gap-4 border border-amber-800/60">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Estimated Value • {displayWasteLabel}
              </p>
              <p className="text-xs text-amber-200/75 mt-1">
                {parsedQty} {activeWaste.unit} × ₹{parsedRate.toLocaleString('en-IN')} / {activeWaste.unit}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl sm:text-3xl font-black text-[#FFCA20]">
                ₹{estimatedValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-1">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              disabled={!meetsMinimum}
              onClick={() => {
                if (!meetsMinimum) return;
                setIsCalculatorOpen(false);
                onNavigateToLogin();
              }}
              className={`w-full sm:flex-1 py-3.5 px-5 rounded-2xl font-black text-sm transition ${
                meetsMinimum
                  ? 'bg-[#FFCA20] hover:bg-[#f5be0f] text-amber-950 border border-amber-400/70 cursor-pointer'
                  : 'bg-amber-200/60 text-amber-700/50 cursor-not-allowed'
              }`}
            >
              Book Pickup Now →
            </button>
            <button
              type="button"
              onClick={() => setIsCalculatorOpen(false)}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-amber-300 hover:bg-amber-100 text-amber-950 font-bold text-sm transition cursor-pointer"
            >
              Close
            </button>
          </div>
          {!meetsMinimum && (
            <p className="text-[11px] text-amber-800/75 text-center sm:text-left">
              * Add at least {MIN_BOOKING_QTY} kg of scrap to enable pickup booking.
            </p>
          )}
        </div>
      </div>
    </div>
  );
})()}
    </div>
  );
}