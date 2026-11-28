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

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#090D16] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold text-[#26B891]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>www.jodolibrary.in/admin</span>
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Jodo Library Super Admin Portal
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Centralized control plane for registered library owners, city-wise growth, and
              student counts.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/15"
          >
            View Public Website
          </Link>
        </div>

        {/* Backend API Connection Bar */}
        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F4DD2] uppercase">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>API Integration Status</span>
              </div>
              <p className="text-sm font-semibold text-slate-700">{statusNote}</p>
              <p className="text-xs text-slate-500">
                Target API Base: <code className="font-mono text-slate-800">{API_BASE_URL}</code>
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
                className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm sm:w-64"
              />
              <button
                type="submit"
                disabled={syncing}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F4DD2] px-4 text-sm font-extrabold text-white hover:bg-[#0A3EB2] disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} aria-hidden="true" />
                <span>{syncing ? "Syncing..." : "Sync Live Data"}</span>
              </button>
            </form>
          </div>
        </section>

        {/* KPI Cards */}
        <section aria-label="Platform metrics" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Registered Libraries", value: stats.totalLibraries, icon: Building2, tone: "text-[#0F4DD2] bg-[#EEF3FF]" },
            { label: "Library Owners", value: stats.totalOwners, icon: Users, tone: "text-[#1E9C7A] bg-[#ECF9F5]" },
            { label: "Total Students", value: stats.totalStudents, icon: GraduationCap, tone: "text-[#0F4DD2] bg-[#EEF3FF]" },
            { label: "Active Cities", value: stats.totalCities, icon: MapPin, tone: "text-[#1E9C7A] bg-[#ECF9F5]" },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="rounded-3xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-500 uppercase">{kpi.label}</span>
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${kpi.tone}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-black text-slate-900">{kpi.value}</p>
              </div>
            );
          })}
        </section>

        {/* City Breakdown + Registered Libraries Table Shell */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-4">
            <h2 className="text-base font-black text-slate-900">City-Wise Breakdown</h2>
            <p className="mt-1 text-xs text-slate-500">
              Libraries &amp; students count per city once live API is connected.
            </p>

            {cities.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs font-semibold text-slate-500">
                No live city data loaded yet. Connect <code className="font-mono">/super-admin/overview</code> to populate city analytics.
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {cities.map((c) => (
                  <li
                    key={c.city}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm"
                  >
                    <span className="font-extrabold text-slate-900">{c.city}</span>
                    <span className="text-xs font-bold text-slate-600">
                      {c.librariesCount} Libs · {c.studentsCount} Students
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-black text-slate-900">Registered Library Owners</h2>
                <p className="text-xs text-slate-500">Filter by city, owner name, or library title</p>
              </div>

              <search className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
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
                    className="min-h-[40px] rounded-xl border border-slate-300 pr-3 pl-9 text-sm"
                  />
                </div>
                <label htmlFor="admin-city-filter" className="sr-only">
                  Filter by city
                </label>
                <select
                  id="admin-city-filter"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold"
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
                  <tr className="border-b border-slate-200 text-xs font-extrabold text-slate-500 uppercase">
                    <th scope="col" className="py-3 pr-4">Library</th>
                    <th scope="col" className="py-3 pr-4">Owner</th>
                    <th scope="col" className="py-3 pr-4">City</th>
                    <th scope="col" className="py-3 pr-4">Seats</th>
                    <th scope="col" className="py-3">Students</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLibraries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-xs font-semibold text-slate-500">
                        Waiting for live Super Admin API connection (
                        <code className="font-mono">GET {API_BASE_URL}/super-admin/overview</code>).
                      </td>
                    </tr>
                  ) : (
                    filteredLibraries.map((lib) => (
                      <tr key={lib.id} className="border-b border-slate-100">
                        <td className="py-3 pr-4 font-bold text-slate-900">{lib.libraryName}</td>
                        <td className="py-3 pr-4 text-slate-600">{lib.ownerName}</td>
                        <td className="py-3 pr-4 text-slate-600">{lib.city}</td>
                        <td className="py-3 pr-4 font-semibold text-slate-800">{lib.totalSeats}</td>
                        <td className="py-3 font-extrabold text-[#0F4DD2]">{lib.activeStudents}</td>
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
