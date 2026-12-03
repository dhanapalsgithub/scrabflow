import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Loader2, Leaf, Truck, Building2, ShieldCheck, FileText, RotateCcw } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { formatApiError } from "@/lib/api";
import { ROLE_LABELS } from "@/lib/menu";
import { inputCls } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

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
  const [welcomeScreen, setWelcomeScreen] = useState(false);

  // Only redirect immediately if user was already logged in and not showing the welcome splash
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

  if (welcomeScreen) {
    return (
      <div
        data-testid="welcome-splash"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 px-6 text-center"
      >
        <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl ">
            <img
              src="/logo11.png"
              alt="ReLoop Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Welcome to Re<span className="text-emerald-400">Loop</span>
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-400 sm:text-base">
            Setting up your workspace...
          </p>

          <div className="mt-8 flex items-center gap-2 text-emerald-400">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-mono text-xs uppercase tracking-widest">
              Loading Dashboard
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-slate-950 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl ">
            <img src="/logo11.png" alt="ReLoop Logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Re<span className="text-emerald-500">Loop</span>
            </span>
            <p className="text-xs font-medium text-emerald-400">Circular Waste Operations</p>
          </div>
        </div>
        <div className="relative max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Circular waste operations</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">Every kilo of scrap, tracked from doorstep to hub.</h1>
          <ul className="mt-10 space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-slate-300">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-emerald-400"><Icon className="h-4 w-4" /></span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
          <span>Chennai · Madurai · Coimbatore</span>
          <span>·</span>
          <PolicyModal title="Terms of Use" icon={FileText}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Acceptance of Terms</h4>
              <p>By registering or using ReLoop for scrap collection, recycling, and waste management services, you agree to comply with Indian environmental regulations, Solid Waste Management Rules, and our operational guidelines.</p>
              <h4 className="font-bold text-slate-900">2. User Responsibilities</h4>
              <p>Users must ensure that scrap materials provided for pickup are legally owned, free from hazardous biomedical or explosive contamination, and properly segregated as per municipal norms.</p>
              <h4 className="font-bold text-slate-900">3. Pricing & Settlements</h4>
              <p>Scrap rates are updated dynamically based on market benchmarks. Payments and service fee settlements are executed securely via cash, UPI, or Razorpay gateways upon weight verification.</p>
            </div>
          </PolicyModal>
          <PolicyModal title="Privacy Policy" icon={ShieldCheck}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Data Collection</h4>
              <p>We collect necessary contact information, addresses, and KYC documents (for delivery partners) strictly to facilitate verified scrap logistics and regulatory compliance.</p>
              <h4 className="font-bold text-slate-9005">2. Data Security</h4>
              <p>All personal and transactional records are encrypted in transit and at rest. We do not sell or share user data with third-party marketers.</p>
              <h4 className="font-bold text-slate-900">3. Compliance</h4>
              <p>Our data handling adheres to the Information Technology Act and applicable data protection frameworks in India.</p>
            </div>
          </PolicyModal>
          <PolicyModal title="Return & Cancellation Policy" icon={RotateCcw}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Order Cancellation</h4>
              <p>Customers may cancel pickup requests free of charge while the order status is in 'Pending' or 'Accepted' state prior to partner dispatch.</p>
              <h4 className="font-bold text-slate-900">2. Returns & Disputes</h4>
              <p>Once scrap is weighed, collected, and marked 'Completed', returns or weight disputes must be raised within 24 hours through authorized delivery partners or zone supervisors.</p>
              <h4 className="font-bold text-slate-900">3. Refunds</h4>
              <p>Service fee refunds for cancelled or disputed orders are processed back to the original payment source within 5-7 business days.</p>
            </div>
          </PolicyModal>
        </div>
      </aside>

      <main className="flex flex-col items-center justify-center bg-[#f4f6f9] px-5 py-12">
        <form onSubmit={submit} data-testid="login-form" className="rise w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl">
              <img src="/logo11.png" alt="ReLoop Logo" className="h-full w-full object-contain" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
              Sign in to Re<span className="text-emerald-600">Loop</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">Choose your role and use your work email.</p>
          </div>

          {error && (
            <div data-testid="login-error" className="mt-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <label className="mt-6 block text-xs font-semibold uppercase tracking-wider text-slate-500">Role</label>
          <div className="mt-2"><UiSelect testId="login-role-select" value={form.role} onChange={(v) => setForm({ ...form, role: v })} className="h-11"
            options={Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }))} /></div>

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-slate-500">Work Email</label>
          <Input data-testid="login-email-input" type="email" required value={form.email} onChange={set("email")} placeholder="you@company.com" className={`${inputCls} mt-2`} />

          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-slate-500">Password</label>
          <Input data-testid="login-password-input" type="password" required value={form.password} onChange={set("password")} placeholder="••••••••" className={`${inputCls} mt-2`} />

          <button data-testid="login-submit-btn" type="submit" disabled={busy} className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Sign in <ArrowRight className="h-4 w-4" /></>}
          </button>

          <p className="mt-4 text-center text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="font-semibold text-emerald-600 hover:underline">Sign up</Link>
          </p>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-500 lg:hidden">
          <PolicyModal title="Terms of Use" icon={FileText}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Acceptance of Terms</h4>
              <p>By registering or using ReLoop for scrap collection, recycling, and waste management services, you agree to comply with Indian environmental regulations, Solid Waste Management Rules, and our operational guidelines.</p>
              <h4 className="font-bold text-slate-900">2. User Responsibilities</h4>
              <p>Users must ensure that scrap materials provided for pickup are legally owned, free from hazardous biomedical or explosive contamination, and properly segregated as per municipal norms.</p>
            </div>
          </PolicyModal>
          <PolicyModal title="Privacy Policy" icon={ShieldCheck}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Data Collection</h4>
              <p>We collect necessary contact information, addresses, and KYC documents (for delivery partners) strictly to facilitate verified scrap logistics and regulatory compliance.</p>
              <h4 className="font-bold text-slate-900">2. Data Security</h4>
              <p>All personal and transactional records are encrypted in transit and at rest. We do not sell or share user data with third-party marketers.</p>
            </div>
          </PolicyModal>
          <PolicyModal title="Return Policy" icon={RotateCcw}>
            <div className="space-y-4 text-sm text-slate-600">
              <h4 className="font-bold text-slate-900">1. Cancellation</h4>
              <p>Customers may cancel pickup requests free of charge while the order status is in 'Pending' or 'Accepted' state.</p>
              <h4 className="font-bold text-slate-900">2. Returns & Disputes</h4>
              <p>Once scrap is weighed and marked 'Completed', returns or weight disputes must be raised within 24 hours.</p>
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
        <button type="button" className="inline-flex items-center gap-1 hover:text-emerald-600 hover:underline">
          <Icon className="h-3.5 w-3.5" /> {title}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-900">
            <Icon className="h-5 w-5 text-emerald-600" /> {title}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-2">{children}</div>
      </DialogContent>
    </Dialog>
  );
}