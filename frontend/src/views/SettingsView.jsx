import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Save,
  Plus,
  Trash2,
  AlertTriangle,
  Loader2,
  X,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, STORAGE_KEY, formatApiError } from "@/lib/api";
import { inputCls, slug, fmtDate } from "@/lib/format";
import { Panel, PageHeader, LoadingBlock } from "@/components/reloop/Primitives";
import { UiSelect } from "@/components/reloop/Fields";

const Label = ({ children }) => (
  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
    {children}
  </label>
);

function getCurrentUserRole() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return session?.user?.role || session?.role || null;
  } catch {
    return null;
  }
}

// Reference catalog items (manual entry only — never auto-applied)
const CATALOG_REFERENCE_ITEMS = {
  // Metals
  Iron: 20,
  Steel: 30,
  "Copper (Heavy)": 700,
  "Copper Wire": 250,
  Aluminium: 130,
  Brass: 450,
  "Stainless Steel": 45,
  // E-Waste
  Monitor: 100,
  CPU: 250,
  Laptop: 250,
  "Mobile / Tablet": 75,
  Printer: 8,
  "Mixed Circuit Boards": 225,
  "Cables & Wires": 35,
  // Paper
  Newspaper: 12.5,
  "Office / White Paper": 11,
  "Books & Magazines": 9,
  "Waste Paper": 2.5,
  // Plastics
  "Hard Plastic": 7.5,
  "Mixed Plastic": 4,
  // Appliances
  "Refrigerator (Single Door)": 400,
  "Refrigerator (Double Door)": 700,
  "Washing Machine (Top Load)": 400,
  "Washing Machine (Front Load)": 700,
  "Air Conditioner": 1750,
  Microwave: 22.5,
  "TV (CRT / LCD / LED)": 300,
  // Batteries & Others
  Battery: 45,
  UPS: 35,
  "Bike Scrap (Body)": 0,
  "Car Scrap (Body)": 0,
};

export default function SettingsView() {
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [newType, setNewType] = useState({ name: "", rate: "" });

  // API reference check state (does not auto-overwrite manual inputs)
  const [apiRates, setApiRates] = useState(null);
  const [apiSource, setApiSource] = useState("");
  const [apiCheckedAt, setApiCheckedAt] = useState(null);
  const [checkingApi, setCheckingApi] = useState(false);

  // Purge modal state
  const [purgeOpen, setPurgeOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [includeOtherAdmins, setIncludeOtherAdmins] = useState(false);
  const [purging, setPurging] = useState(false);

  const role = getCurrentUserRole();

  const checkApiRates = async (showToast = true) => {
    setCheckingApi(true);
    try {
      const res = await api.get("/market-rates");
      const rates = res?.data?.rates;
      const mergedRef = {
        ...CATALOG_REFERENCE_ITEMS,
        ...(rates && typeof rates === "object" ? rates : {}),
      };
      setApiRates(mergedRef);
      setApiSource(res?.data?.source || "reference");
      setApiCheckedAt(res?.data?.updated_at || new Date().toISOString());
      if (showToast) {
        toast.success("Loaded reference rates. Enter or edit all manual rates below before saving.");
      }
    } catch (err) {
      // Even if live API fails, keep catalog reference available for manual inspection
      setApiRates(CATALOG_REFERENCE_ITEMS);
      setApiSource("local_reference");
      setApiCheckedAt(new Date().toISOString());
      if (showToast) {
        toast.info(
          `Live API check note: ${formatApiError(err)}. Showing reference list for manual entry.`
        );
      }
    } finally {
      setCheckingApi(false);
    }
  };

  const loadSettings = (signal) => {
    api
      .get("/settings")
      .then((r) => {
        if (signal && !signal.active) return;
        const districtsText = Array.isArray(r.data?.service_districts)
          ? r.data.service_districts.join(", ")
          : "";
        // Preserve exact saved rates and include reference items with manual values if absent
        const existingRates = r.data?.rates || {};
        const combinedRates = { ...existingRates };
        Object.entries(CATALOG_REFERENCE_ITEMS).forEach(([itemName, defaultVal]) => {
          if (!(itemName in combinedRates)) {
            combinedRates[itemName] = defaultVal;
          }
        });
        setForm({ ...r.data, rates: combinedRates, districts: districtsText });
      })
      .catch((err) => {
        if (!signal || signal.active) toast.error(formatApiError(err));
      });
  };

  useEffect(() => {
    const signal = { active: true };
    loadSettings(signal);
    return () => {
      signal.active = false;
    };
  }, []);

  if (!form) return <LoadingBlock />;

  const set = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  // Strictly manual number entry per scrap type
  const setRate = (m) => (e) => {
    const raw = e.target.value;
    setForm((prev) => ({
      ...prev,
      rates: {
        ...prev.rates,
        [m]: raw,
      },
    }));
  };

  const copyApiRateToInput = (typeName, val) => {
    const num = parseFloat(val);
    if (Number.isNaN(num)) return;
    setForm((prev) => ({
      ...prev,
      rates: {
        ...(prev.rates || {}),
        [typeName]: num,
      },
    }));
    toast.info(`Copied ₹${num} into ${typeName} — edit manually as needed and click Save Settings`);
  };

  const removeType = (m) =>
    setForm((prev) => ({
      ...prev,
      rates: Object.fromEntries(Object.entries(prev.rates || {}).filter(([k]) => k !== m)),
    }));

  const addType = () => {
    const name = newType.name.trim();
    if (name.length < 2 || form.rates?.[name] !== undefined) {
      return toast.error("Enter a new, unique scrap type name");
    }
    const parsed = parseFloat(newType.rate);
    setForm((prev) => ({
      ...prev,
      rates: { ...(prev.rates || {}), [name]: Number.isNaN(parsed) ? 0 : parsed },
    }));
    setNewType({ name: "", rate: "" });
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const manualRatesPayload = Object.fromEntries(
        Object.keys(form.rates || {}).map((m) => {
          const val = parseFloat(form.rates[m]);
          return [m, Number.isNaN(val) || val < 0 ? 0 : val];
        })
      );

      const { data } = await api.put("/settings", {
        rates: manualRatesPayload,
        service_fee: parseFloat(form.service_fee) || 0,
        platform_name: form.platform_name,
        support_email: form.support_email,
        min_pickup_kg: parseFloat(form.min_pickup_kg) || 0,
        service_districts: String(form.districts || "").split(","),
        dispatch_mode: form.dispatch_mode,
      });
      setForm((prev) => ({
        ...data,
        rates: {
          ...prev.rates,
          ...(data?.rates || {}),
        },
        districts: Array.isArray(data?.service_districts)
          ? data.service_districts.join(", ")
          : "",
      }));
      toast.success("All manual rates & settings saved");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const closePurgeModal = () => {
    if (purging) return;
    setPurgeOpen(false);
    setConfirmText("");
    setIncludeOtherAdmins(false);
  };

  const handlePurge = async (e) => {
    e.preventDefault();
    if (confirmText.trim() !== "PURGE_ALL_DATA") return;

    setPurging(true);
    try {
      const { data } = await api.delete("/admin/purge-all-data", {
        data: {
          confirm: "PURGE_ALL_DATA",
          include_other_admins: includeOtherAdmins,
        },
      });
      toast.success(
        `Purged ${data?.deleted?.pickups ?? 0} pickups, ${data?.deleted?.files ?? 0} files, and ${data?.deleted?.users ?? 0} users`
      );
      setPurgeOpen(false);
      setConfirmText("");
      setIncludeOtherAdmins(false);
      loadSettings();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setPurging(false);
    }
  };

  const isConfirmed = confirmText.trim() === "PURGE_ALL_DATA";

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <form onSubmit={save} data-testid="settings-form" className="space-y-6">
        <PageHeader
          title="Global Settings"
          subtitle={`Platform-wide configuration. Last updated ${fmtDate(form.updated_at)}${
            form.updated_by ? ` by ${form.updated_by}` : ""
          }.`}
        >
          <button
            type="submit"
            disabled={busy}
            data-testid="save-settings-btn"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Save className="h-4 w-4" /> Save Settings
          </button>
        </PageHeader>

        {/* Step 1: Check Reference Data (Never Auto-Overwrites Manual Inputs) */}
        <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel
            title="API & Reference Rate Check (Manual Entry Only)"
            subtitle={
              apiCheckedAt
                ? `Checked ${fmtDate(apiCheckedAt)}${apiSource ? ` · Source: ${apiSource}` : ""}`
                : "Click Check API Rates to view reference numbers, then type every rate manually below"
            }
            className="border-0 shadow-none"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800/85">
                  <TrendingUp className="h-4 w-4 text-amber-700" />
                  All rate inputs below are manual only. Reference values never auto-overwrite your edits.
                </span>
                <button
                  type="button"
                  onClick={() => checkApiRates(true)}
                  disabled={checkingApi}
                  data-testid="check-api-rates-btn"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-100/75 hover:bg-amber-200/80 px-3.5 text-xs font-bold text-amber-950 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${checkingApi ? "animate-spin" : ""}`} />
                  {checkingApi ? "Checking API..." : apiRates ? "Refresh Reference" : "Check API Rates"}
                </button>
              </div>

              {apiRates && (
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 max-h-72 overflow-y-auto pr-1">
                  {Object.entries(apiRates).map(([typeName, val]) => (
                    <div
                      key={typeName}
                      className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-[#FFFDF7] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-amber-950">{typeName}</p>
                        <p className="font-mono text-xs font-extrabold text-amber-900">₹{val}</p>
                      </div>
                      {typeName in (form.rates || {}) && (
                        <button
                          type="button"
                          onClick={() => copyApiRateToInput(typeName, val)}
                          className="shrink-0 rounded-lg border border-amber-300 bg-white hover:bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-950 transition-colors cursor-pointer"
                        >
                          Copy
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Panel>
        </div>

        {/* Step 2 & 3: All Scrap Types — Admin Enters Manual Rates Only & Saves */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
            <Panel
              title="All Scrap Types & Manual Rates"
              subtitle="Admin manually enters every rate below and clicks Save Settings"
              className="border-0 shadow-none"
            >
              <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
                {Object.keys(form.rates || {}).map((m) => (
                  <div key={m} className="flex items-center justify-between gap-3">
                    <span className="flex-1 text-sm font-semibold text-amber-950">{m}</span>
                    <div className="relative w-32">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-700/75">
                        ₹
                      </span>
                      <Input
                        data-testid={`rate-input-${slug(m)}`}
                        type="number"
                        min="0"
                        step="0.5"
                        value={form.rates[m] ?? ""}
                        onChange={setRate(m)}
                        aria-label={`Manual rate for ${m}`}
                        className={`${inputCls} pl-7 border-amber-300 bg-white font-mono font-bold text-amber-950 focus:border-amber-500`}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${m}`}
                      data-testid={`remove-type-${slug(m)}`}
                      onClick={() => removeType(m)}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-rose-200 bg-rose-50/50 px-2.5 text-rose-600 hover:bg-rose-100/70 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-amber-200/70 pt-4">
                <Input
                  data-testid="new-type-name-input"
                  value={newType.name}
                  onChange={(e) => setNewType({ ...newType, name: e.target.value })}
                  placeholder="New scrap type e.g. Copper Scrap"
                  className={`${inputCls} min-w-[160px] flex-1 border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
                <Input
                  data-testid="new-type-rate-input"
                  type="number"
                  min="0"
                  step="0.5"
                  value={newType.rate}
                  onChange={(e) => setNewType({ ...newType, rate: e.target.value })}
                  placeholder="₹"
                  className={`${inputCls} w-24 border-amber-300 bg-white font-mono text-amber-950 focus:border-amber-500`}
                />
                <button
                  type="button"
                  onClick={addType}
                  data-testid="add-type-btn"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-100/75 hover:bg-amber-200/80 px-3.5 text-sm font-bold text-amber-950 transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </Panel>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
            <Panel title="Platform" subtitle="General operations configuration" className="border-0 shadow-none">
              <div className="space-y-4">
                <div>
                  <Label>Platform Name</Label>
                  <Input
                    data-testid="platform-name-input"
                    value={form.platform_name ?? ""}
                    onChange={set("platform_name")}
                    className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                  />
                </div>
                <div>
                  <Label>Support Email</Label>
                  <Input
                    data-testid="support-email-input"
                    type="email"
                    value={form.support_email ?? ""}
                    onChange={set("support_email")}
                    className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                  />
                </div>
                <div>
                  <Label>Minimum Pickup Weight (kg)</Label>
                  <Input
                    data-testid="min-pickup-input"
                    type="number"
                    min="0"
                    value={form.min_pickup_kg ?? 0}
                    onChange={set("min_pickup_kg")}
                    className={`${inputCls} border-amber-300 bg-white font-mono text-amber-950 focus:border-amber-500`}
                  />
                </div>
                <div>
                  <Label>Pickup Service Fee (₹, paid by customer — 0 to disable)</Label>
                  <Input
                    data-testid="service-fee-input"
                    type="number"
                    min="0"
                    value={form.service_fee ?? 0}
                    onChange={set("service_fee")}
                    className={`${inputCls} border-amber-300 bg-white font-mono text-amber-950 focus:border-amber-500`}
                  />
                </div>
                <div>
                  <Label>Dispatch Mode</Label>
                  <UiSelect
                    testId="dispatch-mode-select"
                    value={form.dispatch_mode || "open"}
                    onChange={(v) => setForm((prev) => ({ ...prev, dispatch_mode: v }))}
                    options={[
                      { value: "open", label: "Open — any verified delivery partner can accept" },
                      { value: "admin_assign", label: "Admin-assign — only admins assign orders" },
                    ]}
                  />
                </div>
                <div>
                  <Label>Service Districts (comma separated)</Label>
                  <Textarea
                    data-testid="districts-input"
                    rows={3}
                    value={form.districts ?? ""}
                    onChange={set("districts")}
                    className={`${inputCls} h-auto py-2.5 border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                  />
                </div>
              </div>
            </Panel>
          </div>
        </div>
      </form>

      {role === "admin" && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-rose-800">
                Danger Zone · Purge All User Data
              </h3>
              <p className="mt-1 text-xs text-rose-700/80">
                Permanently deletes all pickups, uploaded files, login attempt logs, and non-admin users while keeping your active admin account intact.
              </p>
            </div>
            <button
              type="button"
              data-testid="open-purge-modal-btn"
              onClick={() => setPurgeOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Purge All Data
            </button>
          </div>
        </div>
      )}

      {purgeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-[#FFFDF7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-rose-700">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h2 className="text-base font-bold">Purge All User Data</h2>
              </div>
              <button
                type="button"
                onClick={closePurgeModal}
                disabled={purging}
                className="rounded-lg p-1 text-amber-800/70 hover:bg-amber-100 hover:text-amber-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-amber-900/80">
              This action cannot be undone. All pickups, uploaded files, login attempt logs, and non-admin users will be permanently deleted.
            </p>

            <form onSubmit={handlePurge} className="mt-4 space-y-4">
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs font-medium text-amber-950">
                <input
                  type="checkbox"
                  checked={includeOtherAdmins}
                  onChange={(e) => setIncludeOtherAdmins(e.target.checked)}
                  className="h-4 w-4 rounded border-amber-300 text-rose-600"
                />
                Also delete other admin accounts (keeps current admin)
              </label>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
                  Type <span className="font-mono text-rose-600">PURGE_ALL_DATA</span> to confirm
                </label>
                <Input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="PURGE_ALL_DATA"
                  className="mt-2 border-amber-300 bg-white text-amber-950 focus:border-amber-500"
                  autoComplete="off"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closePurgeModal}
                  disabled={purging}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-amber-300 bg-amber-50/70 px-4 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!isConfirmed || purging}
                  data-testid="confirm-purge-btn"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {purging ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  Delete All Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}