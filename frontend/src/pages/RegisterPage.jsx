import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Loader2, Leaf, Truck, Building2, TrendingUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api, formatApiError } from "@/lib/api";
import { ROLE_LABELS } from "@/lib/menu";
import { inputCls } from "@/lib/format";
import { Logo } from "@/components/reloop/Sidebar";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";

const HIGHLIGHTS = [
  { icon: Leaf, text: "Sell household & industrial scrap at transparent rates" },
  { icon: Truck, text: "Live pickup tracking synced across every role" },
  { icon: Building2, text: "Zone-level routing, compliance & ESG reporting" },
];

const LeftWasteCartoon = () => (
  <div className="my-6 rounded-2xl border border-amber-700/60 bg-amber-900/45 p-4 backdrop-blur-xs">
    <svg
      viewBox="0 0 420 138"
      className="h-32 w-full overflow-visible"
      role="img"
      aria-label="Cartoon animation showing waste moving linearly into the ScrapFlow bin and converting into a smiling rupee coin"
    >
      {/* Ground track */}
      <rect x="12" y="114" width="396" height="5" rx="2.5" fill="#78350F" opacity="0.75" />

      {/* Cartoon waste items moving linearly into the ScrapFlow bin */}
      <g className="scrapflow-left-waste-linear">
        {/* Scrap box */}
        <rect x="24" y="64" width="36" height="32" rx="6" fill="#FDE68A" stroke="#D97706" strokeWidth="2.3" />
        <path d="M24 64 L30 55 L54 55 L60 64 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
        <circle cx="36" cy="79" r="2.2" fill="#451A03" />
        <circle cx="48" cy="79" r="2.2" fill="#451A03" />
        <path d="M39 84 Q42 87 45 84" fill="none" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />

        {/* Scrap bottle */}
        <rect x="66" y="68" width="18" height="28" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.2" />
        <rect x="71" y="59" width="8" height="9" rx="2" fill="#FFCA20" stroke="#B45309" strokeWidth="1.8" />
      </g>

      {/* ScrapFlow Bin */}
      <g transform="translate(168, 40)">
        <rect x="8" y="18" width="68" height="56" rx="10" fill="#FFFDF7" stroke="#FFCA20" strokeWidth="3" />
        <rect x="2" y="10" width="80" height="10" rx="5" fill="#FFCA20" stroke="#92400E" strokeWidth="2" />
        <rect x="29" y="3" width="26" height="7" rx="3.5" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
        {/* Happy bin eyes & smile */}
        <circle cx="31" cy="40" r="3" fill="#451A03" />
        <circle cx="53" cy="40" r="3" fill="#451A03" />
        <path d="M34 48 Q42 56 50 48" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
        <text x="42" y="67" textAnchor="middle" fill="#92400E" fontSize="7" fontWeight="900">
          SCRAPFLOW
        </text>
      </g>

      {/* Smiling Rupee coin converting linearly out of ScrapFlow bin into money */}
      <g className="scrapflow-left-money-linear">
        <circle cx="272" cy="76" r="19" fill="#FFCA20" stroke="#92400E" strokeWidth="2.3" />
        {/* Smiling face inside rupee coin */}
        <circle cx="266" cy="72" r="2.2" fill="#451A03" />
        <circle cx="278" cy="72" r="2.2" fill="#451A03" />
        <path d="M266 78 Q272 84 278 78" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
        <text x="272" y="63" textAnchor="middle" fill="#451A03" fontSize="9.5" fontWeight="900">
          ₹
        </text>
      </g>

      {/* Money stack badge on right */}
      <g transform="translate(332, 44)">
        <rect x="4" y="16" width="64" height="38" rx="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        <rect x="0" y="10" width="64" height="38" rx="10" fill="#FFCA20" stroke="#92400E" strokeWidth="2" />
        <text x="32" y="27" textAnchor="middle" fill="#451A03" fontSize="11" fontWeight="900">
          ₹ EARNED
        </text>
        <path d="M25 35 Q32 41 39 35" fill="none" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

export default function RegisterPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    role: "public",
    email: "",
    password: "",
    phone: "",
    district: "Chennai",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard/overview" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await api.post("/register", form);
      localStorage.setItem("token", res.data.token);
      if (res.data.token) {
        window.location.href = "/dashboard/overview";
      }
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative grid min-h-screen overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <style>{`
        @keyframes scrapFlowLeftWasteMove {
          0% {
            transform: translateX(0px);
            opacity: 0.25;
          }
          12% {
            opacity: 1;
          }
          68% {
            transform: translateX(74px);
            opacity: 1;
          }
          82%, 100% {
            transform: translateX(88px);
            opacity: 0;
          }
        }
        @keyframes scrapFlowLeftMoneyMove {
          0%, 58% {
            transform: translateX(0px);
            opacity: 0;
          }
          70% {
            transform: translateX(0px);
            opacity: 1;
          }
          95% {
            transform: translateX(52px);
            opacity: 1;
          }
          100% {
            transform: translateX(60px);
            opacity: 0;
          }
        }
        @keyframes scrapFlowEarnUpDown {
          0%, 100% {
            transform: translateY(10px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .scrapflow-left-waste-linear {
          animation: scrapFlowLeftWasteMove 3.2s linear infinite;
        }
        .scrapflow-left-money-linear {
          animation: scrapFlowLeftMoneyMove 3.2s linear infinite;
        }
        .scrapflow-earn-linear {
          animation: scrapFlowEarnUpDown 2.2s linear infinite;
        }
      `}</style>

      <aside className="relative hidden overflow-hidden bg-amber-950 p-12 text-amber-50 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FFCA20]/20 blur-3xl" />
        <Logo />
        <div className="relative max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFCA20]">
            ScrapFlow circular waste operations
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
            Join ScrapFlow and turn your scrap into value sustainably.
          </h1>

          <LeftWasteCartoon />

          <ul className="mt-6 space-y-3.5">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-amber-100/90">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-amber-700/70 bg-amber-900/70 text-[#FFCA20]">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="font-mono text-xs text-amber-200/70">Chennai · Madurai · Coimbatore</p>

        {/* Curved edge transitioning from left dark-amber panel into right cream panel */}
        <svg
          viewBox="0 0 120 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-16 text-[#FFF9E6]"
        >
          <path d="M120 0 C 20 260, 20 740, 120 1000 L 120 1000 L 120 0 Z" fill="currentColor" />
        </svg>
      </aside>

      <main className="relative flex items-center justify-center bg-[#FFF9E6] px-5 py-12">
        {/* Right-side linear up & down earnings motion indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex fixed right-6 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-1.5"
        >
          <span className="h-24 w-0.5 rounded-full bg-amber-300/80" />
          <div className="scrapflow-earn-linear flex flex-col items-center rounded-2xl border border-amber-300 bg-[#FFFDF7] px-3 py-2.5 shadow-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFCA20] font-mono text-sm font-black text-amber-950">
              ₹
            </span>
            <span className="mt-1 inline-flex items-center gap-0.5 font-mono text-[10px] font-black text-emerald-700">
              <TrendingUp className="h-3 w-3" /> +EARN
            </span>
          </div>
          <span className="h-24 w-0.5 rounded-full bg-amber-300/80" />
        </div>

        <form
          onSubmit={submit}
          data-testid="register-form"
          className="rise relative z-20 w-full max-w-md rounded-2xl border border-amber-200 bg-[#FFFDF7] p-8 shadow-sm"
        >
          <div className="lg:hidden">
            <Logo dark={false} />
          </div>
          <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-amber-950 lg:mt-0">
            Create an account
          </h2>
          <p className="mt-1 text-sm text-amber-800/80">Sign up instantly for unrestricted access.</p>

          {error && (
            <div
              data-testid="register-error"
              className="mt-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
            Full Name
          </label>
          <Input
            data-testid="register-name-input"
            type="text"
            required
            value={form.name}
            onChange={set("name")}
            placeholder="John Doe"
            className={`${inputCls} mt-2 border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
            Role
          </label>
          <div className="mt-2">
            <UiSelect
              testId="register-role-select"
              value={form.role}
              onChange={(v) => setForm({ ...form, role: v })}
              className="h-11"
              options={Object.entries(ROLE_LABELS)
                .filter(([k]) => k !== "admin")
                .map(([value, label]) => ({ value, label }))}
            />
          </div>

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
            Work Email
          </label>
          <Input
            data-testid="register-email-input"
            type="email"
            required
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.com"
            className={`${inputCls} mt-2 border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
            Password
          </label>
          <Input
            data-testid="register-password-input"
            type="password"
            required
            value={form.password}
            onChange={set("password")}
            placeholder="••••••••"
            className={`${inputCls} mt-2 border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />

          <button
            data-testid="register-submit-btn"
            type="submit"
            disabled={busy}
            className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 text-sm font-black text-amber-950 transition-colors cursor-pointer disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Sign up <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <p className="mt-4 text-center text-sm text-amber-800/80">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-amber-950 underline decoration-amber-400 hover:text-amber-800">
              Sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}