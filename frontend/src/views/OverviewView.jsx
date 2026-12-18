import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { usePolling } from "@/hooks/usePolling";
import { useState } from "react";
import { inr, kg, fmtDate, slug } from "@/lib/format";
import { MetricCard, Panel, PageHeader, StatusBadge, LoadingBlock } from "@/components/reloop/Primitives";
import { LiveSync } from "@/components/reloop/LiveSync";
import { DataTable } from "@/components/reloop/DataTable";
import { PickupTimeline, TrackButton } from "@/components/reloop/PickupTimeline";

const SUBTITLES = {
  public: "Track your scrap pickups and earnings in real time.",
  corporate: "Bulk dispatch overview for your organisation.",
  delivery_partner: "Today's pickup demand and disbursement status.",
  partner: "Hub network health across your zones.",
  admin: "Full system oversight across users, revenue and operations.",
};

const CTA = {
  public: { to: "/dashboard/sell", label: "Sell your scrap" },
  corporate: { to: "/dashboard/sell", label: "New bulk pickup" },
  delivery_partner: { to: "/dashboard/pickups", label: "Open pickup board" },
  partner: { to: "/dashboard/areas", label: "Manage zones" },
  admin: { to: "/dashboard/pickups", label: "View all pickups" },
};

const ctaPillCls =
  "inline-flex items-center gap-2 rounded-full bg-[#FFCA20] border border-amber-400/70 px-5 py-2.5 text-sm font-black text-amber-950 shadow-2xs transition hover:bg-[#f5be0f]";

const Bars = ({ rows, valueKey, labelKey, fmt }) => {
  const max = Math.max(1, ...rows.map((r) => r[valueKey]));
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <div key={r[labelKey]} data-testid={`bar-${slug(r[labelKey])}`}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="font-semibold text-amber-950">{r[labelKey]}</span>
            <span className="font-mono font-bold text-amber-950">{fmt(r[valueKey])}</span>
          </div>
          <div className="h-2.5 rounded-full bg-amber-100/90">
            <div
              className="h-2.5 rounded-full bg-[#FFCA20] transition-[width] duration-700"
              style={{ width: `${(r[valueKey] / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const RECENT_COLS = [
  { label: "Order ID", key: "id" },
  { label: "Material", key: "material" },
  { label: "Weight (kg)", key: "weight_kg" },
  { label: "Amount (INR)", key: "amount" },
  { label: "Customer", key: "customer_email" },
  { label: "District", key: "district" },
  { label: "Status", key: "status" },
  { label: "Date", key: "created_at" },
];

export default function OverviewView() {
  const { user } = useAuth();
  const [tracking, setTracking] = useState(null);
  const { data, loading, lastSync, refresh } = usePolling(() =>
    api.get("/scrap/dashboard/summary").then((r) => r.data)
  );

  if (loading && !data) return <LoadingBlock />;
  if (!data) return null;

  const cta = CTA[user.role];
  const recentCols = [
    { label: "Order ID", render: (p) => <TrackButton id={p.id} onClick={() => setTracking(p.id)} /> },
    { label: "Material", key: "material", className: "text-amber-950" },
    { label: "Weight", render: (p) => <span className="font-mono font-bold text-amber-950">{kg(p.weight_kg)}</span> },
    {
      label: "Amount",
      render: (p) => <span className="font-mono font-bold text-amber-950">{inr(p.amount)}</span>,
    },
    { label: "District", key: "district", className: "text-amber-950" },
    { label: "Status", render: (p) => <StatusBadge status={p.status} /> },
    { label: "Date", render: (p) => <span className="text-amber-800/75">{fmtDate(p.created_at)}</span> },
  ];

  return (
    <div className="space-y-8 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      {/* Top Amber Spotlight Strip */}
      <div className="rounded-3xl bg-amber-950 px-6 py-5 text-amber-50 shadow-sm border border-amber-800/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#FFCA20] px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-950">
              SCRAPFLOW
            </span>
            <span className="text-xs font-medium text-amber-100/90 sm:text-sm">
              ScrapFlow Circular Operations · LiveSync Active
            </span>
          </div>
          <span className="font-mono text-xs font-bold text-[#FFCA20]">
            {user.role?.replace("_", " ").toUpperCase()}
          </span>
        </div>
      </div>

      <PageHeader
        title={`Welcome back, ${(user.name || "").split(" ")[0]}`}
        subtitle={SUBTITLES[user.role]}
      >
        <LiveSync lastSync={lastSync} onRefresh={refresh} />
        <Link to={cta.to} className={ctaPillCls} data-testid="overview-cta-btn">
          {cta.label} <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.cards.map((c, i) => (
          <div key={c.key} className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1">
            <MetricCard {...c} index={i} testId={`metric-${c.key}`} />
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel
            title="Material Mix"
            subtitle="Recycled volume by material"
            className="border-0 shadow-none"
            testId="material-mix-panel"
          >
            <Bars rows={data.by_material} valueKey="kg" labelKey="material" fmt={kg} />
          </Panel>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel
            title="Order Pipeline"
            subtitle={`${data.total_orders} orders`}
            className="border-0 shadow-none"
            testId="status-pipeline-panel"
          >
            <ul className="space-y-3">
              {data.by_status.map((s) => (
                <li
                  key={s.status}
                  className="flex items-center justify-between rounded-xl border border-amber-200/70 bg-amber-50/60 px-3.5 py-2.5"
                >
                  <StatusBadge status={s.status} />
                  <span
                    className="font-mono text-lg font-black text-amber-950"
                    data-testid={`pipeline-count-${slug(s.status)}`}
                  >
                    {s.count}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      {data.by_district.length > 0 && (
        <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel
            title="District Performance"
            subtitle="Volume and value by district"
            className="border-0 shadow-none"
            testId="district-panel"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.by_district.map((d) => (
                <div
                  key={d.district}
                  className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 transition hover:border-amber-400 hover:bg-amber-100/50"
                >
                  <p className="text-sm font-bold text-amber-950">{d.district}</p>
                  <p className="mt-2 font-mono text-xl font-black text-amber-950">{kg(d.kg)}</p>
                  <p className="mt-0.5 text-xs font-medium text-amber-800/75">
                    {d.orders} orders · {inr(d.amount)}
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}

      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="recent-activity-panel"
          title="Recent Activity"
          subtitle="Latest pickup requests"
          columns={recentCols}
          rows={data.recent}
          searchKeys={["id", "material", "district", "status"]}
          exportName="recent-pickups"
          exportColumns={RECENT_COLS}
          pageSize={5}
          emptyText="No pickups yet"
        />
      </div>

      {tracking && <PickupTimeline pickupId={tracking} onClose={() => setTracking(null)} />}
    </div>
  );
}