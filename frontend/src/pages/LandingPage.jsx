import React, { useEffect, useRef, useState } from 'react';

const WHATSAPP_NUMBER = '919360380276';
const WHATSAPP_DISPLAY = '+91 93603 80276';
const CONTACT_EMAIL = 'scrapflow2026@gmail.com';

const SOCIAL_LINKS = [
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
  'Twice-a-Week Fixed Schedule',
  'IT & Corporate Office Pickups',
  'A4 Papers & Confidential Waste',
  'Packaging, Cartons & E-Waste',
  'Zero Follow-Ups Needed',
  'Web & Android LiveSync',
];

const IT_COLLECTION_ITEMS = [
  {
    icon: '📄',
    title: 'A4 Papers & Documents',
    desc: 'Bulk office paper, shredded documents, confidential waste — collected securely and responsibly.',
  },
  {
    icon: '📦',
    title: 'Packaging & Cartons',
    desc: 'Cardboard boxes, courier packaging, wrappers, and general office packaging waste.',
  },
  {
    icon: '💻',
    title: 'E-Waste',
    desc: 'Old keyboards, cables, monitors, printers, and IT peripherals — handled with care.',
  },
  {
    icon: '♻️',
    title: 'General Office Scrap',
    desc: 'Plastic, metal, stationery waste, and other recyclable office materials.',
  },
];

const IT_WHY_STATS = [
  { num: '2×', lbl: 'Collections Every Week' },
  { num: '0', lbl: 'Follow-Ups Needed' },
  { num: '100%', lbl: 'Scheduled & Reliable' },
  { num: '✓', lbl: 'Hassle-Free Service' },
];

const WASTE_CATALOG = [
  { id: 'a4-paper-docs', name: 'A4 Papers & Documents', unit: 'kg', defaultRate: 14 },
  { id: 'packaging-cartons', name: 'Packaging & Cartons', unit: 'kg', defaultRate: 12 },
  { id: 'e-waste-it', name: 'E-Waste & IT Peripherals', unit: 'unit', defaultRate: 85 },
  { id: 'general-office-scrap', name: 'General Office Scrap', unit: 'kg', defaultRate: 20 },
  { id: 'iron-steel', name: 'Iron & Steel Scrap', unit: 'kg', defaultRate: 28 },
  { id: 'copper-brass', name: 'Copper & Brass', unit: 'kg', defaultRate: 420 },
  { id: 'aluminum', name: 'Aluminum & Cans', unit: 'kg', defaultRate: 115 },
  { id: 'custom', name: 'Custom Waste Type', unit: 'kg', defaultRate: 20 },
];

const SCROLL_STAGES = [
  {
    code: '01',
    label: 'Twice-a-week pickup',
    title: 'Fixed schedule, zero follow-ups',
    detail:
      'Our pickup team arrives on two fixed days every week at your office to collect A4 papers, cartons, e-waste, and general scrap.',
    badge: '2× / WEEK',
    sub: 'SCHEDULED PICKUP',
  },
  {
    code: '02',
    label: 'Exact weight & OTP',
    title: 'Weighed on-site & OTP verified',
    detail:
      'Every pickup is weighed transparently with your facilities team and confirmed via OTP with proper billing.',
    badge: 'OTP ✓',
    sub: 'VERIFIED HANDOFF',
  },
  {
    code: '03',
    label: 'Scrapflow Hub sorting',
    title: 'Sorted cleanly by waste stream',
    detail:
      'Collected materials move to the Scrapflow Hub where paper, packaging cartons, e-waste, and metals are separated.',
    badge: 'HUB SORT',
    sub: 'STREAM SEGREGATION',
  },
  {
    code: '04',
    label: 'Recycle & payout',
    title: 'Responsible',
    detail:
      'Recyclable streams go to approved recycling channels under Sunbrook Private Limited with clear settlement.',
    badge: '100% FLOW',
    sub: 'RECYCLE & PAYOUT',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How does Scrapflow work for IT companies and corporate offices?',
    a: 'Scrapflow provides a disciplined, twice-a-week scheduled scrap collection service straight to your office—covering A4 papers, packaging, e-waste, and general office scrap with zero follow-ups needed.',
  },
  {
    q: 'Do you provide doorstep pickup for offices and businesses?',
    a: 'Yes. We show up on a fixed twice-a-week schedule at your office or business location, so your facilities team does not need to call or coordinate every time.',
  },
  {
    q: 'What office scrap items do you collect?',
    a: 'We collect A4 papers and shredded/confidential documents, packaging and cartons, e-waste (keyboards, cables, monitors, printers, IT peripherals), and general recyclable office scrap.',
  },
  {
    q: 'How is the scrap price calculated?',
    a: 'Scrap prices depend on the material type, quality, condition, and current market rates.',
  },
  {
    q: 'How do you weigh the scrap?',
    a: 'Our collection team uses a weighing scale to measure the quantity. Customers and facility teams can verify the weight during collection.',
  },
  {
    q: 'How will I receive payment?',
    a: 'Payment can be made through the payment methods supported by SCRAPFLOW, such as UPI, bank transfer, or cash, depending on availability and settlement terms.',
  },
  {
    q: 'Can scrap prices change?',
    a: 'Yes. Scrap prices may change based on market conditions. The applicable price will be communicated before completing the transaction.',
  },
  {
    q: 'What happens to my office scrap after pickup?',
    a: 'Your scrap is transported to our collection facility, where it is sorted by material type. Recyclable materials are prepared and sent to appropriate recycling partners for further processing.',
  },
  {
    q: 'Will my scrap be recycled?',
    a: 'Our goal is to maximise recycling and reuse. Materials are directed to suitable recycling or recovery channels depending on their type and condition.',
  },
  {
    q: 'Who operates Scrapflow?',
    a: 'Scrapflow operates under Sunbrook Private Limited, delivering reliable, scheduled, and hassle-free waste and scrap collection services.',
  },
  {
    q: 'What if we need a special pickup or schedule update?',
    a: 'Please contact SCRAPFLOW customer support with your office details so our team can assist you.',
  },
  {
    q: 'How can I contact SCRAPFLOW?',
    a: `You can contact our customer support by phone, Chat (${WHATSAPP_DISPLAY}), or email at ${CONTACT_EMAIL}.`,
  },
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ChatBubbleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function ScrapflowHexLogo({ className = 'h-20 w-20' }) {
  return (
    <svg viewBox="0 0 100 112" className={className} aria-label="Scrapflow hexagon truck logo">
      <circle cx="50" cy="11" r="8.5" fill="#15803D" />
      <circle cx="50" cy="11" r="6.5" fill="none" stroke="#DCFCE7" strokeWidth="1" />
      <text x="50" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">
        ₹
      </text>
      <polygon
        points="50,24 88,45 88,87 50,108 12,87 12,45"
        fill="#FFFDF5"
        stroke="#F5B800"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="27" y="55" width="29" height="17" rx="2" fill="none" stroke="#F5B800" strokeWidth="2.8" />
      <polygon points="31,70 40,60 47,66 53,61 54,70" fill="#F5B800" />
      <path d="M56 54 H67 L73 63 V72 H56 Z" fill="#F5B800" />
      <polygon points="59,57 65,57 69,63 59,63" fill="#FFFDF5" />
      <circle cx="38" cy="75" r="6" fill="#15803D" stroke="#FFFDF5" strokeWidth="1.5" />
      <circle cx="64" cy="75" r="6" fill="#15803D" stroke="#FFFDF5" strokeWidth="1.5" />
    </svg>
  );
}

/* Pre-Scrapflow Opening Sequence before the main landing page */
function ScrapflowOpeningIntro({ onComplete }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1500);
    const t2 = setTimeout(() => setPhase(2), 3000);
    const t3 = setTimeout(() => onComplete(), 4100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[70] flex flex-col justify-between p-6 sm:p-10 transition-opacity duration-500 ${phase === 2 ? 'opacity-0 pointer-events-none' : 'opacity-100'
        } bg-gradient-to-br from-[#0F172A] via-[#183B6B] to-[#0F172A] text-white`}
      role="dialog"
      aria-label="Scrapflow opening introduction"
    >
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img
            src="/logo15.png"
            alt="Scrapflow logo"
            className="h-14 w-auto object-contain rounded-md bg-[#FFFDF7] p-0.5"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="text-sm sm:text-base font-black tracking-tight">
            SCRAP<span className="text-[#FFCA20]">FLOW</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold text-[#FFCA20] transition cursor-pointer"
        >
          Skip →
        </button>
      </div>

      <div className="max-w-5xl w-full mx-auto my-auto py-8">
        {phase === 0 ? (
          <div className="space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FFCA20]">
              Sunbrook Private Limited · Office Scrap Flow
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
              We turn <span className="font-light text-amber-100/90">SCRAP</span>
              <br />
              <span className="font-light text-amber-100/90">into</span>{' '}
              <span className="italic font-black text-[#FFCA20]">VALUE</span>
            </h1>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
              Collect · Sort · Recycle
            </p>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
              We build <span className="italic font-black text-[#FFCA20]">TRUST</span>
              <br />
              <span className="font-light text-amber-100/90">through</span>{' '}
              <span className="font-black text-white">FIXED SCHEDULES</span>
            </h2>
          </div>
        )}
      </div>

      <div className="max-w-6xl w-full mx-auto space-y-2">
        <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-amber-100/75">
          <span>{phase === 0 ? '01 · TURNING SCRAP INTO VALUE' : '02 · TWICE-A-WEEK RELIABILITY'}</span>
          <span>LOADING SCRAPFLOW</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#FFCA20] transition-all duration-700"
            style={{ width: phase === 0 ? '50%' : '100%' }}
          />
        </div>
      </div>
    </div>
  );
}

function HeroScrapDoodles() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90 hidden sm:block"
      fill="none"
      stroke="#F5B800"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="translate(52,18) rotate(-14)">
        <rect x="0" y="0" width="24" height="32" rx="2" />
        <rect x="5" y="4" width="24" height="32" rx="2" fill="#FFFDF7" />
        <line x1="10" y1="12" x2="23" y2="12" />
        <line x1="10" y1="18" x2="23" y2="18" />
        <line x1="10" y1="24" x2="19" y2="24" />
      </g>
      <g transform="translate(12,72) rotate(-16)">
        <rect x="8" y="8" width="38" height="38" rx="6" />
        <rect x="18" y="18" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="8" />
        <line x1="27" y1="2" x2="27" y2="8" />
        <line x1="38" y1="2" x2="38" y2="8" />
        <line x1="16" y1="46" x2="16" y2="52" />
        <line x1="27" y1="46" x2="27" y2="52" />
        <line x1="38" y1="46" x2="38" y2="52" />
        <line x1="2" y1="16" x2="8" y2="16" />
        <line x1="2" y1="27" x2="8" y2="27" />
        <line x1="2" y1="38" x2="8" y2="38" />
        <line x1="46" y1="16" x2="52" y2="16" />
        <line x1="46" y1="27" x2="52" y2="27" />
        <line x1="46" y1="38" x2="52" y2="38" />
      </g>
      <g transform="translate(96,58) rotate(-8)">
        <rect x="0" y="0" width="56" height="40" rx="5" />
        <polyline points="29,0 24,18 33,22 26,40" />
        <line x1="28" y1="40" x2="28" y2="52" />
        <line x1="16" y1="52" x2="40" y2="52" />
      </g>
      <g transform="translate(182,16) rotate(-14)">
        <rect x="8" y="0" width="10" height="8" rx="2" />
        <path d="M8 8 L2 18 V44 A4 4 0 0 0 6 48 H20 A4 4 0 0 0 24 44 V18 L18 8 Z" />
        <line x1="2" y1="26" x2="24" y2="26" />
        <line x1="2" y1="34" x2="24" y2="34" />
      </g>
      <g transform="translate(36,184) rotate(8)">
        <rect x="0" y="0" width="38" height="66" rx="4" />
        <line x1="8" y1="12" x2="30" y2="12" />
        <line x1="8" y1="20" x2="30" y2="20" />
        <circle cx="19" cy="48" r="5" />
      </g>
      <g transform="translate(88,266) rotate(-8)">
        <rect x="0" y="0" width="68" height="28" rx="4" />
        <line x1="10" y1="9" x2="15" y2="9" />
        <line x1="22" y1="9" x2="27" y2="9" />
        <line x1="34" y1="9" x2="39" y2="9" />
        <line x1="46" y1="9" x2="51" y2="9" />
        <line x1="10" y1="18" x2="15" y2="18" />
        <line x1="22" y1="18" x2="42" y2="18" />
        <line x1="48" y1="18" x2="56" y2="18" />
      </g>
      <g transform="translate(420,14) rotate(-8)">
        <polygon points="8,14 28,6 48,14 28,22" />
        <path d="M8 14 V38 L28 46 L48 38 V14" />
        <line x1="28" y1="22" x2="28" y2="46" />
        <path d="M8 14 L0 8 L18 0 L28 6" />
      </g>
      <g transform="translate(492,48) rotate(8)">
        <rect x="6" y="0" width="52" height="36" rx="4" />
        <polyline points="34,0 28,16 38,20 31,36" />
        <path d="M0 36 H64 L58 46 H6 Z" />
      </g>
      <g transform="translate(476,158) rotate(-8)">
        <rect x="0" y="0" width="38" height="62" rx="4" />
        <line x1="8" y1="12" x2="30" y2="12" />
        <line x1="8" y1="20" x2="30" y2="20" />
        <circle cx="19" cy="46" r="5" />
      </g>
      <g transform="translate(546,192) rotate(12)">
        <rect x="0" y="0" width="66" height="28" rx="4" />
        <line x1="10" y1="9" x2="15" y2="9" />
        <line x1="22" y1="9" x2="27" y2="9" />
        <line x1="34" y1="9" x2="39" y2="9" />
        <line x1="46" y1="9" x2="51" y2="9" />
        <line x1="10" y1="18" x2="15" y2="18" />
        <line x1="22" y1="18" x2="42" y2="18" />
        <line x1="48" y1="18" x2="56" y2="18" />
      </g>
      <g transform="translate(514,262) rotate(14)">
        <rect x="0" y="14" width="28" height="42" rx="14" />
        <line x1="14" y1="14" x2="14" y2="28" />
        <path d="M14 14 C14 4 28 4 30 0" />
      </g>
    </svg>
  );
}

function OfficePickupScene() {
  return (
    <div className="relative w-full h-full min-h-[260px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#DCEBFF] via-[#EEF5FF] to-[#E5ECF4] border border-amber-200/80 shadow-lg">
      <svg viewBox="0 0 560 360" className="w-full h-full block object-cover" aria-label="Scrapflow yellow pickup van collecting office scrap at a corporate building">
        <ellipse cx="95" cy="52" rx="48" ry="16" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="445" cy="40" rx="58" ry="18" fill="#FFFFFF" opacity="0.6" />
        <rect x="30" y="120" width="60" height="120" rx="3" fill="#CBD5E1" opacity="0.7" />
        <rect x="110" y="95" width="75" height="145" rx="3" fill="#B8C8DC" opacity="0.65" />
        <g>
          <rect x="200" y="54" width="320" height="190" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <polygon points="190,54 360,34 530,54" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={222 + col * 58}
                y={74 + row * 48}
                width="42"
                height="32"
                rx="2"
                fill={row === 0 ? '#93C5FD' : '#BFDBFE'}
                stroke="#64748B"
                strokeWidth="1.2"
              />
            ))
          )}
          <rect x="332" y="206" width="58" height="38" fill="#64748B" />
          <line x1="361" y1="206" x2="361" y2="244" stroke="#E2E8F0" strokeWidth="2" />
        </g>
        <rect x="0" y="242" width="560" height="118" fill="#CBD5E1" />
        <rect x="0" y="256" width="560" height="104" fill="#64748B" opacity="0.35" />
        <rect x="0" y="242" width="560" height="14" fill="#86EFAC" opacity="0.65" />
        <g transform="translate(88,162)">
          <rect x="0" y="0" width="150" height="96" rx="8" fill="#F1F5F9" stroke="#334155" strokeWidth="2.5" />
          <circle cx="72" cy="48" r="24" fill="#FEF9C3" stroke="#FFCA20" strokeWidth="2.5" />
          <text x="72" y="56" textAnchor="middle" fill="#CA8A04" fontSize="24" fontWeight="900">
            ♻
          </text>
          <path d="M148 16 H198 L228 54 V96 H148 Z" fill="#FFCA20" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="164,26 196,26 216,52 164,52" fill="#93C5FD" stroke="#334155" strokeWidth="2" />
          <rect x="218" y="72" width="14" height="16" rx="3" fill="#334155" />
          <rect x="216" y="60" width="10" height="8" rx="2" fill="#FEF08A" />
          <circle cx="46" cy="96" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="46" cy="96" r="9" fill="#CBD5E1" />
          <circle cx="192" cy="96" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="192" cy="96" r="9" fill="#CBD5E1" />
        </g>
        <g transform="translate(86,232)">
          <rect x="0" y="0" width="44" height="58" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <rect x="-3" y="-6" width="50" height="8" rx="3" fill="#15803D" />
          <text x="22" y="34" textAnchor="middle" fill="#DCFCE7" fontSize="18" fontWeight="900">
            ♻
          </text>
        </g>
        <g transform="translate(136,244)">
          <rect x="0" y="0" width="38" height="46" rx="4" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="-2" y="-5" width="42" height="7" rx="2" fill="#1D4ED8" />
        </g>
        <g transform="translate(46,198)">
          <circle cx="18" cy="14" r="10" fill="#FDE68A" stroke="#334155" strokeWidth="2" />
          <path d="M8 12 C10 2, 26 2, 28 12 Z" fill="#FFCA20" stroke="#334155" strokeWidth="1.5" />
          <rect x="8" y="25" width="20" height="34" rx="6" fill="#2563EB" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="14" y="32" width="26" height="20" rx="2" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <line x1="12" y1="59" x2="12" y2="88" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <line x1="24" y1="59" x2="24" y2="88" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g transform="translate(174,198)">
          <circle cx="18" cy="14" r="10" fill="#FDE68A" stroke="#334155" strokeWidth="2" />
          <path d="M8 12 C10 2, 26 2, 28 12 Z" fill="#FFCA20" stroke="#334155" strokeWidth="1.5" />
          <rect x="8" y="25" width="20" height="34" rx="6" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
          <rect x="2" y="34" width="14" height="18" rx="1.5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <line x1="12" y1="59" x2="12" y2="88" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <line x1="24" y1="59" x2="24" y2="88" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </g>
        <rect x="128" y="274" width="32" height="22" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
        <line x1="128" y1="281" x2="160" y2="281" stroke="#FEF3C7" strokeWidth="1.5" />
      </svg>
    </div>
  );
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
            className={`sf-social-one-by-one inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-extrabold text-xs transition-all duration-300 ${variant === 'dark'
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
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Office booking scrap cartoon">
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
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Delivery partner picking up office waste cartoon">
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
    <svg viewBox="0 0 120 96" className="h-24 w-28 shrink-0" aria-label="Settlement mascot cartoon">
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

function TopToDownWasteScrollSection() {
  const sectionRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = Math.max(1, el.offsetHeight - vh * 0.65);
      const raw = (-rect.top + vh * 0.25) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollRatio(clamped);
      const idx = Math.min(SCROLL_STAGES.length - 1, Math.floor(clamped * SCROLL_STAGES.length));
      setActiveStage(idx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const current = SCROLL_STAGES[activeStage];

  return (
    <section
      ref={sectionRef}
      id="top-down-waste-flow"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          {SCROLL_STAGES.map((item, idx) => {
            const active = idx === activeStage;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${active
                    ? 'bg-[#FFF9E6] border-amber-400 shadow-xs'
                    : 'bg-[#FFFDF5] border-amber-200/80 hover:border-amber-300'
                  }`}
              >
                <div className="flex items-center justify-between text-xs font-black text-[#D97706]">
                  <span>{item.code}</span>
                  <span>{item.label}</span>
                </div>
                <div className="text-sm sm:text-base font-black text-neutral-900 mt-1">
                  {item.title}
                </div>
                {active && (
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {item.detail}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 border border-amber-400/30 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-mono text-[#FFCA20] mb-4">
              <span>SCRAPFLOW // BOOK → VAN → OTP → PICKUP</span>
              <span>{current.code} / 04</span>
            </div>

            <svg
              viewBox="0 0 480 260"
              className="w-full h-60 sm:h-68 block"
              aria-label="Human books scrap, scroll down van arrives, OTP verification, and pickup hub"
            >
              <g transform="translate(26, 14)" opacity={activeStage === 0 ? 1 : 0.7}>
                <circle cx="34" cy="24" r="14" fill="#FDE68A" stroke="#FFCA20" strokeWidth="2" />
                <path d="M20 21 C22 8, 46 8, 48 21 Z" fill="#183B6B" />
                <circle cx="29" cy="24" r="1.8" fill="#0F172A" />
                <circle cx="39" cy="24" r="1.8" fill="#0F172A" />
                <path d="M30 29 Q34 33 38 29" fill="none" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M16 54 C16 42, 52 42, 52 54 Z" fill="#2563EB" />
                <rect x="58" y="20" width="54" height="26" rx="6" fill="#1E293B" stroke="#FFCA20" strokeWidth="1.6" />
                <text x="85" y="36" textAnchor="middle" fill="#FFCA20" fontSize="10" fontWeight="900">
                  BOOKED ✓
                </text>
              </g>

              <line x1="60" y1="68" x2="60" y2="232" stroke="#334155" strokeWidth="3" strokeDasharray="5 5" />
              <line
                x1="60"
                y1="68"
                x2="60"
                y2={68 + scrollRatio * 164}
                stroke="#FFCA20"
                strokeWidth="4"
                strokeLinecap="round"
              />

              <g
                style={{
                  transform: `translate(22px, ${56 + scrollRatio * 124}px)`,
                  transition: 'transform 200ms ease-out',
                }}
              >
                <rect x="0" y="14" width="68" height="32" rx="5" fill="#FFCA20" stroke="#0F172A" strokeWidth="1.8" />
                <path d="M68 23 H88 L98 35 V46 H68 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
                <polygon points="73,27 86,27 93,35 73,35" fill="#0F172A" />
                <text x="34" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="900">
                  SCRAP VAN
                </text>
                <circle cx="18" cy="50" r="7" fill="#0F172A" stroke="#FFFDF7" strokeWidth="1.5" />
                <circle cx="82" cy="50" r="7" fill="#0F172A" stroke="#FFFDF7" strokeWidth="1.5" />
              </g>

              <g transform="translate(155, 22)" opacity={activeStage >= 1 ? 1 : 0.45}>
                <rect
                  x="0"
                  y="0"
                  width="295"
                  height="92"
                  rx="14"
                  fill="#1E293B"
                  stroke={activeStage === 1 || activeStage === 2 ? '#FFCA20' : '#475569'}
                  strokeWidth={activeStage === 1 || activeStage === 2 ? '2.2' : '1.4'}
                />
                <circle cx="38" cy="46" r="16" fill="#FDE68A" stroke="#FFCA20" strokeWidth="1.8" />
                <path d="M22 42 C24 28, 52 28, 54 42 Z" fill="#16A34A" />
                <circle cx="33" cy="46" r="1.7" fill="#0F172A" />
                <circle cx="43" cy="46" r="1.7" fill="#0F172A" />
                <path d="M34 51 Q38 55 42 51" fill="none" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />

                <text x="68" y="32" fill="#FFCA20" fontSize="11" fontWeight="900">
                  VAN ARRIVED · OTP VERIFY
                </text>
                <rect x="68" y="40" width="76" height="24" rx="5" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
                <text x="106" y="56" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="900">
                  OTP: 4829 ✓
                </text>
                <text x="156" y="55" fill="#CBD5E1" fontSize="10" fontWeight="700">
                  Weight &amp; Pickup Confirmed
                </text>
              </g>

              <g transform="translate(155, 134)" opacity={activeStage >= 2 ? 1 : 0.5}>
                <rect
                  x="0"
                  y="0"
                  width="295"
                  height="102"
                  rx="14"
                  fill="#1E293B"
                  stroke={activeStage === 3 ? '#22C55E' : '#475569'}
                  strokeWidth={activeStage === 3 ? '2.2' : '1.4'}
                />
                <circle cx="38" cy="46" r="16" fill="#FDE68A" stroke="#FFCA20" strokeWidth="1.8" />
                <path d="M22 42 C24 28, 52 28, 54 42 Z" fill="#FFCA20" />
                <circle cx="33" cy="46" r="1.7" fill="#0F172A" />
                <circle cx="43" cy="46" r="1.7" fill="#0F172A" />
                <path d="M34 51 Q38 55 42 51" fill="none" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />

                <rect x="68" y="34" width="54" height="32" rx="4" fill="#0F172A" stroke="#FFCA20" strokeWidth="1.6" />
                <polygon points="64,34 95,18 126,34" fill="#FFCA20" />
                <circle cx="144" cy="50" r="14" fill="#22C55E" />
                <text x="144" y="54" textAnchor="middle" fill="#052E16" fontSize="13" fontWeight="900">
                  ♻
                </text>

                <text x="168" y="36" fill="#34D399" fontSize="11" fontWeight="900">
                  PICKUP → HUB
                </text>
                <text x="168" y="54" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  Scrap Loaded &amp; Sorted
                </text>
                <text x="168" y="72" fill="#CBD5E1" fontSize="10" fontWeight="600">
                  Scroll: {Math.round(scrollRatio * 100)}%
                </text>
              </g>
            </svg>

            <div className="mt-4 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#FFCA20] transition-all duration-150"
                style={{ width: `${Math.round(scrollRatio * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage({ onNavigateToLogin }) {
  const [showOpeningIntro, setShowOpeningIntro] = useState(true);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);
  const [selectedWasteId, setSelectedWasteId] = useState('a4-paper-docs');
  const [customWasteName, setCustomWasteName] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [ratePerUnit, setRatePerUnit] = useState('14');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [bookingCategory, setBookingCategory] = useState('A4 Papers & Documents');
  const [bookingWeight, setBookingWeight] = useState('25 kg');
  const [bookingLocation, setBookingLocation] = useState('');
  const [bookingSlot, setBookingSlot] = useState('Twice-a-Week Fixed Schedule');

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

  const quickBookingWhatsAppMessage = `Hi SCRAPFLOW (Sunbrook Private Limited), we want to set up office scrap collection.\n• Category: ${bookingCategory}\n• Approx Qty: ${bookingWeight || 'Not specified'}\n• Schedule: ${bookingSlot}\n• Office / Area: ${bookingLocation.trim() || 'Will share office location'}`;

  const calculatorWhatsAppMessage = `Hi SCRAPFLOW, I estimated office scrap value:\n• Material: ${displayWasteLabel}\n• Quantity: ${parsedQty} ${activeWaste.unit}\n• Rate: ₹${parsedRate}/${activeWaste.unit}\n• Estimated Total: ₹${estimatedValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}\nPlease help set up our office collection.`;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-neutral-900 flex flex-col font-sans overflow-x-clip">
      <style>{`
        @keyframes sfLinearMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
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
        .sf-yellow-banner-img {
          filter: brightness(1.04) contrast(1.04) saturate(1.22) sepia(0.24) hue-rotate(-10deg);
        }
      `}</style>

      {showOpeningIntro && (
        <ScrapflowOpeningIntro onComplete={() => setShowOpeningIntro(false)} />
      )}

      {/* Mobile-Responsive Navbar */}
      <header className="sticky top-0 z-50 bg-[#FFFDF7]/95 backdrop-blur border-b border-amber-200/70">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
            <img
              src="/logo15.png"
              alt="Scrapflow — Under Sunbrook Private Limited"
              className="h-20 w-20 sm:h-15 sm:w-15 object-contain shrink-0 rounded-md"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            <span className="text-xs sm:text-base font-black tracking-tight text-neutral-600 leading-none truncate">
              SCRAP<span className="text-[#EAB308]">FLOW</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-700">
            <a href="#services" className="hover:text-black transition">IT Services</a>
            <a href="#why-scrapflow" className="hover:text-black transition">Why Us</a>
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

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowOpeningIntro(true)}
              className="hidden sm:inline-flex px-3 py-2 rounded-full bg-amber-100/80 hover:bg-amber-200/80 text-neutral-900 font-bold text-xs transition cursor-pointer"
              title="Replay opening intro"
            >
              Intro
            </button>
            <button
              type="button"
              onClick={() => setIsCalculatorOpen(true)}
              className="px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-extrabold text-[11px] sm:text-sm transition cursor-pointer shadow-xs whitespace-nowrap"
            >
              Value Your Waste
            </button>
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 font-bold text-[11px] sm:text-sm transition cursor-pointer whitespace-nowrap"
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Redesigned Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EB] to-[#FFFDF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 relative py-4 md:py-10 flex flex-col items-center text-center">
              <HeroScrapDoodles />

              <div className="relative z-10 flex flex-col items-center space-y-3.5 max-w-lg">
                <ScrapflowHexLogo className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-xs" />

                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-neutral-900 leading-none">
                  Scrapflow
                </h1>

                <p className="text-lg sm:text-xl font-bold text-neutral-800">
                  Turning scrap into value
                </p>

                <p className="text-sm sm:text-base font-medium text-neutral-700">
                  Your Office Scrap, Collected Twice a Week.
                </p>

                <div className="px-6 sm:px-7 py-2 rounded-full bg-[#F5B800] text-neutral-950 font-black text-xs sm:text-sm tracking-[0.14em] uppercase shadow-xs">
                  COLLECT · SORT · RECYCLE
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-bold text-neutral-800">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="text-emerald-700 text-base">⚖</span> Exact weight
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="text-emerald-700 text-base">🧾</span> Proper bill
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    Zero Follow-Ups Needed
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3 w-full">
                  <a
                    href={buildWhatsAppUrl('Hi SCRAPFLOW, we want to set up twice-a-week scrap collection for our IT/corporate office.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm sm:text-base inline-flex items-center justify-center gap-2 transition shadow-md whitespace-nowrap"
                  >
                    <ChatBubbleIcon className="w-4 h-4" />
                    <span>Chat: {WHATSAPP_DISPLAY}</span>
                  </a>
                  <button
                    type="button"
                    onClick={onNavigateToLogin}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0F172A] hover:bg-neutral-800 text-white font-black text-sm sm:text-base inline-flex items-center justify-center gap-2 transition shadow-md cursor-pointer whitespace-nowrap"
                  >
                    <span>Open Dashboard →</span>
                  </button>
                </div>

                <p className="text-[11px] sm:text-xs font-medium text-neutral-500 pt-1">
                  Under Sunbrook Private Limited • Reliable · Scheduled · Hassle-Free
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 relative pb-16 sm:pb-8 lg:pb-0">
              <OfficePickupScene />

              <div className="sm:absolute sm:right-2 lg:-right-2 sm:bottom-4 lg:bottom-6 mt-4 sm:mt-0 w-full sm:w-72 rounded-2xl bg-white/95 backdrop-blur border border-amber-200 shadow-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-amber-100">
                  <span className="text-base">📅</span>
                  <h2 className="text-sm font-black text-neutral-900">Office Scrap Schedule</h2>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">
                      Primary Scrap:
                    </label>
                    <select
                      value={bookingCategory}
                      onChange={(e) => setBookingCategory(e.target.value)}
                      className="w-full rounded-lg border border-amber-200 bg-[#FFFDF7] px-2.5 py-1.5 text-xs font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                    >
                      {WASTE_CATALOG.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">
                        Approx Volume:
                      </label>
                      <input
                        type="text"
                        value={bookingWeight}
                        onChange={(e) => setBookingWeight(e.target.value)}
                        placeholder="25 kg"
                        className="w-full rounded-lg border border-amber-200 bg-[#FFFDF7] px-2.5 py-1.5 text-xs font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-0.5">
                        Schedule:
                      </label>
                      <select
                        value={bookingSlot}
                        onChange={(e) => setBookingSlot(e.target.value)}
                        className="w-full rounded-lg border border-amber-200 bg-[#FFFDF7] px-2 py-1.5 text-xs font-bold text-neutral-900 focus:outline-none focus:border-neutral-900"
                      >
                        <option value="Twice-a-Week Fixed Schedule">Twice-a-Week</option>
                        <option value="Morning Shift (8 AM – 12 PM)">Morning</option>
                        <option value="Afternoon Shift (12 PM – 4 PM)">Afternoon</option>
                        <option value="Evening Shift (4 PM – 8 PM)">Evening</option>
                      </select>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(quickBookingWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-xs transition shadow-xs flex items-center justify-center gap-1.5"
                >
                  <ChatBubbleIcon className="w-3.5 h-3.5" />
                  <span>Chat with Us</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Continuous Linear Status Strip */}
        <div className="border-y border-amber-200 bg-[#FFFDF2] text-neutral-900 py-3.5 overflow-hidden">
          <div className="sf-linear-marquee items-center gap-8 text-xs font-extrabold uppercase tracking-wider">
            {[...LINEAR_STREAM_ITEMS, ...LINEAR_STREAM_ITEMS].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-[#F5B800]"></span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* What We Collect for IT Companies & Corporate Offices */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-xs font-black uppercase tracking-wider mb-3">
              Office Scrap Collection
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">
              What We Collect
            </h2>
            <div className="w-16 h-1.5 bg-[#FFCA20] mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IT_COLLECTION_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-3xl bg-[#FFFDF5] hover:bg-[#FFF3C4] border border-amber-200/80 transition flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <h3 className="text-base font-black text-neutral-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#0b2b4a] via-[#134a7c] to-[#1a6fb5] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg">
            <div className="flex items-start sm:items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-emerald-400/20 border border-emerald-300/30 flex items-center justify-center text-2xl shrink-0">
                🗓️
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  Twice-a-Week Collection — Fixed Schedule
                </h3>
                <p className="text-sm text-blue-100/90 mt-1 max-w-2xl leading-relaxed">
                  We show up on the same two days, every week. Your facilities team doesn&apos;t need to track us, call us, or follow up. We handle it — reliably.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl('Hi SCRAPFLOW, we want to book our twice-a-week fixed office scrap collection schedule.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-xs sm:text-sm whitespace-nowrap transition shadow-md"
            >
              Schedule via Chat →
            </a>
          </div>

          <div id="why-scrapflow" className="pt-4">
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-black text-neutral-900">
                Why Companies Choose Scrapflow
              </h3>
              <div className="w-14 h-1.5 bg-[#FFCA20] mt-2.5 rounded-full"></div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {IT_WHY_STATS.map((stat) => (
                <div
                  key={stat.lbl}
                  className="rounded-2xl bg-[#FFFDF5] border border-amber-200/80 p-6 text-center shadow-2xs"
                >
                  <div className="text-3xl font-black text-[#00875a] mb-1.5">{stat.num}</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-700 leading-snug">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Yellowish ScrapFlow Banner Section with /banner.png */}
        <section id="workflow" className="w-full bg-gradient-to-r from-[#FDE047] via-[#FFCA20] to-[#FACC15] text-neutral-900 py-14 md:py-16 border-y border-amber-400/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-[#FFFDF2] border-2 border-amber-400/80 shadow-xl">
                <img
                  src="/banner1.jpeg"
                  alt="Scrapflow pickup partner and waste collection truck"
                  className="w-full h-56 sm:h-64 md:h-72 object-cover sf-yellow-banner-img block"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FFCA20]/25 via-transparent to-[#FDE047]/20 mix-blend-multiply" />
              </div>
            </div>

            <div className="md:col-span-6 space-y-5">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white/85 text-neutral-900 text-xs font-black uppercase tracking-wider mb-2">
                  Reliable • Scheduled • Hassle-Free
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-950">
                  Ready for Hassle-Free Office Scrap Collection?
                </h2>
                <div className="w-20 h-1.5 bg-neutral-950 mt-3 rounded-full"></div>
              </div>

              <p className="text-base md:text-lg text-neutral-900/90 max-w-xl leading-relaxed font-medium">
                Chat with us to set up your office&apos;s twice-a-week collection schedule or manage pickups through the Scrapflow dashboard.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl('Hi SCRAPFLOW, we would like to set up our office scrap collection schedule.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-950 border border-neutral-900/20 font-bold text-sm md:text-base transition shadow-md"
                >
                  Chat: {WHATSAPP_DISPLAY}
                </a>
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

        {/* Top-to-Down Scroll Stage Animation */}
        <TopToDownWasteScrollSection />

        {/* FAQ Section */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#FFCA20]/40 text-neutral-900 text-xs font-black uppercase tracking-wider mb-3">
              Help Center
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">
              Frequently Asked Questions
            </h2>
            <p className="text-sm md:text-base text-neutral-600 mt-3 max-w-xl mx-auto">
              Everything IT teams and facilities managers need to know about twice-a-week collection, weighing, pricing, and recycling with Scrapflow.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition ${isOpen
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
                      className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 font-black text-sm transition ${isOpen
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
                <h3 className="text-lg sm:text-xl font-black">Ready to set up office collection?</h3>
                <p className="text-xs sm:text-sm text-amber-100 mt-1">
                  Chat: <strong>{WHATSAPP_DISPLAY}</strong> • Email:{' '}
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
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('SCRAPFLOW IT / Corporate Office Pickup Inquiry')}`}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-950 font-black text-xs sm:text-sm text-center transition whitespace-nowrap"
                >
                  Email Us
                </a>
                <a
                  href={buildWhatsAppUrl('Hi SCRAPFLOW support, we want to schedule office scrap collection.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-950 font-black text-xs sm:text-sm text-center transition whitespace-nowrap"
                >
                  Chat Support →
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
            <div>
              <span className="font-black text-neutral-900">
                SCRAP<span className="text-[#EAB308]">FLOW</span>
              </span>{' '}
              <span className="text-xs font-semibold text-neutral-500">
                · A service by Sunbrook Private Limited
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl('Hi SCRAPFLOW, I want to contact customer support.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-amber-700 hover:text-amber-800 transition"
              >
                Chat: {WHATSAPP_DISPLAY}
              </a>
              <span className="text-neutral-300">|</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-bold text-neutral-800 hover:text-[#D97706] transition"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              RELIABLE · SCHEDULED · HASSLE-FREE
            </span>
          </div>

          <div className="pt-4 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-bold text-[#D97706] uppercase tracking-wider">
              Social Channels
            </span>
            <YellowSocialIconsSequence variant="light" />
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <a
        href={buildWhatsAppUrl('Hi SCRAPFLOW, we want to book office scrap collection.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us"
        className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-full bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 transition"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-900 animate-pulse"></span>
        Chat • 93603 80276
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
                  Estimate office pickup payout by material, quantity, and rate. Final settlement is verified at pickup.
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
                    placeholder="e.g. Mixed Office Scrap"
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
                className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#FFCA20] hover:bg-[#f5be0f] text-neutral-900 font-black text-sm text-center transition"
              >
                Send via Chat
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
                  How Scrapflow Works for Offices
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Fixed twice-a-week office pickups, verified handoffs, and Scrapflow Hub recycling.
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
                    STEP 01 • FIXED SCHEDULE
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">Set Your Twice-a-Week Days</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Lock in two fixed pickup days every week for A4 papers, cartons, e-waste, and general office scrap.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFFDF2] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotPickupCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#183B6B] text-white text-[11px] font-black">
                    STEP 02 • ZERO FOLLOW-UPS
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">On-Time Office Collection</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Our team arrives on schedule without your facilities team needing to chase calls or coordinate every time.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#FFF9E6] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                <MascotHubCartoon />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-black">
                    STEP 03 • SCRAPFLOW HUB
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">Sorted &amp; Recycled Responsibly</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Collected materials are weighed, logged, and routed to recycling channels under Sunbrook Private Limited.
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
                  Every office pickup is protected with OTP verification, clear settlement, and verified staff.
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
                    02 • TRANSPARENT PAYOUTS
                  </span>
                  <h3 className="text-lg font-black text-neutral-900">
                    Clear Rates &amp; Verified Settlement
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Get clear rate calculation by weight or unit upon pickup verification—no hidden deductions or confusion.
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
                    All collection personnel are onboarded under verified profiles with LiveSync status tracking and complete activity logs.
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