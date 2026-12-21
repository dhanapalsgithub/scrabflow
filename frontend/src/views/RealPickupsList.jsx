import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  CheckCircle2,
  Image as ImageIcon,
  DollarSign,
  XCircle,
  RotateCcw,
  QrCode,
  Banknote,
  RefreshCw,
  MessageCircle,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { usePolling } from "@/hooks/usePolling";
import { inr, kg, fmtDate, STATUSES, inputCls } from "@/lib/format";
import { UiSelect } from "@/components/reloop/Fields";
import { PageHeader, StatusBadge, LoadingBlock, MetricCard } from "@/components/reloop/Primitives";
import { LiveSync } from "@/components/reloop/LiveSync";
import { DataTable } from "@/components/reloop/DataTable";
import { PickupTimeline, TrackButton } from "@/components/reloop/PickupTimeline";
import { KycBanner } from "@/views/VerificationView";
import { PICKUP_COLUMNS } from "@/views/UserPickupsList";

const FINAL = ["Completed", "Cancelled", "Returned"];
const ADMIN_WHATSAPP_NUMBER = "919360380276";

const CANCEL_REASONS = [
  "Booked by mistake",
  "Customer unavailable",
  "Timing issue",
  "Scrap not ready",
  "Other",
];
const RETURN_REASONS = [
  "Weight/material mismatch",
  "Contaminated items",
  "Settlement dispute",
  "Customer requested return",
  "Other",
];

const sum = (rows, pred) => rows.filter(pred).reduce((a, p) => a + p.amount, 0);

function normalizePhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function getBookerPhone(pickup) {
  return normalizePhone(
    pickup?.phone ||
      pickup?.customer_phone ||
      pickup?.contact_phone ||
      pickup?.mobile ||
      pickup?.user?.phone ||
      ""
  );
}

function buildWhatsAppMessage(pickup, overrideStatus = null) {
  const statusLabel = overrideStatus || pickup.status || "Updated";
  const customerName = pickup.customer_name || pickup.name || "Customer";
  const pickupDateText = pickup.preferred_date
    ? fmtDate(pickup.preferred_date)
    : pickup.created_at
      ? fmtDate(pickup.created_at)
      : "Not specified";

  const reason =
    pickup.returned_reason ||
    pickup.cancelled_reason ||
    pickup.reason ||
    "";

  const lines = [
    `*ScrapFlow Pickup Update — ${statusLabel}*`,
    `Hello ${customerName},`,
    `Order ID: ${pickup.id}`,
    `Status: ${statusLabel}`,
    `Material: ${pickup.material || "—"}`,
    `Weight: ${kg(pickup.weight_kg || 0)}`,
    `Amount: ${inr(pickup.amount || 0)}`,
    `Pickup Date: ${pickupDateText}`,
    `District: ${pickup.district || "—"}`,
    `Address: ${pickup.address || "—"}`,
  ];

  if (pickup.otp && !["Completed", "Cancelled", "Returned"].includes(statusLabel)) {
    lines.push(`Pickup OTP: ${pickup.otp}`);
  }

  if (pickup.assigned_name) {
    lines.push(`Partner: ${pickup.assigned_name}`);
  }

  if (statusLabel === "Completed") {
    lines.push(
      `Settled At: ${pickup.settled_at ? fmtDate(pickup.settled_at) : fmtDate(new Date().toISOString())}`
    );
  }

  if ((statusLabel === "Cancelled" || statusLabel === "Returned") && reason) {
    lines.push(`Reason: ${reason}`);
  }

  return lines.join("\n");
}

function sendWhatsAppToBooker(pickup, overrideStatus = null, { notifyAdminToo = false } = {}) {
  const bookerPhone = getBookerPhone(pickup);
  if (!bookerPhone) {
    toast.error(`No customer phone found on booking ${pickup.id}`);
    return false;
  }

  const text = buildWhatsAppMessage(pickup, overrideStatus);
  const encoded = encodeURIComponent(text);

  window.open(`https://wa.me/${bookerPhone}?text=${encoded}`, "_blank", "noopener,noreferrer");

  if (notifyAdminToo && bookerPhone !== ADMIN_WHATSAPP_NUMBER) {
    window.open(
      `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return true;
}

const PhotosDialog = ({ photos, onClose }) => (
  <Dialog open onOpenChange={onClose}>
    <DialogContent
      className="max-w-lg rounded-2xl border border-amber-200 bg-[#FFFDF7]"
      data-testid="photos-dialog"
    >
      <DialogHeader>
        <DialogTitle className="text-amber-950">Scrap Uploaded Photos</DialogTitle>
      </DialogHeader>
      <div className="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto p-1">
        {photos.map((p, idx) => (
          <div
            key={idx}
            className="relative rounded-xl border border-amber-200 overflow-hidden bg-amber-50/60 aspect-square flex items-center justify-center"
          >
            <img
              src={`/api/files/${p.id}`}
              alt={p.original_filename}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </DialogContent>
  </Dialog>
);

const CancelReturnDialog = ({ pickup, mode, onClose, onSuccess }) => {
  const [preset, setPreset] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const isReturn = mode === "Returned";
  const options = isReturn ? RETURN_REASONS : CANCEL_REASONS;

  const submit = async (e) => {
    e.preventDefault();
    const reason =
      preset === "Other" ? notes.trim() : [preset, notes.trim()].filter(Boolean).join(" - ");
    if (!reason) return toast.error("Please select or enter a reason");
    setBusy(true);
    try {
      const { data } = await api.put(`/scrap/pickups/${pickup.id}/status`, {
        status: mode,
        reason,
      });
      toast.success(`Pickup ${pickup.id} marked as ${mode}`);
      onSuccess(data);
      onClose();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="rounded-2xl sm:max-w-md border border-amber-200 bg-[#FFFDF7]">
        <DialogHeader>
          <DialogTitle className="text-amber-950">
            {isReturn ? "Return Pickup" : "Cancel Pickup"} ({pickup.id})
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">
              Reason
            </label>
            <div className="mt-1.5">
              <UiSelect
                value={preset}
                onChange={setPreset}
                placeholder="Select reason"
                options={options}
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">
              Details
            </label>
            <Input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write details..."
              className={`${inputCls} mt-1.5 border-amber-300 bg-white focus:border-amber-500`}
              required={preset === "Other"}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-amber-300 bg-amber-50/70 px-4 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={busy}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition-colors ${
                isReturn ? "bg-orange-600 hover:bg-orange-700" : "bg-rose-600 hover:bg-rose-700"
              }`}
            >
              {busy && <RefreshCw className="h-4 w-4 animate-spin" />} Confirm{" "}
              {isReturn ? "Return" : "Cancel"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const PartnerCompleteDialog = ({ pickup, isAdmin, onClose, onSuccess }) => {
  const feeDue = Number(pickup.service_fee || 0) > 0 && pickup.payment_status === "pending";
  const [payMode, setPayMode] = useState("qr");
  const [qrData, setQrData] = useState(null);
  const [qrPaid, setQrPaid] = useState(pickup.payment_status === "paid");
  const [upiRef, setUpiRef] = useState("");
  const [otp, setOtp] = useState("");
  const [loadingQr, setLoadingQr] = useState(false);
  const [checkingQr, setCheckingQr] = useState(false);
  const [busy, setBusy] = useState(false);

  const generateQr = async () => {
    setLoadingQr(true);
    try {
      const { data } = await api.post("/payments/razorpay/qr", { pickup_id: pickup.id });
      setQrData(data);
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoadingQr(false);
    }
  };

  const verifyQrStatus = async () => {
    setCheckingQr(true);
    try {
      const { data } = await api.get(`/payments/razorpay/qr/${pickup.id}/status`);
      if (data.paid) {
        setQrPaid(true);
        setUpiRef(data.payment_id || "");
        toast.success("QR payment verified!");
      } else {
        toast.info("Payment not detected yet.");
      }
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setCheckingQr(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!isAdmin && otp.trim().length !== 4) return toast.error("Enter 4-digit OTP");
    setBusy(true);
    try {
      const payload = {
        status: "Completed",
        otp: otp.trim(),
        cash_collected: feeDue && payMode === "cash",
        qr_collected: feeDue && payMode === "qr" && (qrPaid || upiRef.trim().length >= 4),
        upi_ref: upiRef.trim() || undefined,
      };
      const { data } = await api.put(`/scrap/pickups/${pickup.id}/status`, payload);
      toast.success("Pickup completed & settled!");
      onSuccess(data);
      onClose();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="rounded-2xl sm:max-w-md border border-amber-200 bg-[#FFFDF7]">
        <DialogHeader>
          <DialogTitle className="text-amber-950">Complete {pickup.id}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {feeDue && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">
                Service Fee:{" "}
                <span className="font-mono text-sm font-bold text-amber-950">
                  {inr(pickup.service_fee)}
                </span>
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPayMode("qr")}
                  className={`flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition-colors ${
                    payMode === "qr"
                      ? "border-amber-500 bg-[#FFCA20] text-amber-950 font-bold"
                      : "border-amber-200 bg-white text-amber-900 hover:bg-amber-50"
                  }`}
                >
                  <QrCode className="h-4 w-4" /> QR Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPayMode("cash")}
                  className={`flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition-colors ${
                    payMode === "cash"
                      ? "border-amber-500 bg-[#FFCA20] text-amber-950 font-bold"
                      : "border-amber-200 bg-white text-amber-900 hover:bg-amber-50"
                  }`}
                >
                  <Banknote className="h-4 w-4" /> Cash Pay
                </button>
              </div>
              {payMode === "qr" && (
                <div className="mt-3 space-y-3 rounded-xl border border-amber-200 bg-white p-3 text-center">
                  {qrPaid ? (
                    <p className="text-sm font-bold text-emerald-700">✓ QR Payment Verified</p>
                  ) : !qrData ? (
                    <button
                      type="button"
                      onClick={generateQr}
                      disabled={loadingQr}
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-amber-950 px-4 text-xs font-semibold text-[#FFCA20] hover:bg-amber-900 transition-colors"
                    >
                      {loadingQr && <RefreshCw className="h-4 w-4 animate-spin" />} Show UPI QR
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <img
                        src={
                          qrData.image_url ||
                          `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                            qrData.upi_uri
                          )}`
                        }
                        alt="QR"
                        className="mx-auto h-40 w-40 rounded-lg border border-amber-200"
                      />
                      {qrData.mode === "razorpay_qr" ? (
                        <button
                          type="button"
                          onClick={verifyQrStatus}
                          disabled={checkingQr}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-950 hover:bg-amber-100"
                        >
                          <RefreshCw
                            className={`h-3.5 w-3.5 ${checkingQr ? "animate-spin" : ""}`}
                          />{" "}
                          Check Status
                        </button>
                      ) : (
                        <Input
                          value={upiRef}
                          onChange={(e) => setUpiRef(e.target.value)}
                          placeholder="Enter UPI UTR / Ref"
                          className={`${inputCls} border-amber-300 bg-white focus:border-amber-500`}
                        />
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">
              Customer 4-Digit OTP
            </label>
            <Input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="••••"
              maxLength={4}
              required={!isAdmin}
              className={`${inputCls} mt-1.5 border-amber-300 bg-white focus:border-amber-500 font-mono text-lg tracking-[0.4em] text-amber-950`}
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" /> Verify OTP & Complete
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default function RealPickupsList({ mode = "all" }) {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const isDelivery = user.role === "delivery_partner";
  const verified = isDelivery && user.kyc?.status === "verified";
  const [status, setStatus] = useState("All");
  const [district, setDistrict] = useState("All");
  const [tracking, setTracking] = useState(null);
  const [partners, setPartners] = useState([]);
  const [completing, setCompleting] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const [returning, setReturning] = useState(null);
  const [viewPhotos, setViewPhotos] = useState(null);

  useEffect(() => {
    if (isAdmin) api.get("/admin/delivery-partners").then((r) => setPartners(r.data));
  }, [isAdmin]);

  const { data, loading, refresh, setData, lastSync } = usePolling(() =>
    api
      .get("/scrap/pickups/all", {
        params: {
          role: user.role,
          email: undefined,
          assigned: mode === "assigned" ? "me" : undefined,
        },
      })
      .then((r) => r.data)
  );

  const handleUpdatedRow = (updated, targetStatus = null) => {
    setData((rows) => rows.map((r) => (r.id === updated.id ? updated : r)));
    if (isAdmin) {
      sendWhatsAppToBooker(updated, targetStatus || updated.status);
    }
  };

  const assign = async (id, email) => {
    try {
      const { data: updated } = await api.put(`/scrap/pickups/${id}/assign`, {
        delivery_email: email,
      });
      setData((rows) => rows.map((r) => (r.id === id ? updated : r)));
      toast.success(`Order ${id} assigned to ${updated.assigned_name}`);
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const adminPay = async (id) => {
    try {
      const { data: updated } = await api.put(`/scrap/pickups/${id}/status`, {
        status: "Completed",
        cash_collected: true,
      });
      toast.success(`Order ${id} payment settled`);
      handleUpdatedRow(updated, "Completed");
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  if (loading && !data) return <LoadingBlock />;
  const all = data || [];
  const districts = [...new Set(all.map((p) => p.district))].sort();
  const rows = all.filter(
    (p) =>
      (status === "All" || p.status === status) &&
      (district === "All" || p.district === district)
  );

  const columns = [
    {
      label: "Order ID",
      render: (p) => <TrackButton id={p.id} onClick={() => setTracking(p.id)} />,
    },
    { label: "Material", key: "material" },
    {
      label: "Weight (kg)",
      render: (p) => (
        <span className="font-mono font-bold text-amber-950">{kg(p.weight_kg)}</span>
      ),
    },
    {
      label: "Total Amount",
      render: (p) => (
        <span className="font-mono font-bold text-amber-950">{inr(p.amount)}</span>
      ),
    },
    {
      label: "Photos",
      render: (p) =>
        p.photos && p.photos.length > 0 ? (
          <button
            type="button"
            onClick={() => setViewPhotos(p.photos)}
            className="flex items-center gap-1 rounded-lg bg-amber-100 border border-amber-300/70 px-2 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-200/80 transition-colors"
          >
            <ImageIcon className="h-3.5 w-3.5 text-amber-700" /> {p.photos.length} photo
            {p.photos.length > 1 ? "s" : ""}
          </button>
        ) : (
          <span className="text-xs text-amber-700/50">No photos</span>
        ),
    },
    { label: "Customer Email", key: "customer_email" },
    {
      label: "District & Address",
      wide: true,
      render: (p) => (
        <>
          <p className="font-medium text-amber-950">{p.district}</p>
          <p className="max-w-[220px] truncate text-xs text-amber-800/70">{p.address}</p>
        </>
      ),
    },
    {
      label: "Status",
      render: (p) => <StatusBadge status={p.status} testId={`pickup-status-${p.id}`} />,
    },
    {
      label: "Actions / Pipeline",
      render: (p) => {
        const active = !FINAL.includes(p.status);
        const isMyAssignment = isDelivery && p.assigned_to === user.email;
        return (
          <div className="flex flex-wrap items-center gap-1.5">
            {p.status === "Pending" && isDelivery && verified && (
              <button
                type="button"
                onClick={() =>
                  api
                    .put(`/scrap/pickups/${p.id}/status`, { status: "Accepted" })
                    .then((res) => {
                      setData((rows) => rows.map((r) => (r.id === p.id ? res.data : r)));
                      toast.success("Order accepted");
                    })
                    .catch((e) => toast.error(formatApiError(e)))
                }
                className="rounded-lg bg-[#FFCA20] border border-amber-400/70 px-2.5 py-1 text-xs font-bold text-amber-950 hover:bg-[#f5be0f] transition-colors"
              >
                Accept
              </button>
            )}
            {p.status === "Accepted" && isMyAssignment && (
              <button
                type="button"
                onClick={() =>
                  api
                    .put(`/scrap/pickups/${p.id}/status`, { status: "In Progress" })
                    .then((res) => {
                      setData((rows) => rows.map((r) => (r.id === p.id ? res.data : r)));
                      toast.success("Started transit");
                    })
                    .catch((e) => toast.error(formatApiError(e)))
                }
                className="rounded-lg bg-amber-950 px-2.5 py-1 text-xs font-semibold text-[#FFCA20] hover:bg-amber-900 transition-colors"
              >
                Start
              </button>
            )}
            {p.status === "In Progress" && isMyAssignment && (
              <button
                type="button"
                onClick={() => setCompleting(p)}
                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 flex items-center gap-1 transition-colors"
              >
                <CheckCircle2 className="h-3 w-3" /> Complete
              </button>
            )}
            {isAdmin && active && (
              <UiSelect
                value={p.status}
                onChange={(v) => {
                  if (v === "Completed") setCompleting(p);
                  else if (v === "Cancelled") setCancelling(p);
                  else
                    api
                      .put(`/scrap/pickups/${p.id}/status`, { status: v })
                      .then((res) => {
                        toast.success(`Pickup ${p.id} updated to ${v}`);
                        handleUpdatedRow(res.data, v);
                      })
                      .catch((e) => toast.error(formatApiError(e)));
                }}
                className="h-8 w-[120px] text-xs"
                options={STATUSES}
              />
            )}
            {active && (isAdmin || (isDelivery && isMyAssignment)) && (
              <button
                type="button"
                onClick={() => setCancelling(p)}
                className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 flex items-center gap-1 transition-colors"
              >
                <XCircle className="h-3 w-3" /> Cancel
              </button>
            )}
            {p.status === "Completed" && (isAdmin || isDelivery) && (
              <button
                type="button"
                onClick={() => setReturning(p)}
                className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 hover:bg-orange-100 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="h-3 w-3" /> Return
              </button>
            )}
            {isAdmin && (
              <button
                type="button"
                data-testid={`whatsapp-pickup-${p.id}`}
                onClick={() => sendWhatsAppToBooker(p)}
                title="Send WhatsApp update to customer who booked"
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <MessageCircle className="h-3 w-3" /> WhatsApp
              </button>
            )}
          </div>
        );
      },
    },
    {
      label: "Date",
      render: (p) => (
        <span className="text-amber-800/75">
          {fmtDate(p.preferred_date || p.created_at)}
        </span>
      ),
    },
  ];

  if (isAdmin) {
    columns.push({
      label: "Assign Partner",
      render: (p) =>
        FINAL.includes(p.status) ? (
          <span className="text-xs text-amber-800/75">{p.assigned_name || "—"}</span>
        ) : (
          <UiSelect
            value={p.assigned_to || ""}
            onChange={(v) => assign(p.id, v)}
            className="h-9 w-[160px] text-xs"
            placeholder="Select partner"
            options={partners.map((d) => ({
              value: d.email,
              label: `${d.name} · ${d.vehicle_number}`,
            }))}
          />
        ),
    });
    columns.push({
      label: "Admin Pay",
      render: (p) =>
        p.payment_status !== "paid" ? (
          <button
            type="button"
            onClick={() => adminPay(p.id)}
            className="rounded-lg bg-[#FFCA20] border border-amber-400/70 px-2.5 py-1 text-xs font-bold text-amber-950 hover:bg-[#f5be0f] flex items-center gap-1 transition-colors"
          >
            <DollarSign className="h-3 w-3" /> Settle
          </button>
        ) : (
          <span className="text-xs font-semibold text-emerald-700">Settled</span>
        ),
    });
  }

  const metrics = [
    {
      label: "Total Volume Amount",
      value: sum(all, (p) => !["Cancelled", "Returned"].includes(p.status)),
      format: "inr",
      hint: `${all.length} orders`,
      key: "total",
    },
    {
      label: "Total Paid / Settled",
      value: sum(all, (p) => p.status === "Completed"),
      format: "inr",
      hint: "Completed orders",
      key: "paid",
    },
    {
      label: "Pending Disbursements",
      value: sum(all, (p) => ["Pending", "Accepted", "In Progress"].includes(p.status)),
      format: "inr",
      hint: "Open orders",
      key: "pending",
    },
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title={mode === "assigned" ? "My Assignments" : "Pickup Requests"}
        subtitle="Live operations pipeline with cancel, return, QR collections, and direct customer WhatsApp updates."
      >
        <LiveSync lastSync={lastSync} onRefresh={refresh} />
      </PageHeader>
      {isDelivery && !verified && (
        <div className="space-y-2 rounded-2xl border border-amber-300/80 bg-amber-50/80 p-3.5">
          <KycBanner kyc={user.kyc} />
          <Link
            to="/dashboard/verification"
            className="text-sm font-bold text-amber-900 underline hover:text-amber-950"
          >
            Go to Verification →
          </Link>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((m, i) => (
          <div
            key={m.key}
            className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1"
          >
            <MetricCard {...m} index={i} testId={`pickups-metric-${m.key}`} />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="real-pickups-table"
          title="Orders"
          columns={columns}
          rows={rows}
          searchKeys={[
            "id",
            "customer_email",
            "material",
            "address",
            "district",
            "assigned_name",
          ]}
          exportName={mode === "assigned" ? "my-assignments" : "all-pickups"}
          exportColumns={PICKUP_COLUMNS}
          filters={
            <>
              <UiSelect
                value={status}
                onChange={setStatus}
                options={["All", ...STATUSES]}
                className="w-[140px]"
              />
              <UiSelect
                value={district}
                onChange={setDistrict}
                options={["All", ...districts]}
                className="w-[150px]"
              />
            </>
          }
        />
      </div>
      {tracking && <PickupTimeline pickupId={tracking} onClose={() => setTracking(null)} />}
      {completing && (
        <PartnerCompleteDialog
          pickup={completing}
          isAdmin={isAdmin}
          onClose={() => setCompleting(null)}
          onSuccess={(u) => handleUpdatedRow(u, "Completed")}
        />
      )}
      {cancelling && (
        <CancelReturnDialog
          pickup={cancelling}
          mode="Cancelled"
          onClose={() => setCancelling(null)}
          onSuccess={(u) => handleUpdatedRow(u, "Cancelled")}
        />
      )}
      {returning && (
        <CancelReturnDialog
          pickup={returning}
          mode="Returned"
          onClose={() => setReturning(null)}
          onSuccess={(u) => handleUpdatedRow(u, "Returned")}
        />
      )}
      {viewPhotos && <PhotosDialog photos={viewPhotos} onClose={() => setViewPhotos(null)} />}
    </div>
  );
}