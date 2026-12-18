import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, XCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api, formatApiError } from "@/lib/api";
import { usePolling } from "@/hooks/usePolling";
import { fmtDate, inputCls } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";
import { PageHeader, LoadingBlock, MetricCard, StatusBadge } from "@/components/reloop/Primitives";
import { DataTable } from "@/components/reloop/DataTable";
import { AuthImage } from "@/components/reloop/Files";

export const KYC_LABELS = {
  not_submitted: "Not Submitted",
  pending: "Under Review",
  verified: "Verified",
  rejected: "Rejected",
};
const DOCS = [
  ["license_file_id", "Driving Licence"],
  ["photo_file_id", "Photo"],
  ["selfie_file_id", "Selfie"],
];

const ReviewDialog = ({ partner, onClose, onDone }) => {
  const [reason, setReason] = useState("");
  const k = partner.kyc;
  const act = async (action) => {
    try {
      await api.put(`/admin/kyc/${partner.id}`, { action, reason });
      toast.success(action === "approve" ? `${partner.name} verified` : `${partner.name} rejected`);
      onDone();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-200 bg-[#FFFDF7] sm:max-w-2xl"
        data-testid="kyc-review-dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-amber-950">Review {partner.name}</DialogTitle>
        </DialogHeader>
        <dl className="grid grid-cols-2 gap-3 rounded-xl border border-amber-200/80 bg-amber-50/50 p-3.5 text-sm sm:grid-cols-3">
          {[
            ["Email", partner.email],
            ["District", k.district],
            ["Mobile", k.phone],
            ["Vehicle", `${k.vehicle_type} · ${k.vehicle_number}`],
            ["Licence No.", k.license_number],
            ["Submitted", fmtDate(k.submitted_at)],
          ].map(([a, b]) => (
            <div key={a}>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-amber-800/80">{a}</dt>
              <dd className="break-words font-mono text-xs font-bold text-amber-950">{b}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 gap-3">
          {DOCS.map(([key, label]) => (
            <div key={key} className="rounded-xl border border-amber-200/80 bg-white p-2">
              <p className="mb-1.5 text-xs font-semibold text-amber-900">{label}</p>
              <AuthImage
                file={{ id: k[key] }}
                className="aspect-square w-full rounded-lg overflow-hidden"
                testId={`kyc-doc-${key}`}
              />
            </div>
          ))}
        </div>
        <Input
          data-testid="kyc-reject-reason-input"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason (required for rejection)"
          className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
        />
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            data-testid="kyc-reject-btn"
            onClick={() => act("reject")}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/60 text-sm font-semibold text-rose-600 hover:bg-rose-100/70 transition-colors cursor-pointer"
          >
            <XCircle className="h-4 w-4" /> Reject
          </button>
          <button
            type="button"
            data-testid="kyc-approve-btn"
            onClick={() => act("approve")}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" /> Approve
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const EXPORT = [
  { label: "Name", key: "name" },
  { label: "Email", key: "email" },
  { label: "District", key: "district" },
  { label: "Status", value: (r) => KYC_LABELS[r.kyc.status] },
  { label: "Vehicle", value: (r) => r.kyc.vehicle_number || "" },
  { label: "Licence", value: (r) => r.kyc.license_number || "" },
  { label: "Submitted", value: (r) => r.kyc.submitted_at || "" },
];

export default function KycReviewView() {
  const [status, setStatus] = useState("all");
  const [reviewing, setReviewing] = useState(null);
  const { data, loading, refresh } = usePolling(() =>
    api
      .get("/admin/kyc")
      .then((r) => r.data.map((p) => ({ ...p, submitted_at: p.kyc.submitted_at, vehicle: p.kyc.vehicle_number })))
  );
  if (loading && !data) return <LoadingBlock />;
  const count = (s) => data.filter((p) => p.kyc.status === s).length;
  const rows = data.filter((p) => status === "all" || p.kyc.status === status);

  const cards = [
    { label: "Under Review", value: count("pending"), format: "number", testId: "kyc-metric-pending" },
    { label: "Verified", value: count("verified"), format: "number", index: 1, testId: "kyc-metric-verified" },
    { label: "Rejected", value: count("rejected"), format: "number", index: 2, testId: "kyc-metric-rejected" },
    { label: "Not Submitted", value: count("not_submitted"), format: "number", index: 3, testId: "kyc-metric-not-submitted" },
  ];

  const columns = [
    {
      label: "Partner",
      render: (p) => (
        <div>
          <p className="font-semibold text-amber-950">{p.name}</p>
          <p className="text-xs text-amber-800/75">{p.email}</p>
        </div>
      ),
    },
    { label: "District", key: "district", className: "text-amber-950" },
    {
      label: "Vehicle",
      render: (p) => <span className="font-mono font-bold text-amber-950">{p.kyc.vehicle_number || "—"}</span>,
    },
    {
      label: "Licence",
      render: (p) => <span className="font-mono text-xs text-amber-900">{p.kyc.license_number || "—"}</span>,
    },
    { label: "Status", render: (p) => <StatusBadge status={KYC_LABELS[p.kyc.status]} testId={`kyc-status-${p.email}`} /> },
    { label: "Submitted", render: (p) => <span className="text-amber-800/75">{fmtDate(p.kyc.submitted_at)}</span> },
    {
      label: "Action",
      render: (p) =>
        p.kyc.status === "not_submitted" ? (
          <span className="text-xs text-amber-700/55">Awaiting documents</span>
        ) : (
          <button
            type="button"
            data-testid={`kyc-review-btn-${p.email}`}
            onClick={() => setReviewing(p)}
            className="rounded-lg bg-[#FFCA20] border border-amber-400/70 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-[#f5be0f] transition-colors cursor-pointer"
          >
            Review
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title="Partner Verification"
        subtitle="Verify delivery partners' licence, photo, selfie and vehicle before they can take pickups."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.testId} className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1">
            <MetricCard {...c} />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="kyc-table"
          title={`${rows.length} delivery partners`}
          columns={columns}
          rows={rows}
          dateKey="submitted_at"
          searchKeys={["name", "email", "district", "vehicle"]}
          exportName="partner-verification"
          exportColumns={EXPORT}
          filters={
            <UiSelect
              testId="kyc-status-filter"
              value={status}
              onChange={setStatus}
              className="w-[160px]"
              options={[
                { value: "all", label: "All statuses" },
                ...Object.entries(KYC_LABELS).map(([value, label]) => ({ value, label })),
              ]}
            />
          }
        />
      </div>
      {reviewing && (
        <ReviewDialog
          partner={reviewing}
          onClose={() => setReviewing(null)}
          onDone={() => {
            setReviewing(null);
            refresh();
          }}
        />
      )}
    </div>
  );
}