import { useState } from "react";
import { Download, Languages } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { FLOW, GUIDES, manualText } from "@/lib/guides";
import { ROLE_LABELS } from "@/lib/menu";
import { Panel, PageHeader } from "@/components/reloop/Primitives";

const download = (lang) => {
  const blob = new Blob(["\ufeff" + manualText(lang)], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `ReLoop-User-Manual-${lang === "ta" ? "Tamil" : "English"}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

export default function HelpView() {
  const { user } = useAuth();
  const [lang, setLang] = useState("en");
  const [role, setRole] = useState(user.role);
  const flow = FLOW[lang];
  const guide = GUIDES[role][lang];

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader
        title={lang === "ta" ? "உதவி & வழிகாட்டி" : "Help & User Guide"}
        subtitle={lang === "ta" ? "ஒவ்வொரு பயனருக்கான படிப்படியான கையேடு" : "Step-by-step manual for every user type."}
      >
        <button
          type="button"
          onClick={() => setLang(lang === "en" ? "ta" : "en")}
          data-testid="help-language-toggle"
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50/80 hover:bg-amber-100 px-3.5 text-sm font-bold text-amber-950 transition-colors cursor-pointer"
        >
          <Languages className="h-4 w-4 text-amber-800" /> {lang === "en" ? "தமிழ்" : "English"}
        </button>
        <button
          type="button"
          onClick={() => download(lang)}
          data-testid="download-manual-btn"
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer"
        >
          <Download className="h-4 w-4" /> Download Manual
        </button>
      </PageHeader>

      <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
        <Panel title={flow.title} testId="help-flow-panel" className="border-0 shadow-none">
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {flow.steps.map(([t, d], i) => (
              <li
                key={t}
                className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4"
                data-testid={`help-flow-step-${i + 1}`}
              >
                <p className="font-mono text-xs font-bold text-amber-800">
                  STEP {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 text-sm font-bold text-amber-950">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-amber-900/80">{d}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
        <Panel
          title={guide.title}
          subtitle={lang === "ta" ? "பயனர் வகையை தேர்வு செய்யவும்" : "Choose a user type"}
          testId="help-role-guide"
          className="border-0 shadow-none"
          actions={
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(GUIDES).map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    data-testid={`help-role-tab-${r}`}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FFCA20] text-amber-950 border border-amber-400 font-bold shadow-2xs"
                        : "border border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100"
                    }`}
                  >
                    {ROLE_LABELS[r]}
                  </button>
                );
              })}
            </div>
          }
        >
          <ol className="space-y-3">
            {guide.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-100 border border-amber-300/70 font-mono text-xs font-bold text-amber-950">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-amber-950/90">{s}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  );
}