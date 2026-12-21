import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  FileText,
  Package,
  Cpu,
  Wrench,
  Recycle,
  Loader2,
  CheckCircle2,
  Trash2,
  Plus,
  Banknote,
  CreditCard,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { inr, kg, inputCls, slug } from "@/lib/format";
import { payOnline } from "@/lib/razorpay";
import { Panel, PageHeader, LoadingBlock } from "@/components/reloop/Primitives";
import { PhotoPicker } from "@/components/reloop/Files";
import { UiSelect, DatePicker } from "@/components/reloop/Fields";

const ICONS = { "Mixed Paper": FileText, Plastics: Package, "E-Waste": Cpu, Metals: Wrench };

const PIECE_MATERIALS = new Set([
  "Monitor",
  "CPU",
  "Laptop",
  "Mobile / Tablet",
  "Refrigerator (Single Door)",
  "Refrigerator (Double Door)",
  "Washing Machine (Top Load)",
  "Washing Machine (Front Load)",
  "Air Conditioner",
  "TV (CRT / LCD / LED)",
  "E-Waste / Appliances",
]);

const defaultUnitFor = (material) => (PIECE_MATERIALS.has(material) ? "Piece" : "Kg");

const Label = ({ children }) => (
  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
    {children}
  </label>
);

const toKg = (it) => {
  if (it.unit === "Piece") return 0;
  return (parseFloat(it.weight) || 0) * (it.unit === "Tons" ? 1000 : 1);
};

const itemAmount = (it, rate) => {
  const qty = parseFloat(it.weight) || 0;
  const r = parseFloat(rate) || 0;
  if (it.unit === "Piece") return qty * r;
  const wkg = qty * (it.unit === "Tons" ? 1000 : 1);
  return wkg * r;
};

const QuantityPopupDialog = ({
  material,
  rate,
  initialItem,
  isEditing,
  onClose,
  onConfirm,
  onRemove,
}) => {
  const defaultUnit = defaultUnitFor(material);
  const [qty, setQty] = useState(
    initialItem?.weight !== undefined && initialItem?.weight !== ""
      ? String(initialItem.weight)
      : defaultUnit === "Piece"
        ? "1"
        : ""
  );
  const [unit, setUnit] = useState(initialItem?.unit || defaultUnit);

  const isPiece = unit === "Piece";
  const unitOptions =
    defaultUnit === "Piece" ? ["Piece", "Kg"] : ["Kg", "Tons", "Piece"];
  const previewAmount = itemAmount({ weight: qty, unit }, rate);

  const handleSave = (e) => {
    e.preventDefault();
    const numericQty = parseFloat(qty);
    if (Number.isNaN(numericQty) || numericQty <= 0) {
      return toast.error(
        isPiece ? "Please enter a valid piece count (at least 1)" : "Please enter a valid quantity"
      );
    }
    if (isPiece && !Number.isInteger(numericQty)) {
      return toast.error("Piece quantity must be a whole number");
    }
    onConfirm({
      material,
      weight: String(numericQty),
      unit,
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="rounded-2xl sm:max-w-md border border-amber-200 bg-[#FFFDF7]"
        data-testid={`quantity-popup-${slug(material)}`}
      >
        <DialogHeader>
          <DialogTitle className="text-amber-950">
            {isEditing ? "Update Quantity" : "Enter Quantity"} · {material}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-amber-800/80">Base Rate</span>
            <span className="font-mono font-bold text-amber-950">
              {inr(rate)}/{defaultUnit === "Piece" ? "piece" : "kg"}
            </span>
          </div>

          <div>
            <Label>{isPiece ? "Number of Pieces" : `Quantity (${unit})`}</Label>
            <Input
              data-testid="popup-qty-input"
              type="number"
              autoFocus
              required
              min={isPiece ? "1" : "0.01"}
              step={isPiece ? "1" : "0.01"}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder={isPiece ? "e.g. 1" : "e.g. 5.5"}
              className={`${inputCls} border-amber-300 bg-white font-mono text-base font-bold text-amber-950 focus:border-amber-500`}
            />
          </div>

          <div>
            <Label>Unit</Label>
            <div className="flex rounded-xl border border-amber-200 bg-amber-50/60 p-1">
              {unitOptions.map((u) => (
                <button
                  type="button"
                  key={u}
                  data-testid={`popup-unit-${u.toLowerCase()}`}
                  onClick={() => {
                    setUnit(u);
                    if (u === "Piece" && (!qty || parseFloat(qty) < 1)) {
                      setQty("1");
                    }
                  }}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    unit === u
                      ? "bg-[#FFCA20] text-amber-950 font-bold"
                      : "text-amber-800/75 hover:text-amber-950"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5">
            <span className="text-xs font-semibold text-emerald-900">Estimated Item Value</span>
            <span className="font-mono text-sm font-extrabold text-emerald-700">
              {inr(previewAmount)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2">
            {isEditing ? (
              <button
                type="button"
                onClick={() => {
                  onRemove();
                  onClose();
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-xl border border-amber-300 bg-amber-50/70 px-4 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-testid="popup-confirm-qty-btn"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-xs font-black text-amber-950 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isEditing ? "Update Item" : "Add to Pickup"}
              </button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const ItemRow = ({ item, rate, onChange, onRemove }) => {
  const isPiece = item.unit === "Piece";
  return (
    <div
      className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-white p-3"
      data-testid={`item-row-${slug(item.material)}`}
    >
      <p className="min-w-[110px] flex-1 text-sm font-semibold text-amber-950">
        {item.material}
        <span className="block font-mono text-xs font-normal text-amber-800/70">
          {inr(rate)}/{isPiece ? "piece" : "kg"}
        </span>
      </p>
      <Input
        data-testid={`item-weight-${slug(item.material)}`}
        type="number"
        min={isPiece ? "1" : "0.01"}
        step={isPiece ? "1" : "0.01"}
        required
        value={item.weight}
        onChange={(e) => onChange({ ...item, weight: e.target.value })}
        placeholder={isPiece ? "1" : "0.00"}
        className={`${inputCls} w-28 border-amber-300 bg-white font-mono font-bold text-amber-950 focus:border-amber-500`}
      />
      <div className="flex rounded-xl border border-amber-200 bg-amber-50/60 p-1">
        {(isPiece ? ["Piece", "Kg"] : ["Kg", "Tons", "Piece"]).map((u) => (
          <button
            type="button"
            key={u}
            data-testid={`item-unit-${slug(item.material)}-${u.toLowerCase()}`}
            onClick={() => onChange({ ...item, unit: u })}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              item.unit === u
                ? "bg-[#FFCA20] text-amber-950 font-bold"
                : "text-amber-800/75 hover:text-amber-950"
            }`}
          >
            {u}
          </button>
        ))}
      </div>
      <span className="w-24 text-right font-mono text-sm font-bold text-emerald-700">
        {inr(itemAmount(item, rate))}
      </span>
      <button
        type="button"
        aria-label="Remove"
        data-testid={`item-remove-${slug(item.material)}`}
        onClick={onRemove}
        className="grid h-8 w-8 place-items-center rounded-lg text-amber-700/60 hover:bg-rose-50 hover:text-rose-600 transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};

const PayOption = ({ id, icon: Icon, title, text, active, disabled, onClick }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    data-testid={`payment-option-${id}`}
    className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      active
        ? "border-amber-500 bg-amber-100/75 ring-1 ring-amber-400/60"
        : "border-amber-200 bg-white hover:border-amber-300 hover:bg-amber-50/40"
    }`}
  >
    <Icon className={`mt-0.5 h-5 w-5 ${active ? "text-amber-900" : "text-amber-700/60"}`} />
    <span>
      <span className="block text-sm font-semibold text-amber-950">{title}</span>
      <span className="text-xs text-amber-800/75">{text}</span>
    </span>
  </button>
);

export default function SellScrapForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(null);
  const [payCfg, setPayCfg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [items, setItems] = useState([]);
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [form, setForm] = useState({
    payment_method: "cod",
    district: user.district || "",
    address: user.address || "",
    phone: user.phone || "",
    preferred_date: "",
    notes: "",
  });

  useEffect(() => {
    api.get("/settings").then((r) => {
      setSettings(r.data);
    });
    api.get("/payments/config").then((r) => setPayCfg(r.data));
  }, []);

  if (!settings || !payCfg) return <LoadingBlock />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const materials = Object.keys(settings.rates);

  const handleSelectMaterial = (m) => {
    setActiveMaterial(m);
  };

  const handleConfirmQuantity = (updatedItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.material === updatedItem.material);
      if (exists) {
        return prev.map((i) => (i.material === updatedItem.material ? updatedItem : i));
      }
      return [...prev, updatedItem];
    });
  };

  const handleRemoveMaterial = (materialName) => {
    setItems((prev) => prev.filter((i) => i.material !== materialName));
  };

  const totalKg = items.reduce((a, i) => a + toKg(i), 0);
  const totalPieces = items.reduce(
    (a, i) => (i.unit === "Piece" ? a + (parseFloat(i.weight) || 0) : a),
    0
  );
  const earnings = items.reduce(
    (a, i) => a + itemAmount(i, settings.rates[i.material] || 0),
    0
  );
  const fee = payCfg.service_fee || 0;
  const minKg = settings.min_pickup_kg || 0;

  const submit = async (e) => {
    e.preventDefault();
    if (!items.length) return toast.error("Select at least one scrap type and enter quantity");
    if (minKg > 0 && totalKg > 0 && totalKg < minKg) {
      return toast.error(`Minimum pickup weight is ${minKg} kg`);
    }
    setBusy(true);
    try {
      const body = {
        ...form,
        items: items.map((i) => ({ ...i, weight: parseFloat(i.weight) })),
        photo_ids: photos.map((p) => p.id),
      };
      const { data } = await api.post("/scrap/pickups/create", body);
      toast.success(`Pickup ${data.id} requested`, {
        description: `Estimated earnings ${inr(data.amount)} · OTP ${data.otp}`,
      });
      if (data.payment_method === "online" && data.payment_status === "pending") {
        await payOnline(data.id);
      }
      navigate("/dashboard/my-pickups");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const existingActiveItem = activeMaterial
    ? items.find((i) => i.material === activeMaterial) || null
    : null;

  return (
    <div className="rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title="Sell Your Scrap"
        subtitle="Click a scrap type to enter quantity (Kg/Tons or Pieces), then submit your pickup."
      />
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3" data-testid="sell-scrap-form">
        <div className="lg:col-span-2 rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel title="Pickup Details" className="border-0 shadow-none">
            <Label>Scrap Types (click to enter quantity)</Label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {materials.map((m) => {
                const Icon = ICONS[m] || Recycle;
                const selectedItem = items.find((i) => i.material === m);
                const active = Boolean(selectedItem);
                const isPieceDefault = defaultUnitFor(m) === "Piece";
                return (
                  <button
                    type="button"
                    key={m}
                    onClick={() => handleSelectMaterial(m)}
                    data-testid={`material-option-${slug(m)}`}
                    data-active={active}
                    className={`relative rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-amber-500 bg-[#FFCA20]/25 ring-1 ring-amber-400/60"
                        : "border-amber-200 bg-[#FFFDF7] hover:border-amber-300 hover:bg-amber-50/70"
                    }`}
                  >
                    {active ? (
                      <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-amber-900" />
                    ) : (
                      <Plus className="absolute right-3 top-3 h-4 w-4 text-amber-500/70" />
                    )}
                    <Icon
                      className={`h-5 w-5 ${active ? "text-amber-950" : "text-amber-700/70"}`}
                    />
                    <p className="mt-3 text-sm font-semibold text-amber-950">{m}</p>
                    <p className="font-mono text-xs text-amber-800/75">
                      {inr(settings.rates[m])}/{isPieceDefault ? "piece" : "kg"}
                    </p>
                    {active && (
                      <p className="mt-1.5 font-mono text-xs font-extrabold text-emerald-800">
                        {selectedItem.weight} {selectedItem.unit}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-2" data-testid="pickup-items">
              {items.map((it, idx) => (
                <ItemRow
                  key={it.material}
                  item={it}
                  rate={settings.rates[it.material] || 0}
                  onChange={(v) => setItems(items.map((x, i) => (i === idx ? v : x)))}
                  onRemove={() => handleRemoveMaterial(it.material)}
                />
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <Label>District</Label>
                <UiSelect
                  testId="district-select"
                  value={form.district}
                  onChange={(v) => setForm({ ...form, district: v })}
                  options={settings.service_districts}
                  placeholder="Select district"
                />
              </div>
              <div>
                <Label>Preferred Date</Label>
                <DatePicker
                  testId="preferred-date-input"
                  value={form.preferred_date}
                  onChange={(v) => setForm({ ...form, preferred_date: v })}
                  fromDate={new Date()}
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Pickup Address</Label>
                <Textarea
                  data-testid="address-input"
                  required
                  minLength={3}
                  rows={3}
                  value={form.address}
                  onChange={set("address")}
                  placeholder="Door no, street, area, landmark"
                  className="rounded-xl border-amber-300 bg-white text-amber-950 focus:border-amber-500"
                />
              </div>
              <div>
                <Label>Contact Phone</Label>
                <Input
                  data-testid="phone-input"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="+91"
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </div>
              <div>
                <Label>Notes (optional)</Label>
                <Input
                  data-testid="notes-input"
                  value={form.notes}
                  onChange={set("notes")}
                  placeholder="Gate code, bag count, etc."
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Scrap Photos</Label>
                <PhotoPicker value={photos} onChange={setPhotos} />
              </div>
              {fee > 0 && (
                <div className="sm:col-span-2">
                  <Label>Pickup Service Fee · {inr(fee)}</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <PayOption
                      id="cod"
                      icon={Banknote}
                      title="Cash on Delivery"
                      text="Pay the fee in cash to the partner at pickup"
                      active={form.payment_method === "cod"}
                      onClick={() => setForm({ ...form, payment_method: "cod" })}
                    />
                    <PayOption
                      id="online"
                      icon={CreditCard}
                      title="Pay Online (Razorpay)"
                      text={
                        payCfg.online_enabled
                          ? "UPI, cards, netbanking"
                          : "Coming soon — not configured yet"
                      }
                      disabled={!payCfg.online_enabled}
                      active={form.payment_method === "online"}
                      onClick={() => setForm({ ...form, payment_method: "online" })}
                    />
                  </div>
                </div>
              )}
            </div>
          </Panel>
        </div>

        <div className="space-y-4 lg:sticky lg:top-8 lg:self-start">
          <div
            className="rounded-2xl bg-amber-950 p-6 text-amber-50 shadow-sm border border-amber-800/60"
            data-testid="earnings-panel"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/80">
              Estimated Earnings
            </p>
            <p
              className="mt-3 font-mono text-4xl font-extrabold text-[#FFCA20]"
              data-testid="estimated-earnings"
            >
              {inr(earnings)}
            </p>
            <dl className="mt-6 space-y-2 text-sm">
              {items.map((i) => (
                <div key={i.material} className="flex justify-between">
                  <dt className="text-amber-200/75">{i.material}</dt>
                  <dd className="font-mono font-bold text-white">
                    {i.unit === "Piece"
                      ? `${parseFloat(i.weight) || 0} ${
                          (parseFloat(i.weight) || 0) === 1 ? "piece" : "pieces"
                        }`
                      : kg(toKg(i))}
                  </dd>
                </div>
              ))}
              {totalPieces > 0 && (
                <div className="flex justify-between">
                  <dt className="text-amber-200/75">Total pieces</dt>
                  <dd className="font-mono font-bold text-white">{totalPieces}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-amber-800/80 pt-2">
                <dt className="text-amber-200/75">Total weight</dt>
                <dd
                  className="font-mono font-bold text-white"
                  data-testid="weight-kg-display"
                >
                  {kg(totalKg)}
                </dd>
              </div>
              {fee > 0 && (
                <div className="flex justify-between">
                  <dt className="text-amber-200/75">Service fee</dt>
                  <dd
                    className="font-mono font-bold text-white"
                    data-testid="service-fee-display"
                  >
                    {inr(fee)}
                  </dd>
                </div>
              )}
            </dl>
            <p className="mt-4 text-xs text-amber-200/65">
              Minimum pickup: {settings.min_pickup_kg} kg
            </p>
          </div>

          <button
            data-testid="submit-pickup-btn"
            type="submit"
            disabled={busy || !items.length || !form.district}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-5 text-sm font-black text-amber-950 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}{" "}
            Request Pickup
          </button>
        </div>
      </form>

      {activeMaterial && (
        <QuantityPopupDialog
          material={activeMaterial}
          rate={settings.rates[activeMaterial] || 0}
          initialItem={existingActiveItem}
          isEditing={Boolean(existingActiveItem)}
          onClose={() => setActiveMaterial(null)}
          onConfirm={handleConfirmQuantity}
          onRemove={() => handleRemoveMaterial(activeMaterial)}
        />
      )}
    </div>
  );
}