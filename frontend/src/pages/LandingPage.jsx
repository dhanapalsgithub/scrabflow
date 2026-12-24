import React, { useEffect, useState } from 'react';

const WHATSAPP_NUMBER = '919360380276';
const WHATSAPP_DISPLAY = '+91 93603 80276';
const CONTACT_EMAIL = 'scrapflow2026@gmail.com';

const SOCIAL_LINKS = [
  // {
  //   name: 'LinkedIn',
  //   url: 'https://www.linkedin.com/in/dhanapal-d-4b6984457/',
  //   badge: 'in',
  // },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/scrapflow2026/',
    badge: 'IG',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@Scrapflow-f9k',
    badge: '▶',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61597844131431',
    badge: 'f',
  },
];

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

const FAQ_ITEMS = [
  {
    q: 'How does SCRAP FLOW work?',
    a: 'Simply book a pickup, select your scrap categories, choose a convenient time, and our collection team will visit your doorstep, weigh the materials and calculate the value.',
  },
  {
    q: 'Do you provide doorstep pickup?',
    a: 'Yes. Customers can schedule a pickup at their home, office, or business location, subject to service availability.',
  },
  {
    q: 'Can I schedule a pickup in advance?',
    a: 'Yes. You can select an available pickup date and time through our booking service.',
  },
  {
    q: 'How is the scrap price calculated?',
    a: 'Scrap prices depend on the material type, quality, condition and current market rates.',
  },
  {
    q: 'How do you weigh the scrap?',
    a: 'Our collection team uses a weighing scale to measure the quantity. Customers can verify the weight during collection.',
  },
  {
    q: 'How will I receive payment?',
    a: 'Payment can be made through the payment methods supported by SCRAP FLOW, such as UPI, bank transfer or cash, depending on availability.',
  },
  {
    q: 'Can scrap prices change?',
    a: 'Yes. Scrap prices may change based on market conditions. The applicable price will be communicated before completing the transaction.',
  },
  {
    q: 'What happens to my scrap after pickup?',
    a: 'Your scrap is transported to our collection facility, where it is sorted by material type. Recyclable materials are prepared and sent to appropriate recycling partners for further processing.',
  },
  {
    q: 'Will my scrap be recycled?',
    a: 'Our goal is to maximise recycling and reuse. Materials are directed to suitable recycling or recovery channels depending on their type and condition.',
  },
  {
    q: 'Can I cancel my pickup booking?',
    a: 'Yes. You can request cancellation before the collection team arrives, subject to our cancellation policy.',
  },
  {
    q: 'What if the collection team does not arrive?',
    a: 'Please contact SCRAP FLOW customer support with your booking details so our team can assist you.',
  },
  {
    q: 'How can I contact SCRAP FLOW?',
    a: `You can contact our customer support by phone, WhatsApp (${WHATSAPP_DISPLAY}), or email at ${CONTACT_EMAIL}.`,
  },
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function YellowSocialIconsSequence({ variant = 'footer' }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SOCIAL_LINKS.length);
    }, 900);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {SOCIAL_LINKS.map((social, idx) => {
        const isCurrent = activeIndex === idx;
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: `${idx * 220}ms` }}
            className={`sf-social-one-by-one inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-extrabold text-xs transition-all duration-300 ${
              variant === 'dark'
                ? isCurrent
                  ? 'bg-[#FFCA20] text-neutral-950 scale-105 shadow-md shadow-amber-400/30 ring-2 ring-amber-200'
                  : 'bg-[#FFCA20]/90 hover:bg-[#FFCA20] text-neutral-950'
                : isCurrent
                  ? 'bg-[#FFCA20] text-neutral-950 scale-105 shadow-md shadow-amber-300/50 ring-2 ring-amber-400'
                  : 'bg-[#FFF3C4] hover:bg-[#FFCA20] border border-amber-400 text-neutral-900'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-neutral-950 text-[#FFCA20] flex items-center justify-center text-[10px] font-black leading-none">
              {social.badge}
            </span>
            <span>{social.name}</span>
          </a>
        );
      })}
    </div>
  );
}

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
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // 24-Hour Quick Scrap Booking Card state
  const [bookingCategory, setBookingCategory] = useState('Paper & Cardboard');
  const [bookingWeight, setBookingWeight] = useState('10 kg');
  const [bookingLocation, setBookingLocation] = useState('');
  const [bookingSlot, setBookingSlot] = useState('Anytime (24/7 Slot)');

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

  const quickBookingWhatsAppMessage = `Hi SCRAPFLOW, I want to book a 24-hr scrap pickup.\n• Category: ${bookingCategory}\n• Approx Qty: ${bookingWeight || 'Not specified'}\n• Pickup Slot: ${bookingSlot}\n• Area/Address: ${bookingLocation.trim() || 'Will share location'}`;

  const calculatorWhatsAppMessage = `Hi SCRAPFLOW, I estimated my scrap value:\n• Material: ${displayWasteLabel}\n• Quantity: ${parsedQty} ${activeWaste.unit}\n• Rate: ₹${parsedRate}/${activeWaste.unit}\n• Estimated Total: ₹${estimatedValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}\nPlease schedule a pickup.`;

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
        @keyframes sfSocialPopOneByOne {
          0% { opacity: 0; transform: translateY(10px) scale(0.85); }
          18% { opacity: 1; transform: translateY(-2px) scale(1.06); }
          28%, 100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .sf-social-one-by-one {
          animation: sfSocialPopOneByOne 3.6s ease-in-out infinite;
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
            <a href="#faq" className="hover:text-black transition">FAQ</a>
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
                24-Hour Booking • WhatsApp Support • LiveSync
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
                <a
                  href={buildWhatsAppUrl('Hi SCRAPFLOW, I want to book a scrap pickup.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-base text-center transition shadow-md"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
                <button
                  type="button"
                  onClick={() => setIsWorkflowOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FFF7D6] border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white text-neutral-900 font-bold text-base text-center transition cursor-pointer"
                >
                  How It Works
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

            {/* Right 24-Hour Quick-Booking Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFDF5] rounded-3xl shadow-xl border border-amber-200 p-7 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-black text-neutral-900">Book Scrap — 24 Hrs</h2>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      Schedule anytime via WhatsApp or Dashboard
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold whitespace-nowrap">
                    ● 24/7 Open
                  </span>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Scrap Category
                    </label>
                    <select
                      value={bookingCategory}
                      onChange={(e) => setBookingCategory(e.target.value)}
                      className="w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                    >
                      {WASTE_CATALOG.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                        Approx. Qty
                      </label>
                      <input
                        type="text"
                        value={bookingWeight}
                        onChange={(e) => setBookingWeight(e.target.value)}
                        placeholder="e.g. 15 kg"
                        className="w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                        Pickup Slot
                      </label>
                      <select
                        value={bookingSlot}
                        onChange={(e) => setBookingSlot(e.target.value)}
                        className="w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900"
                      >
                        <option value="Anytime (24/7 Slot)">Anytime (24/7)</option>
                        <option value="Morning (8 AM – 12 PM)">Morning (8–12)</option>
                        <option value="Afternoon (12 PM – 4 PM)">Afternoon (12–4)</option>
                        <option value="Evening (4 PM – 8 PM)">Evening (4–8)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Pickup Area / Address
                    </label>
                    <input
                      type="text"
                      value={bookingLocation}
                      onChange={(e) => setBookingLocation(e.target.value)}
                      placeholder="Enter your area or street"
                      className="w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={buildWhatsAppUrl(quickBookingWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-sm transition shadow-xs flex items-center justify-center gap-2"
                  >
                    Book on WhatsApp ({WHATSAPP_DISPLAY}) →
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsCalculatorOpen(true)}
                    className="w-full py-3 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm transition cursor-pointer shadow-xs"
                  >
                    Value Your Waste
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateToLogin}
                    className="w-full py-3.5 rounded-2xl bg-neutral-900 hover:bg-black text-[#FFCA20] font-black text-sm transition cursor-pointer"
                  >
                    Continue to Login
                  </button>
                </div>

                <p className="text-center text-xs text-neutral-500">
                  Powered by scrapflow • Instant 24-hour doorstep booking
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
                <a
                  href={buildWhatsAppUrl('Hi SCRAPFLOW, I need help booking a doorstep scrap pickup.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm md:text-base transition shadow-md"
                >
                  Chat on WhatsApp
                </a>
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

        {/* FAQ Section */}
        <section id="faq" className="max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-xs font-black uppercase tracking-wider mb-3">
              Help Center
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">
              Frequently Asked Questions
            </h2>
            <p className="text-sm md:text-base text-neutral-600 mt-3 max-w-xl mx-auto">
              Everything you need to know about booking, weighing, pricing, payments, and recycling with SCRAP FLOW.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition ${
                    isOpen
                      ? 'border-amber-400 bg-[#FFF9E6] shadow-xs'
                      : 'border-amber-200/80 bg-[#FFFDF5] hover:border-amber-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-extrabold text-neutral-900">
                      <span className="text-[#D97706] mr-2">Q{idx + 1}.</span>
                      {item.q}
                    </span>
                    <span
                      className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 font-black text-sm transition ${
                        isOpen
                          ? 'bg-neutral-900 text-[#FFCA20] rotate-45'
                          : 'bg-[#FFCA20]/50 text-neutral-900'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-neutral-700 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl bg-[#183B6B] text-white p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-lg sm:text-xl font-black">Still have questions?</h3>
                <p className="text-xs sm:text-sm text-amber-100 mt-1">
                  WhatsApp: <strong>{WHATSAPP_DISPLAY}</strong> • Email:{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline font-bold text-[#FFCA20] hover:text-amber-200"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('SCRAP FLOW Support Inquiry')}`}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-950 font-black text-xs sm:text-sm text-center transition whitespace-nowrap"
                >
                  Email Us
                </a>
                <a
                  href={buildWhatsAppUrl('Hi SCRAPFLOW support, I have a question about scrap pickup.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-xs sm:text-sm text-center transition whitespace-nowrap"
                >
                  WhatsApp Support →
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFCA20]">
                Follow SCRAPFLOW
              </span>
              <YellowSocialIconsSequence variant="dark" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="safety" className="border-t border-amber-200 bg-[#FFFDF2] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
            <span className="font-black text-neutral-900">
              SCRAP<span className="text-[#EAB308]">FLOW</span>
            </span>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl('Hi SCRAPFLOW, I want to contact customer support.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 hover:text-emerald-800 transition"
              >
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
              <span className="text-neutral-300">|</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-bold text-neutral-800 hover:text-[#D97706] transition"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <span>© {new Date().getFullYear()} scrapflow. All rights reserved.</span>
          </div>

          <div className="pt-4 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-bold text-[#D97706] uppercase tracking-wider">
              Social Channels
            </span>
            <YellowSocialIconsSequence variant="light" />
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl('Hi SCRAPFLOW, I would like to book a scrap pickup.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 transition"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse"></span>
        WhatsApp • 9360380276
      </a>

      {/* Value Your Waste Calculator Modal */}
      {isCalculatorOpen && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scrapflow-calculator-title"
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#FFFDF7] border border-amber-200 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFCA20]/45 text-neutral-900 text-[11px] font-black uppercase tracking-wider">
                  SCRAPFLOW Estimator
                </span>
                <h2 id="scrapflow-calculator-title" className="text-2xl font-black text-neutral-900 mt-2">
                  Value Your Waste
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Estimate pickup payout by material, quantity, and rate. Final settlement is verified at pickup.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCalculatorOpen(false)}
                aria-label="Close waste calculator modal"
                className="h-9 w-9 rounded-full bg-amber-100 hover:bg-amber-200 text-neutral-800 font-bold flex items-center justify-center transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Scrap Type
                </label>
                <select
                  value={selectedWasteId}
                  onChange={(e) => handleSelectWaste(e.target.value)}
                  className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                >
                  {WASTE_CATALOG.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} (₹{item.defaultRate}/{item.unit})
                    </option>
                  ))}
                </select>
              </div>

              {selectedWasteId === 'custom' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Custom Scrap Name
                  </label>
                  <input
                    type="text"
                    value={customWasteName}
                    onChange={(e) => setCustomWasteName(e.target.value)}
                    placeholder="e.g. Mixed Metal or Carton"
                    className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Quantity ({activeWaste.unit})
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm font-mono font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Rate (₹ / {activeWaste.unit})
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={ratePerUnit}
                    onChange={(e) => setRatePerUnit(e.target.value)}
                    className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm font-mono font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFF7D6] border border-amber-300 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-900/75">
                    Estimated Value · {displayWasteLabel}
                  </p>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    {parsedQty} {activeWaste.unit} × ₹{parsedRate}
                  </p>
                </div>
                <p className="text-2xl font-black font-mono text-neutral-950">
                  ₹{estimatedValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(calculatorWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-sm text-center transition"
              >
                Send on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsCalculatorOpen(false);
                  onNavigateToLogin();
                }}
                className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm transition cursor-pointer"
              >
                Book Pickup →
              </button>
              <button
                type="button"
                onClick={() => setIsCalculatorOpen(false)}
                className="w-full sm:w-auto py-3.5 px-5 rounded-2xl border border-amber-300 hover:bg-amber-100 text-neutral-800 font-bold text-sm transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* How It Works Modal */}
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
                  SCRAPFLOW Workflow
                </span>
                <h2 id="scrapflow-workflow-title" className="text-2xl font-black text-neutral-900 mt-2">
                  How SCRAPFLOW Works
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  From doorstep booking to verified pickup and Scrapflow Hub settlement.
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
                    STEP 01 • BOOK PICKUP
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">Schedule Your Scrap Request</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Select scrap items, enter weight or unit details, and submit your pickup request in seconds.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFFDF2] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotPickupCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#183B6B] text-white text-[11px] font-black">
                    STEP 02 • DOORSTEP COLLECTION
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">Partner Dispatches &amp; Verifies</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Track live pickup status, confirm weights and OTP handoff, and settle payout smoothly.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotHubCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-black">
                    STEP 03 • SCRAPFLOW HUB
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">Logged &amp; Recycled at Hub</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Completed loads sync across web and Android with audit logs and compliance tracking.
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
                Continue to SCRAPFLOW →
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
    </div>
  );
}