import { useState } from "react";
import { toast } from "sonner";
import { Image as ImageIcon, MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { usePolling } from "@/hooks/usePolling";
import { inr, kg, fmtDate, STATUSES, slug, inputCls } from "@/lib/format";
import { PageHeader, StatusBadge, LoadingBlock } from "@/components/reloop/Primitives";
import { LiveSync } from "@/components/reloop/LiveSync";
import { DataTable } from "@/components/reloop/DataTable";
import { PickupTimeline, TrackButton } from "@/components/reloop/PickupTimeline";
import { payOnline } from "@/lib/razorpay";
import { UiSelect } from "@/components/reloop/Fields";
import { sendWelcomeWhatsApp } from "@/lib/whatsapp";

function ScrapflowBrandRecordBanner() {
  return (
    <div className="relative mb-6 overflow-hidden rounded-3xl border border-amber-200/90 bg-gradient-to-b from-[#FFFDF8] via-[#FFFDF2] to-[#FFF9E6] px-6 py-8 text-center shadow-2xs">
      {/* Surrounding yellow scrap outline doodles */}
      <svg
        viewBox="0 0 900 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85 hidden sm:block"
        fill="none"
        stroke="#F5B800"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Top-left paper stack */}
        <g transform="translate(95,16) rotate(-14)">
          <rect x="0" y="0" width="18" height="24" rx="2" />
          <rect x="4" y="3" width="18" height="24" rx="2" fill="#FFFDF8" />
          <line x1="8" y1="9" x2="18" y2="9" />
          <line x1="8" y1="14" x2="18" y2="14" />
        </g>
        {/* Left CPU chip */}
        <g transform="translate(55,58) rotate(-14)">
          <rect x="6" y="6" width="28" height="28" rx="4" />
          <rect x="13" y="13" width="14" height="14" rx="2" />
          <line x1="12" y1="1" x2="12" y2="6" />
          <line x1="20" y1="1" x2="20" y2="6" />
          <line x1="28" y1="1" x2="28" y2="6" />
          <line x1="12" y1="34" x2="12" y2="39" />
          <line x1="20" y1="34" x2="20" y2="39" />
          <line x1="28" y1="34" x2="28" y2="39" />
          <line x1="1" y1="12" x2="6" y2="12" />
          <line x1="1" y1="20" x2="6" y2="20" />
          <line x1="1" y1="28" x2="6" y2="28" />
          <line x1="34" y1="12" x2="39" y2="12" />
          <line x1="34" y1="20" x2="39" y2="20" />
          <line x1="34" y1="28" x2="39" y2="28" />
        </g>
        {/* Top-left cracked monitor */}
        <g transform="translate(152,32) rotate(-6)">
          <rect x="0" y="0" width="44" height="30" rx="4" />
          <polyline points="23,0 19,14 26,17 21,30" />
          <line x1="22" y1="30" x2="22" y2="38" />
          <line x1="13" y1="38" x2="31" y2="38" />
        </g>
        {/* Top-left bottle */}
        <g transform="translate(242,10) rotate(-14)">
          <rect x="6" y="0" width="8" height="6" rx="1.5" />
          <path d="M6 6 L2 14 V34 A3 3 0 0 0 5 37 H15 A3 3 0 0 0 18 34 V14 L14 6 Z" />
          <line x1="2" y1="20" x2="18" y2="20" />
        </g>
        {/* Mid-left tower & bottle */}
        <g transform="translate(64,132) rotate(8)">
          <rect x="0" y="0" width="28" height="48" rx="3" />
          <line x1="6" y1="9" x2="22" y2="9" />
          <line x1="6" y1="15" x2="22" y2="15" />
          <circle cx="14" cy="35" r="4" />
        </g>
        <g transform="translate(116,104) rotate(22)">
          <rect x="5" y="0" width="7" height="5" rx="1.5" />
          <path d="M5 5 L1 12 V29 A3 3 0 0 0 4 32 H13 A3 3 0 0 0 16 29 V12 L12 5 Z" />
        </g>
        {/* Mid-left chip */}
        <g transform="translate(184,112) rotate(-12)">
          <rect x="5" y="5" width="26" height="26" rx="4" />
          <rect x="12" y="12" width="12" height="12" rx="1.5" />
        </g>
        {/* Bottom-left keyboard & carton */}
        <g transform="translate(132,168) rotate(-8)">
          <rect x="0" y="0" width="54" height="22" rx="3" />
          <line x1="8" y1="7" x2="12" y2="7" />
          <line x1="18" y1="7" x2="22" y2="7" />
          <line x1="28" y1="7" x2="32" y2="7" />
          <line x1="38" y1="7" x2="42" y2="7" />
          <line x1="8" y1="15" x2="34" y2="15" />
        </g>
        <g transform="translate(212,162) rotate(-8)">
          <polygon points="6,10 22,4 38,10 22,16" />
          <path d="M6 10 V28 L22 34 L38 28 V10" />
          <line x1="22" y1="16" x2="22" y2="34" />
        </g>
        {/* Bottom bottle */}
        <g transform="translate(422,188) rotate(-8)">
          <rect x="5" y="0" width="7" height="5" rx="1" />
          <path d="M5 5 L1 11 V25 A2.5 2.5 0 0 0 3.5 27.5 H13.5 A2.5 2.5 0 0 0 16 25 V11 L12 5 Z" />
        </g>
        {/* Bottom-right paper stack */}
        <g transform="translate(546,164) rotate(10)">
          <rect x="0" y="0" width="20" height="26" rx="2" />
          <rect x="4" y="4" width="20" height="26" rx="2" fill="#FFFDF8" />
          <line x1="8" y1="11" x2="19" y2="11" />
          <line x1="8" y1="16" x2="19" y2="16" />
        </g>
        {/* Right cartons, cracked laptops, tower, mouse & keyboard */}
        <g transform="translate(612,14) rotate(-8)">
          <polygon points="6,10 22,4 38,10 22,16" />
          <path d="M6 10 V28 L22 34 L38 28 V10" />
          <line x1="22" y1="16" x2="22" y2="34" />
        </g>
        <g transform="translate(682,36) rotate(8)">
          <rect x="5" y="0" width="42" height="28" rx="3" />
          <polyline points="27,0 22,12 30,15 24,28" />
          <path d="M0 28 H52 L47 36 H5 Z" />
        </g>
        <g transform="translate(788,16) rotate(12)">
          <polygon points="5,8 18,3 31,8 18,13" />
          <path d="M5 8 V22 L18 27 L31 22 V8" />
        </g>
        <g transform="translate(814,56) rotate(14)">
          <rect x="4" y="0" width="38" height="26" rx="3" />
          <polyline points="24,0 20,11 27,14 22,26" />
          <path d="M0 26 H46 L42 33 H4 Z" />
        </g>
        <g transform="translate(672,110) rotate(-6)">
          <rect x="0" y="0" width="28" height="48" rx="3" />
          <line x1="6" y1="9" x2="22" y2="9" />
          <line x1="6" y1="15" x2="22" y2="15" />
          <circle cx="14" cy="36" r="4" />
        </g>
        <g transform="translate(762,102) rotate(8)">
          <rect x="0" y="0" width="18" height="24" rx="2" />
          <rect x="4" y="3" width="18" height="24" rx="2" fill="#FFFDF8" />
          <line x1="8" y1="10" x2="18" y2="10" />
        </g>
        <g transform="translate(702,166) rotate(14)">
          <rect x="0" y="10" width="22" height="34" rx="11" />
          <line x1="11" y1="10" x2="11" y2="22" />
          <path d="M11 10 C11 3 22 3 24 0" />
        </g>
        <g transform="translate(772,142) rotate(12)">
          <rect x="0" y="0" width="54" height="22" rx="3" />
          <line x1="8" y1="7" x2="12" y2="7" />
          <line x1="18" y1="7" x2="22" y2="7" />
          <line x1="28" y1="7" x2="32" y2="7" />
          <line x1="38" y1="7" x2="42" y2="7" />
          <line x1="8" y1="15" x2="34" y2="15" />
        </g>
      </svg>

      {/* Center Scrapflow Brand Emblem & Typography */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative inline-flex items-center justify-center mb-1">
          {/* Green leaf accent on top-right edge of hexagon */}
          <svg
            viewBox="0 0 28 24"
            className="w-6 h-5 -mr-2 mb-8 z-10"
            aria-hidden="true"
          >
            <path
              d="M3 20 C5 6, 17 2, 25 3 C23 12, 16 20, 3 20 Z"
              fill="#15803D"
            />
            <path
              d="M4 19 C11 14, 17 9, 23 4"
              stroke="#DCFCE7"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          {/* Yellow Hexagon with Mini Scrap Truck */}
          <svg viewBox="0 0 88 88" className="h-16 w-16" aria-label="Scrapflow emblem">
            <polygon
              points="44,4 79,24 79,64 44,84 9,64 9,24"
              fill="#FFFDF8"
              stroke="#F5B800"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <rect
              x="21"
              y="36"
              width="25"
              height="15"
              rx="2"
              fill="none"
              stroke="#F5B800"
              strokeWidth="2.6"
            />
            <polygon points="24,49 32,40 38,45 43,41 44,49" fill="#F5B800" />
            <path d="M46 35 H56 L61 43 V51 H46 Z" fill="#F5B800" />
            <polygon points="49,38 54,38 57,43 49,43" fill="#FFFDF8" />
            <circle cx="31" cy="54" r="5" fill="#F5B800" />
            <circle cx="53" cy="54" r="5" fill="#F5B800" />
          </svg>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#F5B800]">
          Scrapflow
        </h2>
        <p className="mt-1 text-xs sm:text-sm font-medium text-neutral-600">
          Turning scrap into value
        </p>
        <div className="mt-3 inline-block rounded-full bg-[#F5B800] px-6 py-1.5 text-[11px] sm:text-xs font-black uppercase tracking-[0.16em] text-white shadow-2xs">
          COLLECT · SORT · RECYCLE
        </div>
      </div>
    </div>
  );
}

const PhotosDialog = ({ photos, onClose }) => (
  <Dialog open onOpenChange={onClose}>
    <DialogContent className="max-w-lg rounded-2xl border border-amber-200 bg-[#FFFDF7]">
      <DialogHeader>
        <DialogTitle className="text-amber-950">Your Uploaded Photos</DialogTitle>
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

const CANCEL_REASONS = [
  "Booked by mistake",
  "Customer unavailable",
  "Timing issue",
  "Scrap not ready",
  "Other",
];

const CancelReturnDialog = ({ pickup, mode, onClose, onSuccess }) => {
  const [preset, setPreset] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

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
          <DialogTitle className="text-amber-950">Cancel Pickup ({pickup.id})</DialogTitle>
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
                options={CANCEL_REASONS}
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
              className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 transition-colors"
            >
              Confirm Cancel
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const PayCell = ({ p, onPaid }) => {
  if (p.payment_status === "paid") {
    return (
      <span
        className="text-xs font-semibold text-emerald-700"
        data-testid={`payment-status-${p.id}`}
      >
        Fee paid
      </span>
    );
  }
  if (p.payment_status === "waived") {
    return <span className="text-xs text-amber-800/70">Fee waived</span>;
  }
  if (
    p.payment_status !== "pending" ||
    p.status === "Cancelled" ||
    p.status === "Returned"
  ) {
    return <span className="text-xs text-amber-700/50">No fee</span>;
  }
  if (p.payment_method === "online") {
    return (
      <button
        type="button"
        data-testid={`pay-now-${p.id}`}
        onClick={() => payOnline(p.id, onPaid)}
        className="rounded-lg bg-[#FFCA20] px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-[#f5be0f] border border-amber-400/60 transition-colors"
      >
        Pay {inr(p.service_fee)}
      </button>
    );
  }
  return (
    <span
      className="inline-block rounded-md bg-amber-100/80 px-2 py-0.5 text-xs font-medium text-amber-900"
      data-testid={`payment-status-${p.id}`}
    >
      {inr(p.service_fee)} cash at pickup
    </span>
  );
};

export const PICKUP_COLUMNS = [
  { label: "Order ID", key: "id" },
  { label: "Material", key: "material" },
  { label: "Weight (kg)", key: "weight_kg" },
  { label: "Rate (INR/kg)", key: "rate" },
  { label: "Total Amount (INR)", key: "amount" },
  { label: "Customer Email", key: "customer_email" },
  { label: "District", key: "district" },
  { label: "Address", key: "address" },
  { label: "Status", key: "status" },
  { label: "Assigned To", key: "assigned_to" },
  { label: "Created", key: "created_at" },
];

export default function UserPickupsList() {
  const { user } = useAuth();
  const FINAL_OTP = ["Completed", "Cancelled", "Returned"];
  const [filter, setFilter] = useState("All");
  const [tracking, setTracking] = useState(null);
  const [viewPhotos, setViewPhotos] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const { data, loading, refresh, setData, lastSync } = usePolling(() =>
    api.get("/scrap/pickups/all").then((r) => r.data)
  );

  if (loading && !data) return <LoadingBlock />;
  const list = data || [];
  const rows = list.filter((p) => filter === "All" || p.status === filter);

  const columns = [
    {
      label: "Order ID",
      render: (p) => <TrackButton id={p.id} onClick={() => setTracking(p.id)} />,
    },
    { label: "Material", key: "material" },
    {
      label: "Weight",
      render: (p) => (
        <span className="font-mono font-bold text-amber-950">{kg(p.weight_kg)}</span>
      ),
    },
    {
      label: "Earnings",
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
    {
      label: "District & Address",
      wide: true,
      render: (p) => (
        <>
          <p className="font-medium text-amber-950">{p.district}</p>
          <p className="max-w-[240px] truncate text-xs text-amber-800/70">{p.address}</p>
        </>
      ),
    },
    {
      label: "Status",
      render: (p) => (
        <StatusBadge status={p.status} testId={`user-pickup-status-${p.id}`} />
      ),
    },
    {
      label: "Pickup OTP",
      render: (p) =>
        FINAL_OTP.includes(p.status) ? (
          <span className="text-xs text-amber-700/50">—</span>
        ) : (
          <span
            className="rounded-md bg-amber-950 px-2 py-1 font-mono text-sm font-bold tracking-[0.3em] text-[#FFCA20]"
            data-testid={`pickup-otp-${p.id}`}
          >
            {p.otp}
          </span>
        ),
    },
    { label: "Payment", render: (p) => <PayCell p={p} onPaid={refresh} /> },
    {
      label: "Partner",
      render: (p) =>
        p.assigned_name ? (
          <>
            <p className="text-sm text-amber-950">{p.assigned_name}</p>
            <p className="font-mono text-xs text-amber-800/70">{p.assigned_vehicle}</p>
          </>
        ) : (
          <span className="text-xs text-amber-700/50">Not assigned</span>
        ),
    },
    {
      label: "Date",
      render: (p) => (
        <span className="text-amber-800/75">{fmtDate(p.created_at)}</span>
      ),
    },
    {
      label: "Action",
      render: (p) => (
        <div className="flex items-center gap-1.5">
          {["Pending", "Accepted"].includes(p.status) && (
            <button
              type="button"
              onClick={() => setCancelling(p)}
              data-testid={`cancel-pickup-${p.id}`}
              className="rounded-lg border border-rose-200 bg-rose-50/40 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100/70"
            >
              Cancel
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title="My Pickups"
        subtitle="Status updates from our delivery partners appear here automatically."
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="welcome-whatsapp-btn"
            onClick={() => sendWelcomeWhatsApp(user)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-300 bg-[#FFCA20] px-3 text-xs font-bold text-amber-950 hover:bg-[#f5be0f] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Welcome Chat
          </button>
          <LiveSync lastSync={lastSync} onRefresh={refresh} />
        </div>
      </PageHeader>

      <div className="mb-4 flex flex-wrap gap-2" data-testid="status-filter-tabs">
        {["All", ...STATUSES].map((s) => {
          const active = filter === s;
          const count =
            s === "All" ? list.length : list.filter((p) => p.status === s).length;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              data-testid={`filter-${slug(s)}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#FFCA20] text-amber-950 border border-amber-400 shadow-2xs"
                  : "border border-amber-200 bg-amber-50/60 text-amber-900 hover:bg-amber-100/80"
              }`}
            >
              {s} <span className="ml-1 font-mono opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="user-pickups-table"
          columns={columns}
          rows={rows}
          searchKeys={["id", "material", "district", "address", "assigned_name"]}
          exportName="my-pickups"
          exportColumns={PICKUP_COLUMNS}
          emptyText="No pickups in this view"
        />
      </div>

      {/* Scrapflow Brand Banner Below Table Record */}
      <div className="mt-6">
        <ScrapflowBrandRecordBanner />
      </div>

      {tracking && (
        <PickupTimeline pickupId={tracking} onClose={() => setTracking(null)} />
      )}
      {cancelling && (
        <CancelReturnDialog
          pickup={cancelling}
          mode="Cancelled"
          onClose={() => setCancelling(null)}
          onSuccess={(u) =>
            setData((prev) => (prev || []).map((r) => (r.id === u.id ? u : r)))
          }
        />
      )}
      {viewPhotos && (
        <PhotosDialog photos={viewPhotos} onClose={() => setViewPhotos(null)} />
      )}
    </div>
  );
}