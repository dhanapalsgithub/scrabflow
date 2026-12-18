import { useState } from "react";
import { api } from "@/lib/api";
import { usePolling } from "@/hooks/usePolling";
import { inr, inputCls, slug } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Panel, PageHeader, LoadingBlock } from "@/components/reloop/Primitives";

export default function RatesView() {
  const [qty, setQty] = useState(10);
  const { data, loading } = usePolling(() => api.get("/settings").then((r) => r.data), 30000);
  if (loading && !data) return <LoadingBlock />;

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title="Price Rates"
        subtitle={`Current buyback rates across ${data.service_districts.join(", ")}.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.keys(data.rates).map((m, i) => (
          <div
            key={m}
            className="rise rounded-2xl border border-amber-200 bg-white p-6 shadow-2xs transition hover:border-amber-400 hover:bg-amber-50/40"
            style={{ animationDelay: `${i * 60}ms` }}
            data-testid={`rate-card-${slug(m)}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/80">{m}</p>
              <span className="rounded-full bg-[#FFCA20]/35 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-950">
                LIVE
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-extrabold text-amber-950">
              {inr(data.rates[m])}
              <span className="text-sm font-semibold text-amber-800/70"> /kg</span>
            </p>
            <p className="mt-1 font-mono text-xs text-amber-800/75">
              {inr(data.rates[m] * 1000)} / ton
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
        <Panel
          title="Quick Estimate"
          subtitle="See what your scrap is worth"
          className="border-0 shadow-none"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="w-full md:w-56">
              <Input
                data-testid="rates-qty-input"
                type="number"
                min="0"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className={`${inputCls} border-amber-300 bg-white font-mono font-bold text-amber-950 focus:border-amber-500`}
              />
              <p className="mt-1 text-xs text-amber-800/75">Kilograms</p>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-4">
              {Object.keys(data.rates).map((m) => (
                <div
                  key={m}
                  className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3"
                >
                  <p className="text-xs font-medium text-amber-800/80">{m}</p>
                  <p
                    className="mt-0.5 font-mono text-lg font-extrabold text-amber-950"
                    data-testid={`estimate-${slug(m)}`}
                  >
                    {inr((parseFloat(qty) || 0) * data.rates[m])}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}