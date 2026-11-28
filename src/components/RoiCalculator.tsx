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
    <section id="calculator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF9F5] px-3.5 py-1 text-xs font-extrabold text-[#1E9C7A] uppercase">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Library Revenue &amp; Time Estimator</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              See how much fee leakage Jodo Library prevents
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Manual registers miss due dates, allow unbilled extra shift hours, and consume hours
              of follow-ups. Slide your library size to estimate your monthly upside.
            </p>

            <div className="space-y-5 pt-2">
              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-800">
                  <label htmlFor="calc-seats">Total Study Desks</label>
                  <span className="rounded-lg bg-[#EEF3FF] px-2.5 py-0.5 font-extrabold text-[#0F4DD2]">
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
                  className="mt-2 h-2.5 w-full cursor-pointer accent-[#0F4DD2]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-800">
                  <label htmlFor="calc-fee">Average Monthly Seat Fee</label>
                  <span className="rounded-lg bg-[#ECF9F5] px-2.5 py-0.5 font-extrabold text-[#1E9C7A]">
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
                  className="mt-2 h-2.5 w-full cursor-pointer accent-[#26B891]"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-3xl bg-[#090D16] p-6 text-white sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase">
                <IndianRupee className="h-4 w-4 text-[#26B891]" aria-hidden="true" />
                <span>Potential Monthly Collection (100% Occupancy)</span>
              </div>
              <p className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                ₹{monthlyRevenue.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tracked desk-by-desk with automated digital receipts &amp; shift alerts.
              </p>
            </div>

            <div className="rounded-3xl border border-[#26B891]/30 bg-[#ECF9F5] p-5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1E9C7A] uppercase">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <span>Missed Dues Saved</span>
              </div>
              <p className="mt-2 text-2xl font-black text-slate-900">
                +₹{recoveredLeakage.toLocaleString("en-IN")}/mo
              </p>
              <p className="mt-1 text-xs text-slate-600">
                ~8% extra recovered via automated expiry reminders.
              </p>
            </div>

            <div className="rounded-3xl border border-[#0F4DD2]/25 bg-[#EEF3FF] p-5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F4DD2] uppercase">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                <span>Admin Time Saved</span>
              </div>
              <p className="mt-2 text-2xl font-black text-slate-900">{hoursSaved} hrs/mo</p>
              <p className="mt-1 text-xs text-slate-600">
                Zero manual register reconciliation or roll-calling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
