import { api } from "@/lib/api";
import { usePolling } from "@/hooks/usePolling";
import { inr, kg, fmtDate } from "@/lib/format";
import { PageHeader, LoadingBlock, MetricCard, OrderId } from "@/components/reloop/Primitives";
import { LiveSync } from "@/components/reloop/LiveSync";
import { DataTable } from "@/components/reloop/DataTable";

const MAT_COLS = [
  { label: "Material", key: "material" },
  { label: "Orders", key: "orders" },
  { label: "Kg Diverted", key: "kg" },
  { label: "CO2 Saved (kg)", key: "co2_saved_kg" },
];
const CERT_COLS = [
  { label: "Certificate", key: "id" },
  { label: "Order ID", key: "order_id" },
  { label: "Material", key: "material" },
  { label: "Kg", key: "kg" },
  { label: "Customer", key: "customer_email" },
  { label: "Issued", key: "issued_at" },
];
const MONTH_COLS = [
  { label: "Month", key: "month" },
  { label: "Orders", key: "orders" },
  { label: "Kg", key: "kg" },
  { label: "Amount (INR)", key: "amount" },
];

const mono = (fmt, k, cls = "font-bold text-amber-950") => (r) => (
  <span className={`font-mono ${cls}`}>{fmt ? fmt(r[k]) : r[k]}</span>
);

const MAT_TABLE = [
  { label: "Material", key: "material", className: "font-medium text-amber-950" },
  { label: "Orders", render: mono(null, "orders", "text-amber-900") },
  { label: "Kg Diverted", render: mono(kg, "kg") },
  { label: "CO₂ Saved", render: mono(kg, "co2_saved_kg", "font-bold text-emerald-700") },
];

const MONTH_TABLE = [
  { label: "Month", render: mono(null, "month", "font-semibold text-amber-950") },
  { label: "Orders", render: mono(null, "orders", "text-amber-900") },
  { label: "Kg", render: mono(kg, "kg", "text-amber-950") },
  { label: "Value", render: mono(inr, "amount") },
];

const CERT_TABLE = [
  { label: "Certificate", render: (c) => <OrderId id={c.id} /> },
  { label: "Order", render: mono(null, "order_id", "text-xs text-amber-900") },
  { label: "Material", key: "material", className: "text-amber-950" },
  { label: "Weight", render: mono(kg, "kg") },
  { label: "Customer", key: "customer_email", className: "text-amber-900" },
  { label: "Issued", render: (c) => <span className="text-amber-800/75">{fmtDate(c.issued_at)}</span> },
];

export default function ComplianceView() {
  const { data, loading, refresh, lastSync } = usePolling(() => api.get("/compliance").then((r) => r.data));
  if (loading && !data) return <LoadingBlock />;
  const s = data.summary;

  const cards = [
    { label: "Waste Diverted", value: s.kg_diverted, format: "kg", hint: "Completed pickups", testId: "compliance-kg" },
    { label: "CO₂ Saved", value: s.co2_saved_kg, format: "kg", hint: "Estimated emissions avoided", index: 1, testId: "compliance-co2" },
    { label: "Completion Rate", value: `${s.completion_rate}%`, format: "text", hint: `${s.total_orders} total orders`, index: 2, testId: "compliance-completion" },
    { label: "Cancellation Rate", value: `${s.cancellation_rate}%`, format: "text", index: 3, testId: "compliance-cancellation" },
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title="Compliance & ESG Reports"
        subtitle="Landfill diversion, carbon savings and recycling certificates from completed pickups."
      >
        <LiveSync lastSync={lastSync} onRefresh={refresh} />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.testId} className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-1">
            <MetricCard {...c} />
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
          <DataTable
            testId="compliance-material-table"
            title="Diversion by Material"
            rowKey="material"
            columns={MAT_TABLE}
            rows={data.by_material}
            dateKey={null}
            searchKeys={["material"]}
            exportName="compliance-materials"
            exportColumns={MAT_COLS}
            pageSize={5}
          />
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
          <DataTable
            testId="compliance-monthly-table"
            title="Monthly Summary"
            rowKey="month"
            columns={MONTH_TABLE}
            rows={data.monthly}
            dateKey="month"
            searchKeys={["month"]}
            exportName="compliance-monthly"
            exportColumns={MONTH_COLS}
            pageSize={5}
            emptyText="No completed pickups yet"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-white overflow-hidden">
        <DataTable
          testId="compliance-certificates-table"
          title="Recycling Certificates"
          subtitle="Issued automatically for each completed pickup"
          columns={CERT_TABLE}
          rows={data.certificates}
          dateKey="issued_at"
          searchKeys={["id", "order_id", "material", "customer_email"]}
          exportName="recycling-certificates"
          exportColumns={CERT_COLS}
          emptyText="No completed pickups yet"
        />
      </div>
    </div>
  );
}