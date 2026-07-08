"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Sparkles, FileText } from "lucide-react";
import { track } from "@/lib/analytics";

const IDP_URL = "https://idp.nulfinity.com";

type Field = { key: string; value: string; conf: number };
type Sample = {
  id: string;
  label: string;
  docTitle: string;
  docSubtitle: string;
  rows: { label: string; amount: string }[];
  fields: Field[];
};

const SAMPLES: Sample[] = [
  {
    id: "invoice",
    label: "Invoice",
    docTitle: "Acme Supplies Ltd",
    docSubtitle: "Invoice #INV-2048",
    rows: [
      { label: "Steel fixings (x120)", amount: "$4,200.00" },
      { label: "Freight & handling", amount: "$680.00" },
      { label: "Assembly service", amount: "$6,352.00" },
    ],
    fields: [
      { key: "Vendor", value: "Acme Supplies Ltd", conf: 99 },
      { key: "Invoice No.", value: "INV-2048", conf: 100 },
      { key: "Invoice Date", value: "14 Jun 2026", conf: 98 },
      { key: "Subtotal", value: "$11,232.00", conf: 99 },
      { key: "Tax (GST)", value: "$1,248.00", conf: 97 },
      { key: "Total Due", value: "$12,480.00", conf: 99 },
      { key: "Due Date", value: "14 Jul 2026", conf: 96 },
    ],
  },
  {
    id: "bank",
    label: "Bank Statement",
    docTitle: "First National Bank",
    docSubtitle: "Account ••••4821 — June 2026",
    rows: [
      { label: "Opening balance", amount: "$18,240.10" },
      { label: "Deposits (12)", amount: "+$9,410.00" },
      { label: "Withdrawals (27)", amount: "−$19,230.00" },
    ],
    fields: [
      { key: "Account Holder", value: "Nulfinity Technologies", conf: 99 },
      { key: "Account No.", value: "••••4821", conf: 100 },
      { key: "Period", value: "Jun 2026", conf: 99 },
      { key: "Opening Balance", value: "$18,240.10", conf: 98 },
      { key: "Closing Balance", value: "$8,420.10", conf: 99 },
      { key: "Transactions", value: "39", conf: 95 },
    ],
  },
  {
    id: "resume",
    label: "Resume",
    docTitle: "Priya Sharma",
    docSubtitle: "Senior Data Engineer",
    rows: [
      { label: "Experience", amount: "8 yrs" },
      { label: "Skills listed", amount: "12" },
      { label: "Education", amount: "M.Tech" },
    ],
    fields: [
      { key: "Full Name", value: "Priya Sharma", conf: 99 },
      { key: "Title", value: "Senior Data Engineer", conf: 97 },
      { key: "Experience", value: "8 years", conf: 96 },
      { key: "Top Skills", value: "Python, Spark, SQL", conf: 94 },
      { key: "Education", value: "M.Tech, IIT Delhi", conf: 98 },
      { key: "Email", value: "priya.s@email.com", conf: 100 },
    ],
  },
];

function confColor(conf: number) {
  if (conf >= 98) return "text-green-700 bg-green-100";
  if (conf >= 95) return "text-blue-700 bg-blue-100";
  return "text-amber-700 bg-amber-100";
}

export function TryItDemo() {
  const [active, setActive] = useState(0);
  const sample = SAMPLES[active];

  function launch(source: string) {
    track.tryTool(`try_it_${source}`);
    window.open(IDP_URL, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            <Sparkles size={15} /> Try It Yourself
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See Your Documents Turn Into Data
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Pick a document type below to preview how Nulfinity extracts structured fields with confidence scores. Ready to run your own? Launch the live tool.
          </p>
        </div>

        {/* Sample selector tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {SAMPLES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                i === active
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Demo panel */}
        <div className="grid lg:grid-cols-2 gap-6 items-stretch max-w-5xl mx-auto">
          {/* Document preview */}
          <button
            onClick={() => launch("document")}
            className="group relative text-left bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 p-6 overflow-hidden hover:border-blue-300 transition-colors"
            aria-label="Launch the live extraction tool"
          >
            <span className="absolute top-4 right-4 z-10 text-[10px] font-semibold uppercase tracking-wide text-gray-400 border border-dashed border-gray-300 rounded-full px-2 py-0.5">
              Raw Document
            </span>
            {/* Scan sweep */}
            <span
              className="pointer-events-none absolute left-0 right-0 h-px z-10"
              style={{
                background: "linear-gradient(to right, transparent, #1a8dff, #49a4fd, #1a8dff, transparent)",
                boxShadow: "0 0 8px 3px rgba(73,164,253,0.6)",
                animation: "scanLine 2.6s linear infinite",
              }}
            />
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                <FileText className="text-blue-600" size={18} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm leading-tight">{sample.docTitle}</p>
                <p className="text-xs text-gray-500">{sample.docSubtitle}</p>
              </div>
            </div>
            <div className="space-y-2">
              {sample.rows.map((r, i) => (
                <div key={i} className="flex items-center justify-between text-sm border-b border-gray-100 pb-2">
                  <span className="text-gray-600">{r.label}</span>
                  <span className="font-medium text-gray-800">{r.amount}</span>
                </div>
              ))}
              <div className="pt-2 space-y-1.5">
                <div className="h-2 bg-gray-200 rounded w-11/12" />
                <div className="h-2 bg-gray-200 rounded w-3/4" />
                <div className="h-2 bg-gray-200 rounded w-4/5" />
              </div>
            </div>
          </button>

          {/* Extracted fields */}
          <div className="relative bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 rounded-full px-2.5 py-1">
                <Sparkles size={11} /> Extracted Data
              </span>
              <span className="text-[11px] text-gray-400">confidence</span>
            </div>
            <div className="space-y-2.5">
              {sample.fields.map((f) => (
                <div key={f.key} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide leading-none mb-0.5">{f.key}</p>
                    <p className="text-sm font-semibold text-gray-800 truncate">{f.value}</p>
                  </div>
                  <span className={`flex-shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold rounded-full px-2 py-0.5 ${confColor(f.conf)}`}>
                    <Check size={10} /> {f.conf}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <button
            onClick={() => launch("cta")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
          >
            Try It Live on Your Own Documents <ArrowUpRight size={18} />
          </button>
          <p className="mt-3 text-sm text-gray-500">
            Opens the Nulfinity IDP app — no credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
