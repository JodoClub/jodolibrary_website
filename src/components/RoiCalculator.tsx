"use client";

import { useState } from "react";
import { Calculator, Clock3, IndianRupee, TrendingUp } from "lucide-react";

export function RoiCalculator() {
  const [seats, setSeats] = useState(80);
  const [fee, setFee] = useState(1200);

  const monthlyRevenue = seats * fee;
  // Conservative 8% fee leakage / delayed renewals recovered via automated alerts & shift optimization
  const recoveredLeakage = Math.round(monthlyRevenue * 0.08);
  const hoursSaved = Math.max(12, Math.round(seats * 0.35));

  return (
    <section id="calculator" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand-800 uppercase">
                <Calculator className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                <span>Library Revenue &amp; Time Estimator</span>
              </div>
              <h2 className="font-display text-[28px] leading-tight font-bold text-ink sm:text-3xl">
                See how much fee leakage Jodo Library prevents
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                Manual registers miss due dates, allow unbilled extra shift hours, and consume hours
                of follow-ups. Slide your library size to estimate your monthly upside.
              </p>

              <div className="space-y-5 pt-2">
                <div>
                  <div className="flex items-center justify-between text-sm font-medium text-ink">
                    <label htmlFor="calc-seats">Total Study Desks</label>
                    <span className="tabular rounded-md border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
                      {seats} seats
                    </span>
                  </div>
                  <input
                    id="calc-seats"
                    type="range"
                    min={20}
                    max={400}
                    step={10}
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer accent-brand-700"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm font-medium text-ink">
                    <label htmlFor="calc-fee">Average Monthly Seat Fee</label>
                    <span className="tabular rounded-md border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
                      ₹{fee.toLocaleString("en-IN")} / mo
                    </span>
                  </div>
                  <input
                    id="calc-fee"
                    type="range"
                    min={500}
                    max={3000}
                    step={100}
                    value={fee}
                    onChange={(e) => setFee(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer accent-brand-700"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="closing-banner-glow rounded-2xl p-6 text-white shadow-card sm:col-span-2">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-200 uppercase">
                  <IndianRupee className="h-4 w-4 text-brand-300" aria-hidden="true" />
                  <span>Potential Monthly Collection (100% Occupancy)</span>
                </div>
                <p className="font-display tabular mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  ₹{monthlyRevenue.toLocaleString("en-IN")}
                </p>
                <p className="mt-1.5 text-xs text-brand-100/90">
                  Tracked desk-by-desk with automated digital receipts &amp; shift alerts.
                </p>
              </div>

              <div className="rounded-2xl border border-success-200 bg-success-50/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-success-700 uppercase">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  <span>Missed Dues Saved</span>
                </div>
                <p className="font-display tabular mt-2 text-2xl font-bold text-ink">
                  +₹{recoveredLeakage.toLocaleString("en-IN")}/mo
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  ~8% extra recovered via automated expiry reminders.
                </p>
              </div>

              <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  <span>Admin Time Saved</span>
                </div>
                <p className="font-display tabular mt-2 text-2xl font-bold text-ink">
                  {hoursSaved} hrs/mo
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  Zero manual register reconciliation or roll-calling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
