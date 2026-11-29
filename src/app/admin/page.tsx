"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Database,
  GraduationCap,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  API_BASE_URL,
  type AdminOverviewStats,
  type CityMetric,
  type RegisteredLibraryRow,
  PREVIEW_OVERVIEW,
  fetchAdminDashboardOverview,
} from "@/lib/admin-api";

export default function AdminDashboardPage() {
  const [cityFilter, setCityFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [token, setToken] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [statusNote, setStatusNote] = useState<string>(
    "Admin shell ready — connect Spring Boot /super-admin/overview endpoint whenever you are ready to go live.",
  );

  const [stats, setStats] = useState<AdminOverviewStats>(PREVIEW_OVERVIEW);
  const [cities, setCities] = useState<CityMetric[]>([]);
  const [libraries, setLibraries] = useState<RegisteredLibraryRow[]>([]);

  async function handleConnectAndSync(e: React.FormEvent) {
    e.preventDefault();
    setSyncing(true);
    const result = await fetchAdminDashboardOverview(token.trim());
    setStats(result.stats);
    setCities(result.cities);
    setLibraries(result.libraries);
    setStatusNote(
      result.connected
        ? "Connected to live backend Super Admin API."
        : result.error || "API endpoint pending setup.",
    );
    setSyncing(false);
  }

  const filteredLibraries = libraries.filter((lib) => {
    const matchesCity = cityFilter === "ALL" || lib.city === cityFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lib.libraryName.toLowerCase().includes(q) ||
      lib.ownerName.toLowerCase().includes(q) ||
      lib.city.toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  return (
    <>
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="closing-banner-glow flex flex-col justify-between gap-4 rounded-2xl p-6 text-white shadow-card sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-brand-200">
              <ShieldCheck className="h-4 w-4 text-brand-300" aria-hidden="true" />
              <span>www.jodolibrary.in/admin</span>
            </div>
            <h1 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Jodo Library Super Admin Portal
            </h1>
            <p className="mt-1 text-sm text-brand-100">
              Centralized control plane for registered library owners, city-wise growth, and
              student counts.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-white/12 px-4 text-sm font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/20"
          >
            View Public Website
          </Link>
        </div>

        {/* Backend API Connection Bar */}
        <section className="mt-6 rounded-2xl border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-700 uppercase">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>API Integration Status</span>
              </div>
              <p className="text-sm font-medium text-ink">{statusNote}</p>
              <p className="text-xs text-muted">
                Target API Base: <code className="font-mono text-ink-soft">{API_BASE_URL}</code>
              </p>
            </div>

            <form onSubmit={handleConnectAndSync} className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="admin-token" className="sr-only">
                Super Admin Bearer Token
              </label>
              <input
                id="admin-token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste Super Admin JWT (when ready)"
                className="min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-faint sm:w-64"
              />
              <button
                type="submit"
                disabled={syncing}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-700 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{syncing ? "Syncing..." : "Sync Live Data"}</span>
              </button>
            </form>
          </div>
        </section>

        {/* KPI Cards */}
        <section
          aria-label="Platform metrics"
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              label: "Registered Libraries",
              value: stats.totalLibraries,
              icon: Building2,
              tone: "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
            },
            {
              label: "Library Owners",
              value: stats.totalOwners,
              icon: Users,
              tone: "bg-success-50 text-success-700 ring-1 ring-success-100",
            },
            {
              label: "Total Students",
              value: stats.totalStudents,
              icon: GraduationCap,
              tone: "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
            },
            {
              label: "Active Cities",
              value: stats.totalCities,
              icon: MapPin,
              tone: "bg-success-50 text-success-700 ring-1 ring-success-100",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-muted uppercase">
                    {kpi.label}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${kpi.tone}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="font-display tabular mt-3 text-3xl font-bold text-ink">{kpi.value}</p>
              </div>
            );
          })}
        </section>

        {/* City Breakdown + Registered Libraries Table Shell */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-4">
            <h2 className="font-display text-base font-bold text-ink">City-Wise Breakdown</h2>
            <p className="mt-1 text-xs text-muted">
              Libraries &amp; students count per city once live API is connected.
            </p>

            {cities.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-surface-2/60 p-6 text-center text-xs font-medium text-muted">
                No live city data loaded yet. Connect{" "}
                <code className="font-mono text-ink-soft">/super-admin/overview</code> to populate
                city analytics.
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {cities.map((c) => (
                  <li
                    key={c.city}
                    className="flex items-center justify-between rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-ink">{c.city}</span>
                    <span className="tabular text-xs font-medium text-ink-soft">
                      {c.librariesCount} Libs · {c.studentsCount} Students
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6 shadow-card lg:col-span-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-base font-bold text-ink">
                  Registered Library Owners
                </h2>
                <p className="text-xs text-muted">Filter by city, owner name, or library title</p>
              </div>

              <search className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-faint"
                    aria-hidden="true"
                  />
                  <label htmlFor="admin-search" className="sr-only">
                    Search libraries or owners
                  </label>
                  <input
                    id="admin-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search owner or library..."
                    className="min-h-10 rounded-lg border border-line-strong bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-faint"
                  />
                </div>
                <label htmlFor="admin-city-filter" className="sr-only">
                  Filter by city
                </label>
                <select
                  id="admin-city-filter"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="min-h-10 rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium text-ink"
                >
                  <option value="ALL">All Cities</option>
                  {cities.map((c) => (
                    <option key={c.city} value={c.city}>
                      {c.city}
                    </option>
                  ))}
                </select>
              </search>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Registered library owners directory</caption>
                <thead>
                  <tr className="border-b border-line text-xs font-semibold tracking-wide text-muted uppercase">
                    <th scope="col" className="py-3 pr-4">
                      Library
                    </th>
                    <th scope="col" className="py-3 pr-4">
                      Owner
                    </th>
                    <th scope="col" className="py-3 pr-4">
                      City
                    </th>
                    <th scope="col" className="py-3 pr-4">
                      Seats
                    </th>
                    <th scope="col" className="py-3">
                      Students
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLibraries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-xs font-medium text-muted">
                        Waiting for live Super Admin API connection (
                        <code className="font-mono text-ink-soft">
                          GET {API_BASE_URL}/super-admin/overview
                        </code>
                        ).
                      </td>
                    </tr>
                  ) : (
                    filteredLibraries.map((lib) => (
                      <tr key={lib.id} className="border-b border-line">
                        <td className="py-3 pr-4 font-semibold text-ink">{lib.libraryName}</td>
                        <td className="py-3 pr-4 text-ink-soft">{lib.ownerName}</td>
                        <td className="py-3 pr-4 text-ink-soft">{lib.city}</td>
                        <td className="tabular py-3 pr-4 font-medium text-ink">{lib.totalSeats}</td>
                        <td className="tabular py-3 font-semibold text-brand-700">
                          {lib.activeStudents}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
