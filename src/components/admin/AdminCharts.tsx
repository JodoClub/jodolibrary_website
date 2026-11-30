"use client";

import { useState } from "react";
import type {
  AdminOverviewStats,
  AttendanceTrendPoint,
  CityMetric,
  GrowthPoint,
  PaymentModeSplit,
} from "@/lib/admin-api";

interface AdminChartsProps {
  stats: AdminOverviewStats;
  growthSeries: GrowthPoint[];
  attendanceSeries: AttendanceTrendPoint[];
  paymentModeSplit: PaymentModeSplit;
  cities: CityMetric[];
}

const formatInr = (value: number) =>
  `Rs ${Math.round(Number(value || 0)).toLocaleString("en-IN")}`;

export function AdminCharts({
  stats,
  growthSeries,
  attendanceSeries,
  paymentModeSplit,
  cities,
}: AdminChartsProps) {
  const [hoveredGrowthIdx, setHoveredGrowthIdx] = useState<number | null>(
    growthSeries.length > 0 ? growthSeries.length - 1 : null
  );
  const [hoveredAttIdx, setHoveredAttIdx] = useState<number | null>(
    attendanceSeries.length > 0 ? attendanceSeries.length - 1 : null
  );

  // Growth chart scales
  const maxGrowthCount = Math.max(
    1,
    ...growthSeries.map((g) => Math.max(g.newLibraries, g.newStudents))
  );
  const maxRevenue = Math.max(1, ...growthSeries.map((g) => Number(g.revenue || 0)));

  // Attendance chart scales
  const maxAttCount = Math.max(1, ...attendanceSeries.map((a) => a.checkIns));
  const totalCheckIns14d = attendanceSeries.reduce((sum, a) => sum + a.checkIns, 0);

  // Occupancy donut math
  const totalSeats = Math.max(0, stats.totalSeats);
  const occupiedSeats = Math.max(0, Math.min(totalSeats, stats.occupiedSeats));
  const occupancyPct = totalSeats > 0 ? Math.round((occupiedSeats / totalSeats) * 100) : 0;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const occupiedDash = totalSeats > 0 ? (occupiedSeats / totalSeats) * circumference : 0;

  // Payment mode math
  const upiAmount = Number(paymentModeSplit.upiAmount || 0);
  const cashAmount = Number(paymentModeSplit.cashAmount || 0);
  const totalPayAmount = upiAmount + cashAmount;
  const upiPct = totalPayAmount > 0 ? Math.round((upiAmount / totalPayAmount) * 100) : 0;
  const cashPct = totalPayAmount > 0 ? 100 - upiPct : 0;

  const activeGrowth =
    hoveredGrowthIdx !== null && growthSeries[hoveredGrowthIdx]
      ? growthSeries[hoveredGrowthIdx]
      : null;
  const activeAtt =
    hoveredAttIdx !== null && attendanceSeries[hoveredAttIdx]
      ? attendanceSeries[hoveredAttIdx]
      : null;

  const maxCityRevenue = Math.max(1, ...cities.map((c) => Number(c.totalRevenue || 0)));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* 1. 6-Month Platform Growth & Revenue Chart */}
      <article className="rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
              Platform Growth Trend
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">
              6-Month Owners, Students &amp; Revenue
            </h3>
          </div>
          {activeGrowth && (
            <div className="rounded-xl border border-brand-200 bg-brand-50/70 px-3.5 py-2 text-xs">
              <span className="font-bold text-ink">{activeGrowth.label}:</span>{" "}
              <span className="text-brand-800">{activeGrowth.newLibraries} libraries</span> •{" "}
              <span className="text-info-700">{activeGrowth.newStudents} students</span> •{" "}
              <span className="font-semibold text-ink tabular">
                {formatInr(activeGrowth.revenue)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-brand-600" /> New Libraries
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-info-600" /> New Students
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-warning-600" /> Revenue Trend (Rs)
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label="6-month platform growth bar and revenue trend chart"
            className="h-60 w-full min-w-[460px]"
          >
            {/* Horizontal Grid */}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = 195 - t * 155;
              return (
                <line
                  key={t}
                  x1="36"
                  x2="616"
                  y1={y}
                  y2={y}
                  stroke="#e4e7ec"
                  strokeDasharray={t === 0 ? undefined : "4 4"}
                  strokeWidth="1"
                />
              );
            })}

            {growthSeries.map((pt, idx) => {
              const slotW = 560 / Math.max(1, growthSeries.length);
              const centerX = 46 + idx * slotW + slotW / 2;
              const libH = Math.max(4, (pt.newLibraries / maxGrowthCount) * 145);
              const stuH = Math.max(4, (pt.newStudents / maxGrowthCount) * 145);
              const isSelected = hoveredGrowthIdx === idx;

              return (
                <g
                  key={pt.monthKey}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredGrowthIdx(idx)}
                  onFocus={() => setHoveredGrowthIdx(idx)}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={centerX - 38}
                    y="24"
                    width="76"
                    height="185"
                    rx="10"
                    fill={isSelected ? "rgba(16, 117, 105, 0.06)" : "transparent"}
                  />
                  {/* Libraries bar */}
                  <rect
                    x={centerX - 20}
                    y={195 - (pt.newLibraries === 0 ? 2 : libH)}
                    width="16"
                    height={pt.newLibraries === 0 ? 2 : libH}
                    rx="4"
                    fill="#107569"
                  />
                  {/* Students bar */}
                  <rect
                    x={centerX + 2}
                    y={195 - (pt.newStudents === 0 ? 2 : stuH)}
                    width="16"
                    height={pt.newStudents === 0 ? 2 : stuH}
                    rx="4"
                    fill="#1570ef"
                  />
                  <text
                    x={centerX}
                    y="218"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={isSelected ? "700" : "500"}
                    fill={isSelected ? "#101828" : "#667085"}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            {/* Revenue polyline overlay */}
            {growthSeries.length > 1 && (
              <polyline
                fill="none"
                stroke="#d97706"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={growthSeries
                  .map((pt, idx) => {
                    const slotW = 560 / Math.max(1, growthSeries.length);
                    const centerX = 46 + idx * slotW + slotW / 2;
                    const y = 195 - (Number(pt.revenue || 0) / maxRevenue) * 145;
                    return `${centerX},${y}`;
                  })
                  .join(" ")}
              />
            )}

            {growthSeries.map((pt, idx) => {
              const slotW = 560 / Math.max(1, growthSeries.length);
              const centerX = 46 + idx * slotW + slotW / 2;
              const y = 195 - (Number(pt.revenue || 0) / maxRevenue) * 145;
              return (
                <circle
                  key={`dot-${pt.monthKey}`}
                  cx={centerX}
                  cy={y}
                  r={hoveredGrowthIdx === idx ? 5.5 : 4}
                  fill="#ffffff"
                  stroke="#d97706"
                  strokeWidth="2.5"
                />
              );
            })}
          </svg>
        </div>
      </article>

      {/* 2. Seat Occupancy Donut & Subscription Status */}
      <article className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
            Capacity Utilization
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-ink">
            Seat Occupancy &amp; Plans
          </h3>
        </div>

        <div className="my-5 flex items-center justify-center gap-6">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 132 132" className="h-36 w-36 -rotate-90">
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#e4e7ec"
                strokeWidth="14"
              />
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#107569"
                strokeWidth="14"
                strokeDasharray={`${occupiedDash} ${circumference}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <p className="font-display text-2xl font-bold text-ink tabular">{occupancyPct}%</p>
              <p className="text-[11px] font-medium text-muted">Occupied</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <p className="text-muted">Occupied Desks</p>
              <p className="font-display text-base font-bold text-ink tabular">
                {stats.occupiedSeats.toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-muted">Vacant Desks</p>
              <p className="font-display text-base font-bold text-brand-700 tabular">
                {stats.availableSeats.toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-muted">Active / Expired Plans</p>
              <p className="font-semibold text-ink tabular">
                {stats.activeSubscriptions} active / {stats.expiredSubscriptions} expired
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface-2/60 p-3 text-xs text-muted">
          Total Desk Inventory:{" "}
          <strong className="text-ink tabular">{stats.totalSeats.toLocaleString("en-IN")} seats</strong>{" "}
          across <strong className="text-ink tabular">{stats.totalLibraries} libraries</strong>
        </div>
      </article>

      {/* 3. 14-Day Attendance Trend */}
      <article className="rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
              Daily Engagement
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">
              14-Day Check-In Pulse ({totalCheckIns14d.toLocaleString("en-IN")} punches)
            </h3>
          </div>
          {activeAtt && (
            <div className="rounded-xl border border-line bg-surface-2 px-3 py-1.5 text-xs">
              <span className="font-semibold text-ink">{activeAtt.label}:</span>{" "}
              <span className="font-bold text-brand-700 tabular">{activeAtt.checkIns} check-ins</span>
            </div>
          )}
        </div>

        <div className="mt-5">
          <svg
            viewBox="0 0 580 175"
            role="img"
            aria-label="14-day student attendance check-ins bar chart"
            className="h-44 w-full"
          >
            {[0, 0.5, 1].map((t) => {
              const y = 140 - t * 110;
              return (
                <line
                  key={t}
                  x1="12"
                  x2="568"
                  y1={y}
                  y2={y}
                  stroke="#e4e7ec"
                  strokeDasharray={t === 0 ? undefined : "4 4"}
                  strokeWidth="1"
                />
              );
            })}

            {attendanceSeries.map((pt, idx) => {
              const step = 548 / Math.max(1, attendanceSeries.length);
              const x = 18 + idx * step;
              const barW = Math.max(12, step - 10);
              const barH = Math.max(4, (pt.checkIns / maxAttCount) * 108);
              const isSelected = hoveredAttIdx === idx;
              return (
                <g
                  key={pt.date}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredAttIdx(idx)}
                  onFocus={() => setHoveredAttIdx(idx)}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={x}
                    y={140 - (pt.checkIns === 0 ? 3 : barH)}
                    width={barW}
                    height={pt.checkIns === 0 ? 3 : barH}
                    rx="5"
                    fill={isSelected ? "#0e9384" : "#107569"}
                    opacity={isSelected ? 1 : 0.78}
                  />
                  {(idx % 2 === 0 || idx === attendanceSeries.length - 1) && (
                    <text
                      x={x + barW / 2}
                      y="162"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={isSelected ? "700" : "500"}
                      fill={isSelected ? "#101828" : "#667085"}
                    >
                      {pt.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </article>

      {/* 4. Payment Mode Mix & City Breakdown */}
      <article className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
            Revenue &amp; Geography
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-ink">
            Payment Split &amp; Top Cities
          </h3>

          {/* Payment Split Bar */}
          <div className="mt-4 rounded-xl border border-line bg-surface-2/50 p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-brand-800">
                UPI / QR ({paymentModeSplit.upiCount} txns • {upiPct}%)
              </span>
              <span className="text-info-700">
                Cash / Direct ({paymentModeSplit.cashCount} txns • {cashPct}%)
              </span>
            </div>
            <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-surface-2">
              <div
                style={{ width: `${totalPayAmount > 0 ? upiPct : 50}%` }}
                className="bg-brand-600 transition-all"
              />
              <div
                style={{ width: `${totalPayAmount > 0 ? cashPct : 50}%` }}
                className="bg-info-600 transition-all"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-muted tabular">
              <span>{formatInr(upiAmount)}</span>
              <span>{formatInr(cashAmount)}</span>
            </div>
          </div>

          {/* City Bars */}
          <div className="mt-5 space-y-3">
            {cities.slice(0, 5).map((city) => {
              const pct = Math.max(
                8,
                Math.round((Number(city.totalRevenue || 0) / maxCityRevenue) * 100)
              );
              const occ =
                city.totalSeats > 0 ? Math.round((city.occupiedSeats / city.totalSeats) * 100) : 0;
              return (
                <div key={city.city} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">
                      {city.city}{" "}
                      <span className="font-normal text-muted">
                        ({city.librariesCount} hubs • {occ}% full)
                      </span>
                    </span>
                    <span className="font-semibold text-ink tabular">
                      {formatInr(city.totalRevenue)}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-brand-600"
                    />
                  </div>
                </div>
              );
            })}
            {cities.length === 0 && (
              <p className="text-xs text-muted">No city distribution metrics recorded yet.</p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
