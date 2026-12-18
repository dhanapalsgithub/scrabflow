import { useState, useEffect } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  Leaf,
  Truck,
  Building2,
  ShieldCheck,
  FileText,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  Home,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api, formatApiError } from "@/lib/api";
import { ROLE_LABELS } from "@/lib/menu";
import { inputCls } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const HIGHLIGHTS = [
  { icon: Leaf, text: "Sell household & industrial scrap at transparent rates" },
  { icon: Truck, text: "Live pickup tracking synced across every role" },
  { icon: Building2, text: "Zone-level routing, compliance & ESG reporting" },
];

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ role: "public", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [detectingRole, setDetectingRole] = useState(false);
  const [roleAutoDetected, setRoleAutoDetected] = useState(false);
  const [welcomeScreen, setWelcomeScreen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const goHome = () => navigate("/");

  useEffect(() => {
    const email = form.email.trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      setRoleAutoDetected(false);
      return;
    }

    const timer = setTimeout(async () => {
      setDetectingRole(true);
      try {
        const res = await api.get(`/auth/lookup-role`, { params: { email } });
        if (res?.data?.role && ROLE_LABELS[res.data.role]) {
          setForm((prev) => ({ ...prev, role: res.data.role }));
          setRoleAutoDetected(true);
        } else {
          setRoleAutoDetected(false);
        }
      } catch {
        if (email.endsWith(".gov.in") || email.includes("municipal")) {
          setForm((prev) => ({ ...prev, role: "municipal" }));
          setRoleAutoDetected(true);
        } else if (email.startsWith("admin@")) {
          setForm((prev) => ({ ...prev, role: "admin" }));
          setRoleAutoDetected(true);
        } else {
          setRoleAutoDetected(false);
        }
      } finally {
        setDetectingRole(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [form.email]);

  if (user && !welcomeScreen) return <Navigate to="/dashboard/overview" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(form.email.trim(), form.password, form.role);
      setWelcomeScreen(true);
      setTimeout(() => {
        navigate("/dashboard/overview");
      }, 5200);
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = () => {
    window.location.href = `/api/auth/google?role=${form.role}`;
  };

  if (welcomeScreen) {
    return (
      <div
        data-testid="welcome-splash"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#183B6B] px-6 text-center"
      >
        <div className="pointer-events-none absolute h-96 w-96 animate-pulse rounded-full bg-[#FFCA20]/20 blur-3xl" />

        <div className="relative flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
          <button
            type="button"
            onClick={goHome}
            title="Go to Home"
            className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl bg-[#FFCA20] p-2 shadow-xl transition hover:scale-105 cursor-pointer"
          >
            <img
              src="/logo11.png"
              alt="SCRAPFLOW Logo"
              className="h-full w-full object-contain"
            />
          </button>

          <h1 className="mt-8 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Welcome to SCRAP<span className="text-[#FFCA20]">FLOW</span>
          </h1>
          <p className="mt-3 text-sm font-medium text-blue-100/85 sm:text-base">
            Setting up your ScrapFlow workspace...
          </p>

          <div className="mt-8 flex items-center gap-2 text-[#FFCA20]">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest">
              Loading Dashboard
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative grid min-h-screen overflow-x-clip lg:grid-cols-2">
      <style>{`
        @keyframes scrapflowFloatSlow {
          0%, 100% { transform: translate3d(0px, 0px, 0px) scale(1); }
          50% { transform: translate3d(16px, -20px, 0px) scale(1.05); }
        }
        @keyframes scrapflowFloatReverse {
          0%, 100% { transform: translate3d(0px, 0px, 0px) scale(1); }
          50% { transform: translate3d(-14px, 16px, 0px) scale(1.04); }
        }
        @keyframes scrapflowSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes scrapflowDashMove {
          to { stroke-dashoffset: -48; }
        }
        @keyframes scrapflowBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes scrapflowFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .sf-float-slow {
          animation: scrapflowFloatSlow 8s ease-in-out infinite;
        }
        .sf-float-reverse {
          animation: scrapflowFloatReverse 10s ease-in-out infinite;
        }
        .sf-spin-slow {
          transform-origin: center;
          animation: scrapflowSpinSlow 24s linear infinite;
        }
        .sf-dash-move {
          animation: scrapflowDashMove 2.2s linear infinite;
        }
        .sf-bob {
          animation: scrapflowBob 3.4s ease-in-out infinite;
        }
        .sf-fade-up {
          animation: scrapflowFadeUp 0.65s ease-out both;
        }
      `}</style>

      {/* Left Deep-Navy Banner Panel with Motion Picture & S-Curve Divider */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#183B6B] via-[#132F56] to-[#0D213D] p-12 pr-24 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Ambient Orbs */}
        <div className="sf-float-slow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#FFCA20]/20 blur-3xl" />
        <div className="sf-float-reverse pointer-events-none absolute bottom-12 -left-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />

        {/* True S-Shape Curve Divider Along Right Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-24 text-[#FFFDF7]"
        >
          <path
            d="M140,0 L140,900 L68,900 C18,690 124,575 72,450 C20,325 126,210 68,0 Z"
            fill="currentColor"
          />
          <path
            d="M68,900 C18,690 124,575 72,450 C20,325 126,210 68,0"
            fill="none"
            stroke="#FFCA20"
            strokeWidth="3"
            strokeOpacity="0.55"
          />
        </svg>

        {/* Top Header + Home Button */}
        {/* <div className="sf-fade-up relative z-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goHome}
            data-testid="aside-logo-home-btn"
            className="flex items-center gap-3.5 text-left transition hover:opacity-90 cursor-pointer"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFCA20] p-1.5 shadow-md transition-transform duration-300 hover:rotate-6">
              <img src="/logo11.png" alt="SCRAPFLOW Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white">
                SCRAP<span className="text-[#FFCA20]">FLOW</span>
              </span>
              <p className="text-xs font-semibold text-blue-200">
                Powered by ReLoop • Circular Waste Operations
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={goHome}
            data-testid="aside-home-btn"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-[#FFCA20] hover:text-neutral-900 cursor-pointer"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </button>
        </div> */}

        {/* Center Headline + Animated Motion Picture Scene */}
        <div className="sf-fade-up relative z-10 my-6 max-w-lg" style={{ animationDelay: "120ms" }}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFCA20]">
            Circular waste operations
          </p>
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white xl:text-4xl">
            Every kilo of scrap, tracked from doorstep to hub.
          </h1>
          <div className="mt-2.5 h-1 w-20 rounded-full bg-[#FFCA20]" />

          {/* Animated Motion Picture (Circular Route & Live Loop Scene) */}
          <div className="mt-6 rounded-3xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md shadow-lg">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-blue-200/80 mb-2">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFCA20] animate-ping" />
                Live Loop Motion
              </span>
              <span className="text-[#FFCA20]">Doorstep → Hub → Recycle</span>
            </div>

            <div className="relative flex items-center justify-center py-1">
              <svg
                viewBox="0 0 360 150"
                className="w-full h-36 overflow-visible"
                aria-label="Animated scrap pickup and recycling loop"
              >
                {/* Outer Rotating Loop Ring */}
                <g className="sf-spin-slow">
                  <circle
                    cx="180"
                    cy="75"
                    r="56"
                    fill="none"
                    stroke="rgba(255, 202, 32, 0.25)"
                    strokeWidth="2"
                    strokeDasharray="10 8"
                  />
                </g>

                {/* Route Track Line with Animated Flow */}
                <path
                  d="M 42 108 C 110 30, 250 120, 318 42"
                  fill="none"
                  stroke="rgba(147, 197, 253, 0.35)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 42 108 C 110 30, 250 120, 318 42"
                  fill="none"
                  stroke="#FFCA20"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="8 16"
                  className="sf-dash-move"
                />

                {/* Node 1: Pickup Request */}
                <g className="sf-bob">
                  <circle cx="42" cy="108" r="18" fill="#0F2747" stroke="#FFCA20" strokeWidth="2.5" />
                  <circle cx="42" cy="108" r="6" fill="#FFCA20" />
                  <text x="42" y="140" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontWeight="700">
                    Pickup
                  </text>
                </g>

                {/* Node 2: Verified Hub */}
                <g className="sf-bob" style={{ animationDelay: "0.7s" }}>
                  <circle cx="180" cy="75" r="22" fill="#FFCA20" />
                  <text x="180" y="79" textAnchor="middle" fill="#171717" fontSize="10" fontWeight="900">
                    LOOP
                  </text>
                  <text x="180" y="112" textAnchor="middle" fill="#FFCA20" fontSize="10" fontWeight="800">
                    LiveSync
                  </text>
                </g>

                {/* Node 3: Recycling Hub */}
                <g className="sf-bob" style={{ animationDelay: "1.4s" }}>
                  <circle cx="318" cy="42" r="18" fill="#0F2747" stroke="#34D399" strokeWidth="2.5" />
                  <circle cx="318" cy="42" r="6" fill="#34D399" />
                  <text x="318" y="74" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700">
                    Verified Hub
                  </text>
                </g>
              </svg>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, text }, idx) => (
              <li
                key={text}
                style={{ animationDelay: `${200 + idx * 80}ms` }}
                className="sf-fade-up group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-blue-100/90 transition duration-300 hover:translate-x-1 hover:border-[#FFCA20]/40 hover:bg-white/10"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#FFCA20] text-neutral-900 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium xl:text-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Links & Cities */}
        <div
          className="sf-fade-up relative z-10 flex flex-wrap items-center gap-4 text-xs font-medium text-blue-200/80"
          style={{ animationDelay: "360ms" }}
        >
          <span>Chennai · Madurai · Coimbatore</span>
          <span>·</span>
          <PolicyModal title="Terms of Use" icon={FileText}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Acceptance of Terms</h4>
              <p>
                By registering or using SCRAPFLOW (by ReLoop) for scrap collection, recycling, and waste management services, you agree to comply with Indian environmental regulations, Solid Waste Management Rules, and our operational guidelines.
              </p>
              <h4 className="font-bold text-slate-900">2. User Responsibilities</h4>
              <p>
                Users must ensure that scrap materials provided for pickup are legally owned, free from hazardous biomedical or explosive contamination, and properly segregated as per municipal norms.
              </p>
              <h4 className="font-bold text-slate-900">3. Pricing &amp; Settlements</h4>
              <p>
                Scrap rates are updated dynamically based on market benchmarks. Payments and service fee settlements are executed securely via cash, UPI, or Razorpay gateways upon weight verification.
              </p>
            </div>
          </PolicyModal>
          <PolicyModal title="Privacy Policy" icon={ShieldCheck}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Data Collection</h4>
              <p>
                We collect necessary contact information, addresses, and KYC documents (for delivery partners) strictly to facilitate verified scrap logistics and regulatory compliance.
              </p>
              <h4 className="font-bold text-slate-900">2. Data Security</h4>
              <p>
                All personal and transactional records are encrypted in transit and at rest. We do not sell or share user data with third-party marketers.
              </p>
              <h4 className="font-bold text-slate-900">3. Compliance</h4>
              <p>
                Our data handling adheres to the Information Technology Act and applicable data protection frameworks in India.
              </p>
            </div>
          </PolicyModal>
          <PolicyModal title="Return & Cancellation Policy" icon={RotateCcw}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Order Cancellation</h4>
              <p>
                Customers may cancel pickup requests free of charge while the order status is in &apos;Pending&apos; or &apos;Accepted&apos; state prior to partner dispatch.
              </p>
              <h4 className="font-bold text-slate-900">2. Returns &amp; Disputes</h4>
              <p>
                Once scrap is weighed, collected, and marked &apos;Completed&apos;, returns or weight disputes must be raised within 24 hours through authorized delivery partners or zone supervisors.
              </p>
              <h4 className="font-bold text-slate-900">3. Refunds</h4>
              <p>
                Service fee refunds for cancelled or disputed orders are processed back to the original payment source within 5-7 business days.
              </p>
            </div>
          </PolicyModal>
        </div>
      </aside>

      {/* Right Login Card Panel */}
      <main className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF7] via-[#FFF9E6] to-neutral-50 px-5 py-12">
        <div className="mb-6 flex w-full max-w-md items-center justify-between">
          <button
            type="button"
            onClick={goHome}
            data-testid="login-home-btn"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-neutral-800 shadow-sm transition hover:border-[#FFCA20] hover:bg-[#FFF9E6] cursor-pointer"
          >
            <Home className="h-3.5 w-3.5 text-[#EAB308]" />
            Home
          </button>

          <button
            type="button"
            onClick={goHome}
            data-testid="card-header-logo-btn"
            className="inline-flex items-center gap-2 text-xs font-black tracking-tight text-neutral-700 hover:text-neutral-900 cursor-pointer lg:hidden"
          >
            <img src="/logo11.png" alt="SCRAPFLOW" className="h-5 w-5 object-contain" />
            <span>
              SCRAP<span className="text-[#EAB308]">FLOW</span>
            </span>
          </button>
        </div>

        <form
          onSubmit={submit}
          data-testid="login-form"
          className="sf-fade-up w-full max-w-md rounded-3xl border border-neutral-200/80 bg-white p-8 shadow-xl"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={goHome}
              data-testid="login-form-logo-btn"
              title="Back to Landing Page"
              className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#FFCA20] p-1.5 shadow-sm transition hover:scale-105 cursor-pointer"
            >
              <img src="/logo11.png" alt="SCRAPFLOW Logo" className="h-full w-full object-contain" />
            </button>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-neutral-900">
              Sign in to{" "}
              <button
                type="button"
                onClick={goHome}
                className="font-black tracking-tight text-neutral-900 hover:opacity-80 cursor-pointer"
              >
                SCRAP<span className="text-[#EAB308]">FLOW</span>
              </button>
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Enter your email and your role will be selected automatically.
            </p>
          </div>

          {error && (
            <div
              data-testid="login-error"
              className="mt-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <label className="mt-6 block text-xs font-bold uppercase tracking-wider text-neutral-500">
            Work Email
          </label>
          <Input
            data-testid="login-email-input"
            type="email"
            required
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.com"
            className={`${inputCls} mt-2`}
          />

          <div className="mt-4 flex items-center justify-between">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
              Role
            </label>
            {detectingRole && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-neutral-400">
                <Loader2 className="h-3 w-3 animate-spin" /> Detecting...
              </span>
            )}
            {!detectingRole && roleAutoDetected && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <CheckCircle2 className="h-3 w-3" /> Auto-selected
              </span>
            )}
          </div>
          <div className="mt-2">
            <UiSelect
              testId="login-role-select"
              value={form.role}
              onChange={(v) => {
                setForm({ ...form, role: v });
                setRoleAutoDetected(false);
              }}
              className="h-11"
              options={Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }))}
            />
          </div>

          <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-neutral-500">
            Password
          </label>
          <div className="relative mt-2">
            <Input
              data-testid="login-password-input"
              type={showPassword ? "text" : "password"}
              required
              value={form.password}
              onChange={set("password")}
              placeholder="••••••••"
              className={`${inputCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 focus:outline-none cursor-pointer"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <button
            data-testid="login-submit-btn"
            type="submit"
            disabled={busy}
            className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FFCA20] text-sm font-black text-neutral-900 shadow-sm transition hover:bg-[#f5be0f] disabled:opacity-60 cursor-pointer"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Sign in <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-200" />
            </div>
            <span className="relative bg-white px-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Or continue with
            </span>
          </div>

          {/* <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex h-11 w-full items-center justify-center gap-3 rounded-full border-2 border-neutral-900 bg-white text-sm font-bold text-neutral-900 transition hover:bg-neutral-900 hover:text-white cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.18v3.15C3.15 21.32 7.22 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.18C.43 8.12 0 9.81 0 12s.43 3.88 1.18 5.4l4.09-3.16z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.15 2.68 1.18 6.6l4.09 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            Sign in with Google
          </button> */}

          <p className="mt-6 text-center text-sm text-neutral-500">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-bold text-neutral-900 underline decoration-[#FFCA20] decoration-2 underline-offset-4 hover:text-[#EAB308]">
              Sign up
            </Link>
          </p>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-medium text-neutral-500 lg:hidden">
          <PolicyModal title="Terms of Use" icon={FileText}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Acceptance of Terms</h4>
              <p>
                By registering or using SCRAPFLOW (by sunbrook) for scrap collection, recycling, and waste management services, you agree to comply with Indian environmental regulations, Solid Waste Management Rules, and our operational guidelines.
              </p>
              <h4 className="font-bold text-slate-900">2. User Responsibilities</h4>
              <p>
                Users must ensure that scrap materials provided for pickup are legally owned, free from hazardous biomedical or explosive contamination, and properly segregated as per municipal norms.
              </p>
            </div>
          </PolicyModal>
          <PolicyModal title="Privacy Policy" icon={ShieldCheck}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Data Collection</h4>
              <p>
                We collect necessary contact information, addresses, and KYC documents (for delivery partners) strictly to facilitate verified scrap logistics and regulatory compliance.
              </p>
              <h4 className="font-bold text-slate-900">2. Data Security</h4>
              <p>
                All personal and transactional records are encrypted in transit and at rest. We do not sell or share user data with third-party marketers.
              </p>
            </div>
          </PolicyModal>
          <PolicyModal title="Return Policy" icon={RotateCcw}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Order Cancellation</h4>
              <p>
                Customers may cancel pickup requests free of charge while the order status is in &apos;Pending&apos; or &apos;Accepted&apos; state.
              </p>
              <h4 className="font-bold text-slate-900">2. Returns &amp; Disputes</h4>
              <p>
                Once scrap is weighed and marked &apos;Completed&apos;, returns or weight disputes must be raised within 24 hours.
              </p>
            </div>
          </PolicyModal>
        </div>
      </main>
    </div>
  );
}

function PolicyModal({ title, icon: Icon, children }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1 transition hover:text-[#FFCA20] hover:underline cursor-pointer"
        >
          <Icon className="h-3.5 w-3.5" /> {title}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-900">
            <Icon className="h-5 w-5 text-[#EAB308]" /> {title}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-2">{children}</div>
      </DialogContent>
    </Dialog>
  );
}