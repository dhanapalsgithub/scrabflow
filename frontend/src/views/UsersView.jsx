import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { usePolling } from "@/hooks/usePolling";
import { ROLE_LABELS } from "@/lib/menu";
import { inr, fmtDate, inputCls, btnGhost } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { UiSelect } from "@/components/reloop/Fields";
import { PageHeader, LoadingBlock, MetricCard } from "@/components/reloop/Primitives";
import { DataTable } from "@/components/reloop/DataTable";

const COLS = [
  { label: "Name", key: "name" },
  { label: "Email", key: "email" },
  { label: "Role", key: "role" },
  { label: "Organization", key: "organization" },
  { label: "District", key: "district" },
  { label: "Admin Scope", key: "admin_scope" },
  { label: "Orders", key: "orders" },
  { label: "Order Value (INR)", key: "order_value" },
  { label: "Active", key: "active" },
  { label: "Last Login", key: "last_login" },
  { label: "Created", key: "created_at" },
];
const EMPTY = {
  name: "",
  email: "",
  password: "",
  role: "public",
  organization: "",
  phone: "",
  district: "",
  admin_scope: "All",
};

const AddUserDialog = ({ onClose, onSaved, headAdmin }) => {
  const [form, setForm] = useState(EMPTY);
  const [districts, setDistricts] = useState([]);
  useEffect(() => {
    api.get("/settings").then((r) => setDistricts(r.data.service_districts));
  }, []);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/users", form);
      toast.success(`User ${form.email} created`);
      onSaved();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="rounded-2xl sm:max-w-lg border border-amber-200 bg-[#FFFDF7]"
        data-testid="add-user-dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-amber-950">Add User</DialogTitle>
        </DialogHeader>
        <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
          <Input
            data-testid="new-user-name"
            required
            placeholder="Full name"
            value={form.name}
            onChange={set("name")}
            className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />
          <Input
            data-testid="new-user-email"
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={set("email")}
            className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />
          <Input
            data-testid="new-user-password"
            required
            minLength={6}
            type="password"
            placeholder="Password (min 6)"
            value={form.password}
            onChange={set("password")}
            className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />
          <UiSelect
            testId="new-user-role"
            value={form.role}
            onChange={(v) => setForm({ ...form, role: v })}
            options={Object.entries(ROLE_LABELS)
              .filter(([v]) => headAdmin || v !== "admin")
              .map(([value, label]) => ({ value, label }))}
          />
          {form.role === "admin" && (
            <UiSelect
              testId="new-user-admin-scope"
              value={form.admin_scope}
              onChange={(v) => setForm({ ...form, admin_scope: v })}
              className="sm:col-span-2"
              options={[
                { value: "All", label: "Head admin — all districts" },
                ...districts.map((d) => ({ value: d, label: `District admin — ${d}` })),
              ]}
            />
          )}
          <Input
            data-testid="new-user-org"
            placeholder="Organization"
            value={form.organization}
            onChange={set("organization")}
            className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />
          <Input
            data-testid="new-user-district"
            placeholder="District"
            value={form.district}
            onChange={set("district")}
            className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
          />
          <button
            data-testid="new-user-save-btn"
            type="submit"
            className="sm:col-span-2 inline-flex h-11 items-center justify-center rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-5 text-sm font-black text-amber-950 transition-colors cursor-pointer"
          >
            Create User
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default function UsersView() {
  const { user: me } = useAuth();
  const [adding, setAdding] = useState(false);
  const [role, setRole] = useState("all");
  const headAdmin = (me.admin_scope || "All") === "All";
  const [districts, setDistricts] = useState([]);
  useEffect(() => {
    api.get("/settings").then((r) => setDistricts(r.data.service_districts));
  }, []);
  const { data, loading, refresh } = usePolling(() => api.get("/admin/users").then((r) => r.data));

  const patch = async (u, body) => {
    try {
      await api.put(`/admin/users/${u.id}`, body);
      toast.success(`Updated ${u.email}`);
      refresh();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };
  const remove = async (u) => {
    if (!window.confirm(`Delete ${u.email}?`)) return;
    try {
      await api.delete(`/admin/users/${u.id}`);
      toast.success(`Deleted ${u.email}`);
      refresh();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  if (loading && !data) return <LoadingBlock />;
  const rows = data.filter((u) => role === "all" || u.role === role);
  const count = (r) => data.filter((u) => u.role === r).length;

  const cards = [
    { label: "Total Users", value: data.length, format: "number", testId: "users-metric-total" },
    {
      label: "Customers",
      value: count("public") + count("corporate"),
      format: "number",
      hint: "Public + Corporate",
      index: 1,
      testId: "users-metric-customers",
    },
    {
      label: "Partners",
      value: count("partner") + count("delivery_partner"),
      format: "number",
      hint: "Hub + Delivery",
      index: 2,
      testId: "users-metric-partners",
    },
    {
      label: "Active Accounts",
      value: data.filter((u) => u.active !== false).length,
      format: "number",
      index: 3,
      testId: "users-metric-active",
    },
  ];

  const columns = [
    {
      label: "User",
      render: (u) => (
        <div>
          <p className="font-semibold text-amber-950">{u.name}</p>
          <p className="text-xs text-amber-800/75">{u.email}</p>
        </div>
      ),
    },
    {
      label: "Role",
      render: (u) => (
        <UiSelect
          testId={`user-role-select-${u.email}`}
          disabled={u.email === me.email || (!headAdmin && u.role === "admin")}
          value={u.role}
          onChange={(v) => patch(u, { role: v })}
          className="h-9 w-[160px] text-xs"
          options={Object.entries(ROLE_LABELS)
            .filter(([v]) => headAdmin || v !== "admin" || u.role === "admin")
            .map(([value, label]) => ({ value, label }))}
        />
      ),
    },
    {
      label: "District / Scope",
      render: (u) =>
        u.role === "admin" && headAdmin && u.email !== me.email ? (
          <UiSelect
            testId={`user-scope-select-${u.email}`}
            value={u.admin_scope || "All"}
            onChange={(v) => patch(u, { admin_scope: v })}
            className="h-9 w-[170px] text-xs"
            options={[
              { value: "All", label: "Head admin (All)" },
              ...districts.map((d) => ({ value: d, label: `District: ${d}` })),
            ]}
          />
        ) : headAdmin && u.role !== "admin" ? (
          <UiSelect
            testId={`user-district-select-${u.email}`}
            value={u.district || ""}
            onChange={(v) => patch(u, { district: v })}
            placeholder="Set district"
            className="h-9 w-[150px] text-xs"
            options={districts}
          />
        ) : (
          <span className="text-sm text-amber-950">
            {u.role === "admin" ? `Admin: ${u.admin_scope || "All"}` : u.district || "—"}
          </span>
        ),
    },
    { label: "Orders", render: (u) => <span className="font-mono font-bold text-amber-950">{u.orders}</span> },
    {
      label: "Order Value",
      render: (u) => <span className="font-mono font-bold text-amber-950">{inr(u.order_value)}</span>,
    },
    { label: "Last Login", render: (u) => <span className="text-amber-800/75">{fmtDate(u.last_login)}</span> },
    {
      label: "Active",
      render: (u) => (
        <Switch
          data-testid={`user-active-toggle-${u.email}`}
          disabled={u.email === me.email}
          checked={u.active !== false}
          onCheckedChange={(v) => patch(u, { active: v })}
        />
      ),
    },
    {
      label: "Delete",
      render: (u) =>
        u.email !== me.email && (
          <button
            type="button"
            className={`${btnGhost} h-8 px-2.5 border border-rose-200 bg-rose-50/50 text-rose-600 hover:bg-rose-100/70 transition-colors`}
            onClick={() => remove(u)}
            data-testid={`delete-user-${u.email}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader title="Users" subtitle="Manage accounts, roles and access across ReLoop.">
        <button
          type="button"
          onClick={() => setAdding(true)}
          data-testid="add-user-btn"
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add User
        </button>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.testId} className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1">
            <MetricCard {...c} />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="users-table"
          title={`${rows.length} users`}
          columns={columns}
          rows={rows}
          rowKey="email"
          searchKeys={["name", "email", "organization", "district"]}
          exportName="users"
          exportColumns={COLS}
          filters={
            <UiSelect
              testId="users-role-filter"
              value={role}
              onChange={setRole}
              className="w-[160px]"
              options={[
                { value: "all", label: "All roles" },
                ...Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
              ]}
            />
          }
        />
      </div>
      {adding && (
        <AddUserDialog
          headAdmin={headAdmin}
          onClose={() => setAdding(false)}
          onSaved={() => {
            setAdding(false);
            refresh();
          }}
        />
      )}
    </div>
  );
}