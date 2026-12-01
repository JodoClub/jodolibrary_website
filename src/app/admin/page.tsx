"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  IndianRupee,
  KeyRound,
  LogOut,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { AdminCharts } from "@/components/admin/AdminCharts";
import { AdminDetailDialog, type DetailDialogTarget } from "@/components/admin/AdminDetailDialog";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";
import { AdminSubscriptionsPanel } from "@/components/admin/AdminSubscriptionsPanel";
import {
  ApiError,
  clearStoredSession,
  createAdminCoupon,
  fetchAdminSubscriptions,
  fetchSuperAdminOverview,
  grantAdminFreeTrial,
  loadStoredSession,
  loginSuperAdmin,
  logoutSuperAdmin,
  saveStoredSession,
  toggleAdminCoupon,
  toggleLibraryStatus,
  toggleUserStatus,
  updateSuperAdminPassword,
  type AdminSubscriptionOverviewResponse,
  type AdminUserInfo,
  type CreateCouponPayload,
  type LibraryOwnerRow,
  type SuperAdminOverviewResponse,
} from "@/lib/admin-api";

type AdminTab = "overview" | "subscriptions" | "libraries" | "students" | "collections";

const formatInr = (value: number | null | undefined) =>
  `Rs ${Math.round(Number(value ?? 0)).toLocaleString("en-IN")}`;

const formatDate = (value: string | null | undefined) => {
  if (!value) return "N/A";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = String(value ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function AdminDashboardPage() {
  const [hydrated, setHydrated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUserInfo | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [data, setData] = useState<SuperAdminOverviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [dialogTarget, setDialogTarget] = useState<DetailDialogTarget>(null);

  // Filters for Libraries & Owners tab
  const [libQuery, setLibQuery] = useState("");
  const [libCityFilter, setLibCityFilter] = useState("ALL");
  const [libStatusFilter, setLibStatusFilter] = useState("ALL");

  // Filters for Students Directory tab
  const [stuQuery, setStuQuery] = useState("");
  const [stuStatusFilter, setStuStatusFilter] = useState("ALL");

  // Subscriptions & Coupons state
  const [subData, setSubData] = useState<AdminSubscriptionOverviewResponse | null>(null);
  const [subLoading, setSubLoading] = useState(false);
  const [subStatusFilter, setSubStatusFilter] = useState("ALL");
  const [subSearchQuery, setSubSearchQuery] = useState("");

  const loadSubscriptions = useCallback(async (jwt: string, statusFilter = subStatusFilter, query = subSearchQuery) => {
    setSubLoading(true);
    try {
      const res = await fetchAdminSubscriptions(jwt, statusFilter, query);
      setSubData(res);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to load subscriptions data.",
      });
    } finally {
      setSubLoading(false);
    }
  }, [subStatusFilter, subSearchQuery]);

  const loadDashboard = useCallback(async (jwt: string) => {
    setLoading(true);
    setFetchError(null);
    try {
      const [overview, subs] = await Promise.all([
        fetchSuperAdminOverview(jwt),
        fetchAdminSubscriptions(jwt, "ALL", "").catch(() => null),
      ]);
      setData(overview);
      if (subs) setSubData(subs);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        clearStoredSession();
        setToken(null);
        setAdminUser(null);
        setData(null);
        setAuthError("Your admin session expired. Please sign in again.");
      } else {
        setFetchError(err instanceof Error ? err.message : "Failed to load admin analytics.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const stored = loadStoredSession();
    if (stored) {
      setToken(stored.token);
      setAdminUser(stored.admin);
      void loadDashboard(stored.token);
    }
    setHydrated(true);
  }, [loadDashboard]);

  async function handleLogin(email: string, password: string) {
    setAuthError(null);
    const resp = await loginSuperAdmin(email, password);
    saveStoredSession(resp.token, resp.admin);
    setToken(resp.token);
    setAdminUser(resp.admin);
    await loadDashboard(resp.token);
  }

  async function handleLogout() {
    if (token) {
      await logoutSuperAdmin(token);
    } else {
      clearStoredSession();
    }
    setToken(null);
    setAdminUser(null);
    setData(null);
    setToastMsg(null);
  }

  async function handleToggleLibrary(library: LibraryOwnerRow) {
    if (!token) return;
    try {
      const res = await toggleLibraryStatus(token, library.id, !library.isActive);
      setToastMsg({ type: "ok", text: `${library.libraryName}: ${res.message}` });
      await loadDashboard(token);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update library status.",
      });
    }
  }

  async function handleToggleUser(userId: string, currentlyActive: boolean, label: string) {
    if (!token) return;
    try {
      const res = await toggleUserStatus(token, userId, !currentlyActive);
      setToastMsg({ type: "ok", text: `${label}: ${res.message}` });
      await loadDashboard(token);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update account status.",
      });
    }
  }

  async function handleChangePassword(currentPassword: string, newPassword: string) {
    if (!token) throw new Error("Not authenticated");
    const res = await updateSuperAdminPassword(token, currentPassword, newPassword);
    setToastMsg({ type: "ok", text: res.message });
    return res.message;
  }

  async function handleGrantTrial(libraryId: string, months: number, notes?: string) {
    if (!token) return;
    try {
      const res = await grantAdminFreeTrial(token, libraryId, months, notes);
      setToastMsg({ type: "ok", text: res.message });
      await loadSubscriptions(token);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to grant free trial.",
      });
    }
  }

  async function handleCreateCoupon(payload: CreateCouponPayload) {
    if (!token) return;
    try {
      const created = await createAdminCoupon(token, payload);
      setToastMsg({ type: "ok", text: `Coupon ${created.code} created!` });
      await loadSubscriptions(token);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to create coupon.",
      });
    }
  }

  async function handleToggleCoupon(couponId: string, active: boolean) {
    if (!token) return;
    try {
      const res = await toggleAdminCoupon(token, couponId, active);
      setToastMsg({ type: "ok", text: res.message });
      await loadSubscriptions(token);
    } catch (err) {
      setToastMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update coupon.",
      });
    }
  }

  const cityOptions = useMemo(() => {
    if (!data) return [];
    const set = new Set(data.libraries.map((l) => l.city).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [data]);

  const filteredLibraries = useMemo(() => {
    if (!data) return [];
    const q = libQuery.trim().toLowerCase();
    return data.libraries.filter((lib) => {
      if (libCityFilter !== "ALL" && lib.city !== libCityFilter) return false;
      if (libStatusFilter === "ACTIVE" && !lib.isActive) return false;
      if (libStatusFilter === "SUSPENDED" && lib.isActive) return false;
      if (libStatusFilter === "UPI_MISSING" && lib.upiConfigured) return false;
      if (!q) return true;
      return (
        lib.libraryName.toLowerCase().includes(q) ||
        (lib.branchName ?? "").toLowerCase().includes(q) ||
        lib.ownerName.toLowerCase().includes(q) ||
        (lib.ownerEmail ?? "").toLowerCase().includes(q) ||
        (lib.ownerMobile ?? "").toLowerCase().includes(q) ||
        lib.city.toLowerCase().includes(q) ||
        lib.address.toLowerCase().includes(q)
      );
    });
  }, [data, libQuery, libCityFilter, libStatusFilter]);

  const filteredStudents = useMemo(() => {
    if (!data) return [];
    const q = stuQuery.trim().toLowerCase();
    return data.students.filter((stu) => {
      if (stuStatusFilter === "ACTIVE" && stu.membershipStatus !== "ACTIVE") return false;
      if (stuStatusFilter === "EXPIRED" && stu.membershipStatus !== "EXPIRED") return false;
      if (stuStatusFilter === "NOT_ENROLLED" && stu.membershipStatus !== "NOT_ENROLLED") return false;
      if (stuStatusFilter === "DUE" && stu.paymentStatus !== "DUE") return false;
      if (!q) return true;
      return (
        stu.fullName.toLowerCase().includes(q) ||
        stu.studentCode.toLowerCase().includes(q) ||
        (stu.phone ?? "").toLowerCase().includes(q) ||
        (stu.email ?? "").toLowerCase().includes(q) ||
        (stu.examCategory ?? "").toLowerCase().includes(q) ||
        (stu.libraryName ?? "").toLowerCase().includes(q)
      );
    });
  }, [data, stuQuery, stuStatusFilter]);

  function exportCurrentCsv() {
    if (!data) return;
    if (activeTab === "students") {
      const headers = [
        "Student Code",
        "Name",
        "Phone",
        "Email",
        "Exam",
        "Library",
        "Seat",
        "Membership Status",
        "Valid Till",
        "Payment Status",
        "Attendance Days",
        "Account Active",
      ];
      const rows = filteredStudents.map((s) =>
        [
          s.studentCode,
          s.fullName,
          s.phone,
          s.email,
          s.examCategory,
          s.libraryName ?? "Unenrolled",
          s.seatLabel ?? "-",
          s.membershipStatus,
          s.validTill ?? "-",
          s.paymentStatus,
          s.totalAttendanceDays,
          s.isActive ? "Yes" : "Suspended",
        ]
          .map(escapeCsvCell)
          .join(",")
      );
      downloadCsv([headers.join(","), ...rows].join("\n"), "jodolibrary-students-directory.csv");
      return;
    }

    const headers = [
      "Library Name",
      "Branch",
      "Owner Name",
      "Owner Email",
      "Owner Mobile",
      "City",
      "Total Seats",
      "Occupied Seats",
      "Active Students",
      "This Month Collected (Rs)",
      "Total Collected (Rs)",
      "UPI Configured",
      "Status",
    ];
    const rows = filteredLibraries.map((l) =>
      [
        l.libraryName,
        l.branchName ?? "-",
        l.ownerName,
        l.ownerEmail ?? "-",
        l.ownerMobile ?? "-",
        l.city,
        l.totalSeats,
        l.occupiedSeats,
        l.activeStudents,
        l.thisMonthCollected,
        l.totalCollected,
        l.upiConfigured ? l.upiId ?? "Yes" : "No",
        l.isActive ? "Active" : "Suspended",
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    downloadCsv([headers.join(","), ...rows].join("\n"), "jodolibrary-owners.csv");
  }

  function downloadCsv(csvText: string, filename: string) {
    const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-[75vh] bg-canvas px-4 py-8 sm:px-6 lg:py-10">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to JodoLibrary home
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Company Super Admin Portal
            </span>
          </div>

          {!hydrated ? (
            <div className="rounded-3xl border border-line bg-surface p-12 text-center text-sm text-muted shadow-card">
              Checking admin session...
            </div>
          ) : !token || !adminUser ? (
            <AdminLoginCard onLogin={handleLogin} externalError={authError} />
          ) : (
            <>
              {/* Top Command Banner */}
              <section className="closing-banner-glow rounded-3xl p-6 text-white shadow-pop sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-brand-200 uppercase">
                      Live Company Operations • {adminUser.email}
                    </p>
                    <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      Welcome, {adminUser.fullName}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-brand-100/90">
                      Unified platform oversight across every registered study library owner,
                      student enrollment, seat utilization, daily attendance pulse, and fee audit.
                    </p>
                    {data && (
                      <p className="mt-2 text-xs text-brand-200/80">
                        Last synced: {new Date(data.generatedAt).toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => token && loadDashboard(token)}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 disabled:opacity-60"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                      <span>{loading ? "Syncing..." : "Refresh"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={exportCurrentCsv}
                      disabled={!data}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 disabled:opacity-60"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export CSV</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDialogTarget({ kind: "password" })}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Security</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 shadow-xs hover:bg-brand-50"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </section>

              {toastMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-sm ${
                    toastMsg.type === "ok"
                      ? "border-success-200 bg-success-50 text-success-700"
                      : "border-danger-200 bg-danger-50 text-danger-700"
                  }`}
                >
                  <span>{toastMsg.text}</span>
                  <button
                    type="button"
                    onClick={() => setToastMsg(null)}
                    className="text-xs font-semibold underline"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {fetchError && (
                <div
                  role="alert"
                  className="rounded-xl border border-danger-200 bg-danger-50 p-4 text-sm text-danger-700"
                >
                  {fetchError}
                </div>
              )}

              {loading && !data ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-32 animate-pulse rounded-2xl border border-line bg-surface p-5"
                    />
                  ))}
                </div>
              ) : data ? (
                <>
                  {/* KPI Cards */}
                  <section
                    aria-label="Platform key performance metrics"
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Library Hubs &amp; Owners</span>
                        <Building2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {data.stats.totalLibraries.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {data.stats.activeLibraries} active hubs • {data.stats.totalOwners} unique
                        owners • {data.stats.totalCities} cities
                      </p>
                    </article>

                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Students Platform-Wide</span>
                        <Users className="h-4 w-4 text-info-600" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {data.stats.totalStudents.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {data.stats.enrolledStudents} actively enrolled in a desk seat
                      </p>
                    </article>

                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Seat Inventory &amp; Fill</span>
                        <MapPin className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {data.stats.occupiedSeats.toLocaleString("en-IN")}{" "}
                        <span className="text-base font-medium text-muted">
                          / {data.stats.totalSeats.toLocaleString("en-IN")}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {data.stats.totalSeats > 0
                          ? Math.round((data.stats.occupiedSeats / data.stats.totalSeats) * 100)
                          : 0}
                        % platform-wide desk utilization
                      </p>
                    </article>

                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Total Fee Volume</span>
                        <IndianRupee className="h-4 w-4 text-success-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {formatInr(data.stats.totalRevenue)}
                      </p>
                      <p className="mt-1 text-xs text-success-700 font-medium tabular">
                        {formatInr(data.stats.thisMonthRevenue)} collected this month
                      </p>
                    </article>

                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Today Check-Ins</span>
                        <Activity className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {data.stats.todayAttendanceCount.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Live QR &amp; manual punches recorded today
                      </p>
                    </article>

                    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                      <div className="flex items-center justify-between text-muted">
                        <span className="text-xs font-semibold uppercase">Pending Fee Reviews</span>
                        <Clock className="h-4 w-4 text-warning-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-display text-3xl font-bold text-ink tabular">
                        {data.stats.pendingPaymentRequests.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Student UPI / Cash claims awaiting owner action
                      </p>
                    </article>
                  </section>

                  {/* Section Switcher Tabs */}
                  <nav
                    aria-label="Admin dashboard sections"
                    className="flex flex-wrap gap-2 rounded-2xl border border-line bg-surface p-2 shadow-card"
                  >
                    {[
                      { id: "overview" as const, label: "Overview & Analytics" },
                      {
                        id: "subscriptions" as const,
                        label: `Subscriptions & Revenue (${subData?.subscriptions.length ?? data.libraries.length})`,
                      },
                      {
                        id: "libraries" as const,
                        label: `Library Owners (${data.libraries.length})`,
                      },
                      {
                        id: "students" as const,
                        label: `Students Directory (${data.students.length})`,
                      },
                      {
                        id: "collections" as const,
                        label: `Collections & Audit (${data.recentCollections.length})`,
                      },
                    ].map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          aria-current={active ? "page" : undefined}
                          className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? "bg-brand-700 text-white shadow-xs"
                              : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </nav>

                  {/* Tab 1: Overview & Graphical Analytics */}
                  {activeTab === "overview" && (
                    <section aria-label="Graphical analytics overview" className="space-y-6">
                      <AdminCharts
                        stats={data.stats}
                        growthSeries={data.growthSeries}
                        attendanceSeries={data.attendanceSeries}
                        paymentModeSplit={data.paymentModeSplit}
                        cities={data.cities}
                      />

                      <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h2 id="city-breakdown-title" className="font-display text-lg font-bold text-ink">
                              City-Wise Network Summary
                            </h2>
                            <p className="text-xs text-muted">
                              Combined footprint of registered owners, active students, seat capacity, and collections.
                            </p>
                          </div>
                        </div>
                        <div
                          tabIndex={0}
                          role="region"
                          aria-labelledby="city-breakdown-title"
                          className="admin-table-wrapper mt-4 border border-line"
                        >
                          <table className="admin-table text-sm">
                            <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                              <tr>
                                <th className="px-4 py-3">City</th>
                                <th className="px-4 py-3">Libraries</th>
                                <th className="px-4 py-3">Owners</th>
                                <th className="px-4 py-3">Active Students</th>
                                <th className="px-4 py-3">Seat Fill</th>
                                <th className="px-4 py-3">Total Revenue</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                              {data.cities.map((c) => {
                                const fillPct =
                                  c.totalSeats > 0
                                    ? Math.round((c.occupiedSeats / c.totalSeats) * 100)
                                    : 0;
                                return (
                                  <tr key={c.city} className="hover:bg-surface-2/60">
                                    <td data-label="City" className="px-4 py-3 font-semibold text-ink">
                                      {c.city}
                                    </td>
                                    <td data-label="Libraries" className="px-4 py-3 tabular text-ink-soft">
                                      {c.librariesCount}
                                    </td>
                                    <td data-label="Owners" className="px-4 py-3 tabular text-ink-soft">
                                      {c.ownersCount}
                                    </td>
                                    <td data-label="Active Students" className="px-4 py-3 tabular text-ink-soft">
                                      {c.studentsCount}
                                    </td>
                                    <td data-label="Seat Fill" className="px-4 py-3 tabular text-ink-soft">
                                      {c.occupiedSeats} / {c.totalSeats} ({fillPct}%)
                                    </td>
                                    <td
                                      data-label="Total Revenue"
                                      className="px-4 py-3 font-semibold text-brand-700 tabular"
                                    >
                                      {formatInr(c.totalRevenue)}
                                    </td>
                                  </tr>
                                );
                              })}
                              {data.cities.length === 0 && (
                                <tr>
                                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                                    No cities recorded yet.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Tab 1b: Subscriptions, Trials, Revenue & Coupons */}
                  {activeTab === "subscriptions" && (
                    <AdminSubscriptionsPanel
                      data={subData}
                      loading={subLoading}
                      statusFilter={subStatusFilter}
                      searchQuery={subSearchQuery}
                      onStatusFilterChange={(next) => {
                        setSubStatusFilter(next);
                        if (token) void loadSubscriptions(token, next, subSearchQuery);
                      }}
                      onSearchQueryChange={(q) => {
                        setSubSearchQuery(q);
                        if (token) void loadSubscriptions(token, subStatusFilter, q);
                      }}
                      onGrantTrial={handleGrantTrial}
                      onCreateCoupon={handleCreateCoupon}
                      onToggleCoupon={handleToggleCoupon}
                    />
                  )}

                  {/* Tab 2: Library Owners & Hubs */}
                  {activeTab === "libraries" && (
                    <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                      <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <h2 id="owners-directory-title" className="font-display text-lg font-bold text-ink">
                            Library Owners &amp; Study Hubs
                          </h2>
                          <p className="text-xs text-muted">
                            Inspect any owner, monitor seat utilization &amp; UPI QR readiness, or activate/suspend a library.
                          </p>
                        </div>
                      </div>

                      <search className="mt-4 grid gap-3 sm:grid-cols-12">
                        <div className="sm:col-span-6">
                          <label htmlFor="lib-search-input" className="mb-1 block text-xs font-semibold text-ink">
                            Search Library, Owner, Phone or City
                          </label>
                          <div className="relative">
                            <Search
                              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle"
                              aria-hidden="true"
                            />
                            <input
                              id="lib-search-input"
                              type="search"
                              value={libQuery}
                              onChange={(e) => setLibQuery(e.target.value)}
                              placeholder="Search library name, owner email, phone..."
                              className="w-full rounded-xl border border-line-strong bg-surface py-2 pr-3 pl-9 text-sm text-ink placeholder:text-subtle focus:border-brand-600 focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="lib-city-select" className="mb-1 block text-xs font-semibold text-ink">
                            City Filter
                          </label>
                          <select
                            id="lib-city-select"
                            value={libCityFilter}
                            onChange={(e) => setLibCityFilter(e.target.value)}
                            className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                          >
                            <option value="ALL">All Cities</option>
                            {cityOptions.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="lib-status-select" className="mb-1 block text-xs font-semibold text-ink">
                            Status &amp; Readiness
                          </label>
                          <select
                            id="lib-status-select"
                            value={libStatusFilter}
                            onChange={(e) => setLibStatusFilter(e.target.value)}
                            className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                          >
                            <option value="ALL">All Libraries</option>
                            <option value="ACTIVE">Active Hubs Only</option>
                            <option value="SUSPENDED">Suspended Only</option>
                            <option value="UPI_MISSING">Missing Owner UPI Setup</option>
                          </select>
                        </div>
                      </search>

                      <div
                        tabIndex={0}
                        role="region"
                        aria-labelledby="owners-directory-title"
                        className="admin-table-wrapper mt-5 border border-line"
                      >
                        <table className="admin-table text-sm">
                          <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                            <tr>
                              <th className="px-4 py-3">Library Hub</th>
                              <th className="px-4 py-3">Owner</th>
                              <th className="px-4 py-3">City</th>
                              <th className="px-4 py-3">Seats &amp; Students</th>
                              <th className="px-4 py-3">Collected</th>
                              <th className="px-4 py-3">UPI &amp; Status</th>
                              <th className="px-4 py-3 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {filteredLibraries.map((lib) => {
                              const fillPct =
                                lib.totalSeats > 0
                                  ? Math.round((lib.occupiedSeats / lib.totalSeats) * 100)
                                  : 0;
                              return (
                                <tr key={lib.id} className="hover:bg-surface-2/60">
                                  <td data-label="Library Hub" className="px-4 py-3.5">
                                    <p className="font-semibold text-ink">{lib.libraryName}</p>
                                    <p className="text-xs text-muted">
                                      {lib.branchName || lib.area || "Main Branch"} • Joined{" "}
                                      {formatDate(lib.createdAt)}
                                    </p>
                                  </td>
                                  <td data-label="Owner" className="px-4 py-3.5">
                                    <p className="font-medium text-ink">{lib.ownerName}</p>
                                    <p className="text-xs text-muted">
                                      {lib.ownerMobile || lib.ownerEmail || "No contact"}
                                    </p>
                                  </td>
                                  <td data-label="City" className="px-4 py-3.5 text-ink-soft">
                                    {lib.city}
                                  </td>
                                  <td data-label="Seats & Students" className="px-4 py-3.5 tabular">
                                    <p className="font-medium text-ink">
                                      {lib.occupiedSeats} / {lib.totalSeats} seats ({fillPct}%)
                                    </p>
                                    <p className="text-xs text-muted">{lib.activeStudents} active students</p>
                                  </td>
                                  <td data-label="Collected" className="px-4 py-3.5 tabular">
                                    <p className="font-semibold text-brand-700">
                                      {formatInr(lib.totalCollected)}
                                    </p>
                                    <p className="text-xs text-muted">
                                      {formatInr(lib.thisMonthCollected)} this mo
                                    </p>
                                  </td>
                                  <td data-label="UPI & Status" className="px-4 py-3.5">
                                    <div className="flex flex-wrap gap-1.5">
                                      <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                          lib.isActive
                                            ? "border border-success-200 bg-success-50 text-success-700"
                                            : "border border-danger-200 bg-danger-50 text-danger-700"
                                        }`}
                                      >
                                        {lib.isActive ? (
                                          <>
                                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Active
                                          </>
                                        ) : (
                                          <>
                                            <ShieldAlert className="h-3 w-3" aria-hidden="true" /> Suspended
                                          </>
                                        )}
                                      </span>
                                      <span
                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                          lib.upiConfigured
                                            ? "border border-brand-200 bg-brand-50 text-brand-800"
                                            : "border border-warning-200 bg-warning-50 text-warning-700"
                                        }`}
                                      >
                                        {lib.upiConfigured ? "UPI Ready" : "No UPI"}
                                      </span>
                                    </div>
                                  </td>
                                  <td data-label="Action" className="px-4 py-3.5 text-right">
                                    <button
                                      type="button"
                                      onClick={() => setDialogTarget({ kind: "library", data: lib })}
                                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-brand-800 hover:bg-brand-50"
                                    >
                                      Inspect
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                            {filteredLibraries.length === 0 && (
                              <tr>
                                <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted">
                                  No libraries match the selected filters.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {/* Tab 3: Students Directory */}
                  {activeTab === "students" && (
                    <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                      <div>
                        <h2 id="students-directory-title" className="font-display text-lg font-bold text-ink">
                          Platform Students Directory
                        </h2>
                        <p className="text-xs text-muted">
                          Search across all registered aspirants, check seat assignments, fee status, attendance consistency, and account status.
                        </p>
                      </div>

                      <search className="mt-4 grid gap-3 sm:grid-cols-12">
                        <div className="sm:col-span-8">
                          <label htmlFor="stu-search-input" className="mb-1 block text-xs font-semibold text-ink">
                            Search Student Name, Code, Phone, Exam or Library
                          </label>
                          <div className="relative">
                            <Search
                              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle"
                              aria-hidden="true"
                            />
                            <input
                              id="stu-search-input"
                              type="search"
                              value={stuQuery}
                              onChange={(e) => setStuQuery(e.target.value)}
                              placeholder="Search JODO-STU-..., mobile, UPSC, library name..."
                              className="w-full rounded-xl border border-line-strong bg-surface py-2 pr-3 pl-9 text-sm text-ink placeholder:text-subtle focus:border-brand-600 focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="sm:col-span-4">
                          <label htmlFor="stu-status-select" className="mb-1 block text-xs font-semibold text-ink">
                            Membership / Fee Filter
                          </label>
                          <select
                            id="stu-status-select"
                            value={stuStatusFilter}
                            onChange={(e) => setStuStatusFilter(e.target.value)}
                            className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                          >
                            <option value="ALL">All Students</option>
                            <option value="ACTIVE">Active Membership</option>
                            <option value="DUE">Fee Due / Expiring Soon</option>
                            <option value="EXPIRED">Expired Membership</option>
                            <option value="NOT_ENROLLED">Not Enrolled Yet</option>
                          </select>
                        </div>
                      </search>

                      <div
                        tabIndex={0}
                        role="region"
                        aria-labelledby="students-directory-title"
                        className="admin-table-wrapper mt-5 border border-line"
                      >
                        <table className="admin-table text-sm">
                          <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                            <tr>
                              <th className="px-4 py-3">Student</th>
                              <th className="px-4 py-3">Contact</th>
                              <th className="px-4 py-3">Enrolled Hub &amp; Seat</th>
                              <th className="px-4 py-3">Membership &amp; Fee</th>
                              <th className="px-4 py-3">Attendance</th>
                              <th className="px-4 py-3 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {filteredStudents.map((stu) => (
                              <tr key={stu.id} className="hover:bg-surface-2/60">
                                <td data-label="Student" className="px-4 py-3.5">
                                  <p className="font-semibold text-ink">{stu.fullName}</p>
                                  <p className="text-xs text-muted">
                                    {stu.studentCode} • {stu.examCategory || "General"}
                                  </p>
                                </td>
                                <td data-label="Contact" className="px-4 py-3.5">
                                  <p className="text-ink-soft">{stu.phone || "No mobile"}</p>
                                  <p className="text-xs text-muted">{stu.email || "No email"}</p>
                                </td>
                                <td data-label="Enrolled Hub & Seat" className="px-4 py-3.5">
                                  <p className="font-medium text-ink">
                                    {stu.libraryName || "Not Enrolled"}
                                  </p>
                                  <p className="text-xs text-muted">
                                    {stu.seatLabel ? `Seat ${stu.seatLabel}` : "No seat assigned"}
                                    {stu.city ? ` • ${stu.city}` : ""}
                                  </p>
                                </td>
                                <td data-label="Membership & Fee" className="px-4 py-3.5">
                                  <div className="flex flex-wrap gap-1.5">
                                    <span
                                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                        stu.membershipStatus === "ACTIVE"
                                          ? "border border-success-200 bg-success-50 text-success-700"
                                          : "border border-line bg-surface-2 text-muted"
                                      }`}
                                    >
                                      {stu.membershipStatus}
                                    </span>
                                    {stu.paymentStatus !== "NOT_ENROLLED" && (
                                      <span
                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                          stu.paymentStatus === "PAID"
                                            ? "border border-brand-200 bg-brand-50 text-brand-800"
                                            : "border border-warning-200 bg-warning-50 text-warning-700"
                                        }`}
                                      >
                                        {stu.paymentStatus}
                                      </span>
                                    )}
                                  </div>
                                  {stu.validTill && (
                                    <p className="mt-1 text-xs text-muted">
                                      Valid till {formatDate(stu.validTill)}
                                    </p>
                                  )}
                                </td>
                                <td data-label="Attendance" className="px-4 py-3.5 tabular text-ink-soft">
                                  <span className="inline-flex items-center gap-1">
                                    <CalendarCheck className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                                    {stu.totalAttendanceDays} days
                                  </span>
                                </td>
                                <td data-label="Action" className="px-4 py-3.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() => setDialogTarget({ kind: "student", data: stu })}
                                    className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-brand-800 hover:bg-brand-50"
                                  >
                                    Inspect
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {filteredStudents.length === 0 && (
                              <tr>
                                <td colSpan={6} className="px-4 py-10 text-center text-sm text-muted">
                                  No students match your search query.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {/* Tab 4: Collections & Payment Verification Audit */}
                  {activeTab === "collections" && (
                    <section className="space-y-6">
                      <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                        <h2 id="payment-requests-audit-title" className="font-display text-lg font-bold text-ink">
                          Student UPI &amp; Cash Verification Queue ({data.paymentRequests.length})
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                          Platform-wide audit of student self-reported payment submissions awaiting or reviewed by library owners.
                        </p>
                        <div
                          tabIndex={0}
                          role="region"
                          aria-labelledby="payment-requests-audit-title"
                          className="admin-table-wrapper mt-4 border border-line"
                        >
                          <table className="admin-table text-sm">
                            <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                              <tr>
                                <th className="px-4 py-3">Student</th>
                                <th className="px-4 py-3">Library</th>
                                <th className="px-4 py-3">Amount &amp; Mode</th>
                                <th className="px-4 py-3">Reference</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Submitted</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                              {data.paymentRequests.map((req) => (
                                <tr key={req.id} className="hover:bg-surface-2/60">
                                  <td data-label="Student" className="px-4 py-3 font-medium text-ink">
                                    {req.studentName}
                                  </td>
                                  <td data-label="Library" className="px-4 py-3 text-ink-soft">
                                    {req.libraryName}
                                  </td>
                                  <td data-label="Amount & Mode" className="px-4 py-3 tabular">
                                    <span className="font-semibold text-ink">{formatInr(req.amount)}</span>{" "}
                                    <span className="text-xs text-muted">({req.paymentMode})</span>
                                  </td>
                                  <td data-label="Reference" className="px-4 py-3 text-xs text-muted">
                                    {req.referenceNote || req.rejectionReason || "-"}
                                  </td>
                                  <td data-label="Status" className="px-4 py-3">
                                    <span
                                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                        req.status === "APPROVED"
                                          ? "border border-success-200 bg-success-50 text-success-700"
                                          : req.status === "REJECTED"
                                            ? "border border-danger-200 bg-danger-50 text-danger-700"
                                            : "border border-warning-200 bg-warning-50 text-warning-700"
                                      }`}
                                    >
                                      {req.status}
                                    </span>
                                  </td>
                                  <td data-label="Submitted" className="px-4 py-3 text-xs text-muted">
                                    {formatDate(req.createdAt)}
                                  </td>
                                </tr>
                              ))}
                              {data.paymentRequests.length === 0 && (
                                <tr>
                                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                                    No student payment verification requests yet.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                        <h2 id="collections-ledger-title" className="font-display text-lg font-bold text-ink">
                          Recent Confirmed Fee Collections ({data.recentCollections.length})
                        </h2>
                        <div
                          tabIndex={0}
                          role="region"
                          aria-labelledby="collections-ledger-title"
                          className="admin-table-wrapper mt-4 border border-line"
                        >
                          <table className="admin-table text-sm">
                            <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                              <tr>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Student</th>
                                <th className="px-4 py-3">Library</th>
                                <th className="px-4 py-3">Amount</th>
                                <th className="px-4 py-3">Mode</th>
                                <th className="px-4 py-3">Remarks</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                              {data.recentCollections.map((col) => (
                                <tr key={col.id} className="hover:bg-surface-2/60">
                                  <td data-label="Date" className="px-4 py-3 text-xs text-muted">
                                    {formatDate(col.collectionDate)}
                                  </td>
                                  <td data-label="Student" className="px-4 py-3">
                                    <p className="font-medium text-ink">{col.studentName}</p>
                                    <p className="text-xs text-muted">{col.studentCode}</p>
                                  </td>
                                  <td data-label="Library" className="px-4 py-3 text-ink-soft">
                                    {col.libraryName}
                                  </td>
                                  <td data-label="Amount" className="px-4 py-3 font-semibold text-brand-700 tabular">
                                    {formatInr(col.amount)}
                                  </td>
                                  <td data-label="Mode" className="px-4 py-3">
                                    <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                                      {col.paymentMode}
                                    </span>
                                  </td>
                                  <td data-label="Remarks" className="px-4 py-3 text-xs text-muted">
                                    {col.remarks || "-"}
                                  </td>
                                </tr>
                              ))}
                              {data.recentCollections.length === 0 && (
                                <tr>
                                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                                    No confirmed fee collections recorded yet.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </section>
                  )}
                </>
              ) : null}
            </>
          )}
        </div>
      </main>
      <AdminDetailDialog
        target={dialogTarget}
        onClose={() => setDialogTarget(null)}
        onToggleLibraryStatus={handleToggleLibrary}
        onToggleUserStatus={handleToggleUser}
        onChangePassword={handleChangePassword}
      />
      <SiteFooter />
    </>
  );
}
