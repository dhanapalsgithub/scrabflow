import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { usePolling } from "@/hooks/usePolling";
import { kg, inputCls, btnGhost, slug } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";
import { PageHeader, StatusBadge, LoadingBlock, OrderId, MetricCard } from "@/components/reloop/Primitives";
import { DataTable } from "@/components/reloop/DataTable";
import { LiveSync } from "@/components/reloop/LiveSync";

const EMPTY = { zone_id: "", city: "Chennai", assigned_hub: "", households: 0, daily_volume_kg: 0, status: "Active" };
const COLS = [
  { label: "Zone ID", key: "zone_id" },
  { label: "City/District", key: "city" },
  { label: "Assigned Hub", key: "assigned_hub" },
  { label: "Households", key: "households" },
  { label: "Daily Volume (kg)", key: "daily_volume_kg" },
  { label: "Pickups Mapped", key: "pickups_mapped" },
  { label: "Status", key: "status" },
];

const ZoneDialog = ({ zone, onClose, onSaved, scope }) => {
  const [form, setForm] = useState(zone?.zone_id ? zone : { ...EMPTY, city: scope || EMPTY.city });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const body = {
        ...form,
        households: parseInt(form.households, 10) || 0,
        daily_volume_kg: parseFloat(form.daily_volume_kg) || 0,
      };
      if (zone?.zone_id) await api.put(`/zones/${encodeURIComponent(zone.zone_id)}`, body);
      else await api.post("/zones", body);
      toast.success(`Zone ${body.zone_id} saved`);
      onSaved();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const field = (k, label, type = "text") => (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">{label}</label>
      <Input
        data-testid={`zone-${slug(k)}-input`}
        required
        type={type}
        value={form[k]}
        onChange={set(k)}
        disabled={k === "city" && !!scope}
        className={`${inputCls} border-amber-300 bg-white focus:border-amber-500 text-amber-950`}
      />
    </div>
  );

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="rounded-2xl sm:max-w-lg border border-amber-200 bg-[#FFFDF7]" data-testid="zone-dialog">
        <DialogHeader>
          <DialogTitle className="text-amber-950">{zone?.zone_id ? "Edit Zone" : "Add Zone"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          {field("zone_id", "Zone ID")}
          {field("city", "City / District")}
          {field("assigned_hub", "Assigned Hub")}
          {field("households", "Households", "number")}
          {field("daily_volume_kg", "Daily Volume (kg)", "number")}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">Status</label>
            <UiSelect
              testId="zone-status-select"
              value={form.status}
              onChange={(v) => setForm({ ...form, status: v })}
              options={["Active", "Maintenance", "Inactive"]}
            />
          </div>
          <button
            data-testid="zone-save-btn"
            type="submit"
            disabled={busy}
            className="sm:col-span-2 inline-flex h-11 items-center justify-center rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-5 text-sm font-black text-amber-950 transition-colors cursor-pointer disabled:opacity-50"
          >
            Save Zone
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default function AreaManagementView() {
  const { user } = useAuth();
  const canEdit = ["partner", "admin"].includes(user.role);
  const [editing, setEditing] = useState(null);
  const { data, loading, refresh, lastSync } = usePolling(() => api.get("/zones").then((r) => r.data));

  const remove = async (z) => {
    if (!window.confirm(`Delete ${z.zone_id}?`)) return;
    try {
      await api.delete(`/zones/${encodeURIComponent(z.zone_id)}`);
      toast.success(`Zone ${z.zone_id} deleted`);
      refresh();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  if (loading && !data) return <LoadingBlock />;
  const { zones, metrics: m } = data;
  const cards = [
    { key: "zones", label: "Active Zones", value: m.active_zones, format: "number", hint: `${zones.length} zones total` },
    { key: "mapped", label: "Total Pickups Mapped", value: m.total_pickups_mapped, format: "number", hint: "Within zone cities" },
    { key: "volume", label: "Total Volume (Kg)", value: m.total_volume_kg, format: "kg", hint: "Excluding cancelled" },
    { key: "hub", label: "Hub Status", value: m.hub_status, format: "text", hint: "Live network health" },
  ];

  const columns = [
    { label: "Zone ID", render: (z) => <OrderId id={z.zone_id} /> },
    { label: "City/District", key: "city", className: "font-medium text-amber-950" },
    { label: "Assigned Hub", render: (z) => <span className="text-amber-950">{z.assigned_hub}</span> },
    {
      label: "Households",
      render: (z) => (
        <span className="font-mono font-bold text-amber-950">
          {Number(z.households).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      label: "Daily Volume",
      render: (z) => <span className="font-mono font-bold text-amber-950">{kg(z.daily_volume_kg)}</span>,
    },
    { label: "Pickups", render: (z) => <span className="font-mono text-amber-900">{z.pickups_mapped}</span> },
    { label: "Status", render: (z) => <StatusBadge status={z.status} /> },
  ];

  if (canEdit) {
    columns.push({
      label: "Actions",
      render: (z) => (
        <div className="flex gap-1.5">
          <button
            type="button"
            className={`${btnGhost} h-8 px-2.5 border border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100 transition-colors`}
            onClick={() => setEditing(z)}
            data-testid={`edit-zone-${slug(z.zone_id)}`}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className={`${btnGhost} h-8 px-2.5 border border-rose-200 bg-rose-50/60 text-rose-600 hover:bg-rose-100 transition-colors`}
            onClick={() => remove(z)}
            data-testid={`delete-zone-${slug(z.zone_id)}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    });
  }

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader title="Partner Hub & Area Management" subtitle="Zones, hubs and route coverage across Tamil Nadu.">
        <LiveSync lastSync={lastSync} onRefresh={refresh} />
        {canEdit && (
          <button
            type="button"
            onClick={() => setEditing({})}
            data-testid="add-zone-btn"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Add Zone
          </button>
        )}
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <div key={c.key} className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1">
            <MetricCard {...c} index={i} testId={`area-metric-${c.key}`} />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="zones-table"
          title="Area & Routes"
          subtitle="Zone-level hub assignments"
          rowKey="zone_id"
          columns={columns}
          rows={zones.map((z) => ({ ...z, key: slug(z.zone_id) }))}
          searchKeys={["zone_id", "city", "assigned_hub", "status"]}
          exportName="area-routes"
          exportColumns={COLS}
          emptyText="No zones configured"
        />
      </div>

      {editing && (
        <ZoneDialog
          zone={editing}
          scope={user.role === "admin" && (user.admin_scope || "All") !== "All" ? user.admin_scope : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            refresh();
          }}
        />
      )}
    </div>
  );
}