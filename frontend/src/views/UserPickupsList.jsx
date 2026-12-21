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
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Welcome WhatsApp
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
