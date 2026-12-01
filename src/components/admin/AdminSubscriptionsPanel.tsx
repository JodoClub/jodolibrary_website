"use client";

import { useState } from "react";
import {
  BadgePercent,
  CheckCircle2,
  Clock,
  Gift,
  IndianRupee,
  Plus,
  Search,
  Sparkles,
  Ticket,
  Users,
  X,
} from "lucide-react";
import type {
  AdminCouponRow,
  AdminSubscriptionLibraryRow,
  AdminSubscriptionOverviewResponse,
  CreateCouponPayload,
} from "@/lib/admin-api";

interface AdminSubscriptionsPanelProps {
  data: AdminSubscriptionOverviewResponse | null;
  loading: boolean;
  statusFilter: string;
  searchQuery: string;
  onStatusFilterChange: (nextStatus: string) => void;
  onSearchQueryChange: (nextQuery: string) => void;
  onGrantTrial: (libraryId: string, months: number, notes?: string) => Promise<void>;
  onCreateCoupon: (payload: CreateCouponPayload) => Promise<void>;
  onToggleCoupon: (couponId: string, active: boolean) => Promise<void>;
}

const formatInr = (value: number | null | undefined) =>
  `Rs ${Math.round(Number(value ?? 0)).toLocaleString("en-IN")}`;

const formatDate = (value: string | null | undefined) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

function statusBadgeClass(status: string): string {
  switch (status.toUpperCase()) {
    case "ACTIVE":
    case "PAID":
      return "bg-success-50 text-success-700 border border-success-200";
    case "TRIAL":
      return "bg-brand-50 text-brand-800 border border-brand-200";
    case "DUE":
    case "PENDING":
      return "bg-warning-50 text-warning-700 border border-warning-200";
    case "EXPIRED":
    case "FAILED":
      return "bg-danger-50 text-danger-700 border border-danger-200";
    default:
      return "bg-surface-2 text-ink-soft border border-line";
  }
}

export function AdminSubscriptionsPanel({
  data,
  loading,
  statusFilter,
  searchQuery,
  onStatusFilterChange,
  onSearchQueryChange,
  onGrantTrial,
  onCreateCoupon,
  onToggleCoupon,
}: AdminSubscriptionsPanelProps) {
  const [subView, setSubView] = useState<"subscriptions" | "payments" | "coupons">("subscriptions");

  // Trial Grant Modal state
  const [trialTarget, setTrialTarget] = useState<AdminSubscriptionLibraryRow | null>(null);
  const [trialMonths, setTrialMonths] = useState<number>(3);
  const [trialNotes, setTrialNotes] = useState("");
  const [trialBusy, setTrialBusy] = useState(false);

  // Coupon Create Modal state
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponDesc, setCouponDesc] = useState("");
  const [discountType, setDiscountType] = useState<"PERCENT" | "FLAT">("PERCENT");
  const [discountValue, setDiscountValue] = useState("20");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [minOrderAmount, setMinOrderAmount] = useState("0");
  const [applicablePlan, setApplicablePlan] = useState("ALL");
  const [maxUses, setMaxUses] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);

  async function submitTrial(e: React.FormEvent) {
    e.preventDefault();
    if (!trialTarget) return;
    setTrialBusy(true);
    try {
      await onGrantTrial(trialTarget.libraryId, trialMonths, trialNotes);
      setTrialTarget(null);
      setTrialNotes("");
    } finally {
      setTrialBusy(false);
    }
  }

  async function submitCoupon(e: React.FormEvent) {
    e.preventDefault();
    setCouponBusy(true);
    try {
      await onCreateCoupon({
        code: couponCode.trim().toUpperCase(),
        description: couponDesc.trim() || undefined,
        discountType,
        discountValue: Number(discountValue),
        maxDiscountAmount: maxDiscount.trim() ? Number(maxDiscount) : null,
        minOrderAmount: minOrderAmount.trim() ? Number(minOrderAmount) : 0,
        applicablePlan,
        maxUses: maxUses.trim() ? Number(maxUses) : null,
        validUntil: validUntil.trim() ? new Date(`${validUntil}T23:59:59Z`).toISOString() : null,
      });
      setShowCouponModal(false);
      setCouponCode("");
      setCouponDesc("");
      setMaxDiscount("");
      setMaxUses("");
      setValidUntil("");
    } finally {
      setCouponBusy(false);
    }
  }

  const summary = data?.summary;

  return (
    <section aria-label="Owner Subscriptions, Revenue & Coupons" className="space-y-6">
      {/* Subscription Revenue KPIs */}
      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-semibold uppercase">Subscription Revenue Received</span>
              <IndianRupee className="h-4 w-4 text-success-700" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink tabular">
              {formatInr(summary.totalRevenueReceived)}
            </p>
            <p className="mt-1 text-xs font-medium text-success-700 tabular">
              {formatInr(summary.thisMonthRevenueReceived)} this month • {summary.totalPaidTransactions} paid txns
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-semibold uppercase">Paid &amp; Trial Libraries</span>
              <Sparkles className="h-4 w-4 text-brand-700" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink tabular">
              {summary.activePaidCount + summary.trialCount}
              <span className="ml-1.5 text-sm font-medium text-muted">
                ({summary.activePaidCount} paid • {summary.trialCount} trial)
              </span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {summary.freeTierCount} libraries on Free Tier (up to 10 members)
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-semibold uppercase">Pending / Due / Expired</span>
              <Clock className="h-4 w-4 text-warning-700" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink tabular">
              {summary.pendingOrDueCount + summary.expiredCount}
              <span className="ml-1.5 text-sm font-medium text-warning-700">
                ({formatInr(summary.pendingOrDueRevenue)} pending)
              </span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {summary.pendingOrDueCount} pending/due • {summary.expiredCount} expired
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-semibold uppercase">Active Discount Coupons</span>
              <BadgePercent className="h-4 w-4 text-brand-700" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink tabular">
              {summary.activeCouponsCount}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubView("coupons");
                setShowCouponModal(true);
              }}
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Create new coupon
            </button>
          </article>
        </div>
      )}

      {/* Main Card */}
      <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">
              Owner Subscriptions, Trials &amp; Revenue Audit
            </h2>
            <p className="text-xs text-muted">
              Free tier (10 members), Rs 10/seat/mo (max 50), Unlimited Rs 499/mo, 6+1M Rs 3,000, 12M Rs 4,800, plus 1M/3M/6M/12M Free Trials.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "subscriptions" as const, label: `Owner Plans (${data?.subscriptions.length ?? 0})`, icon: Users },
              { id: "payments" as const, label: `Transactions (${data?.payments.length ?? 0})`, icon: IndianRupee },
              { id: "coupons" as const, label: `Coupons (${data?.coupons.length ?? 0})`, icon: Ticket },
            ].map((item) => {
              const Icon = item.icon;
              const active = subView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubView(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand-700 text-white"
                      : "border border-line bg-surface-2 text-ink-soft hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Filter Row */}
        {subView !== "coupons" && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-[240px] flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Search library, owner name, mobile, city..."
                className="w-full rounded-xl border border-line-strong bg-surface py-2 pr-3 pl-9 text-sm text-ink placeholder:text-subtle focus:border-brand-600 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { key: "ALL", label: "All" },
                { key: "ACTIVE", label: "Active Paid" },
                { key: "TRIAL", label: "Free Trial" },
                { key: "FREE_TIER", label: "Free (<=10)" },
                { key: "PENDING_OR_DUE", label: "Pending / Due" },
                { key: "EXPIRED", label: "Expired" },
              ].map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => onStatusFilterChange(pill.key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    statusFilter === pill.key
                      ? "bg-ink text-white"
                      : "border border-line bg-surface-2 text-ink-soft hover:text-ink"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subview 1: Subscriptions List */}
        {subView === "subscriptions" && (
          <div className="admin-table-wrapper mt-5 border border-line">
            <table className="admin-table text-sm">
              <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Library &amp; Owner</th>
                  <th className="px-4 py-3">Plan &amp; Seats</th>
                  <th className="px-4 py-3">Member Usage</th>
                  <th className="px-4 py-3">Received / Due</th>
                  <th className="px-4 py-3">Status &amp; Validity</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {loading && !data ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                      Loading owner subscriptions...
                    </td>
                  </tr>
                ) : (data?.subscriptions ?? []).length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                      No libraries match this filter.
                    </td>
                  </tr>
                ) : (
                  (data?.subscriptions ?? []).map((row) => (
                    <tr key={row.libraryId} className="hover:bg-surface-2/60">
                      <td data-label="Library & Owner" className="px-4 py-3.5">
                        <p className="font-semibold text-ink">{row.libraryName}</p>
                        <p className="text-xs text-muted">
                          {row.ownerName} • {row.ownerMobile || row.ownerEmail || "N/A"} • {row.city}
                        </p>
                      </td>
                      <td data-label="Plan & Seats" className="px-4 py-3.5">
                        <p className="font-medium text-ink">{row.planLabel}</p>
                        <p className="text-xs text-muted">
                          {row.isUnlimited
                            ? "Unlimited member slots"
                            : `10 Free + ${row.paidExtraSeats} Paid = ${row.totalAllowedMembers} max`}
                          {row.autoRenew ? " • Auto-Debit ON" : ""}
                        </p>
                      </td>
                      <td data-label="Member Usage" className="px-4 py-3.5 tabular">
                        <p className="font-semibold text-ink">
                          {row.activeMembers} / {row.isUnlimited ? "∞" : row.totalAllowedMembers} members
                        </p>
                        <p className="text-xs text-muted">{row.totalPhysicalSeats} physical desks</p>
                      </td>
                      <td data-label="Received / Due" className="px-4 py-3.5 tabular">
                        <p className="font-semibold text-success-700">
                          {formatInr(row.totalPaidByOwner)} received
                        </p>
                        {row.pendingOrDueAmount > 0 ? (
                          <p className="text-xs font-semibold text-warning-700">
                            {formatInr(row.pendingOrDueAmount)} pending
                          </p>
                        ) : (
                          <p className="text-xs text-muted">
                            {row.monthlyRecurringAmount > 0
                              ? `${formatInr(row.monthlyRecurringAmount)}/mo recurring`
                              : "No pending dues"}
                          </p>
                        )}
                      </td>
                      <td data-label="Status & Validity" className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                            row.subscriptionStatus
                          )}`}
                        >
                          {row.subscriptionStatus}
                        </span>
                        <p className="mt-1 text-xs text-muted">
                          {row.expiresAt
                            ? `Valid till ${formatDate(row.expiresAt)} (${row.daysRemaining}d left)`
                            : "Lifetime Free Tier"}
                        </p>
                      </td>
                      <td data-label="Action" className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setTrialTarget(row);
                            setTrialMonths(3);
                            setTrialNotes("");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-800 hover:bg-brand-100"
                        >
                          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                          Grant Free Trial
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Subview 2: Subscription Payments Received & Pending */}
        {subView === "payments" && (
          <div className="admin-table-wrapper mt-5 border border-line">
            <table className="admin-table text-sm">
              <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Library &amp; Owner</th>
                  <th className="px-4 py-3">Plan &amp; Coupon</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Razorpay / Mode</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {(data?.payments ?? []).length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                      No subscription transactions recorded yet.
                    </td>
                  </tr>
                ) : (
                  (data?.payments ?? []).map((p) => (
                    <tr key={p.id} className="hover:bg-surface-2/60">
                      <td data-label="Date" className="px-4 py-3.5 text-xs text-ink-soft">
                        {formatDate(p.paidAt || p.createdAt)}
                      </td>
                      <td data-label="Library & Owner" className="px-4 py-3.5">
                        <p className="font-semibold text-ink">{p.libraryName}</p>
                        <p className="text-xs text-muted">
                          {p.ownerName} • {p.ownerMobile || "—"}
                        </p>
                      </td>
                      <td data-label="Plan & Coupon" className="px-4 py-3.5">
                        <p className="font-medium text-ink">{p.planLabel}</p>
                        <p className="text-xs text-muted">
                          {p.durationMonths} mo
                          {p.couponCode ? ` • Coupon: ${p.couponCode} (-${formatInr(p.discountAmount)})` : ""}
                        </p>
                      </td>
                      <td data-label="Amount" className="px-4 py-3.5 tabular">
                        <p className="font-bold text-ink">{formatInr(p.finalAmount)}</p>
                        {p.discountAmount > 0 && (
                          <p className="text-xs text-muted line-through">{formatInr(p.baseAmount)}</p>
                        )}
                      </td>
                      <td data-label="Razorpay / Mode" className="px-4 py-3.5 text-xs text-muted">
                        <p className="font-medium text-ink-soft">
                          {p.paymentMethod || p.orderType}
                        </p>
                        <p className="font-mono text-[11px]">
                          {p.razorpayPaymentId || p.razorpaySubscriptionId || p.razorpayOrderId || "—"}
                        </p>
                      </td>
                      <td data-label="Status" className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                            p.status
                          )}`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Subview 3: Coupons Manager */}
        {subView === "coupons" && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">
                Create percentage or flat discount coupons that library owners can apply before Razorpay checkout.
              </p>
              <button
                type="button"
                onClick={() => setShowCouponModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Coupon
              </button>
            </div>

            <div className="admin-table-wrapper border border-line">
              <table className="admin-table text-sm">
                <thead className="border-b border-line text-xs font-semibold tracking-wider text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Discount</th>
                    <th className="px-4 py-3">Plan Scope</th>
                    <th className="px-4 py-3">Usage &amp; Expiry</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {(data?.coupons ?? []).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                        No coupons created yet. Click &ldquo;Add Coupon&rdquo; to create your first discount code.
                      </td>
                    </tr>
                  ) : (
                    (data?.coupons ?? []).map((c: AdminCouponRow) => (
                      <tr key={c.id} className="hover:bg-surface-2/60">
                        <td data-label="Code" className="px-4 py-3.5">
                          <span className="rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1 font-mono text-xs font-bold text-brand-800">
                            {c.code}
                          </span>
                          {c.description && <p className="mt-1 text-xs text-muted">{c.description}</p>}
                        </td>
                        <td data-label="Discount" className="px-4 py-3.5 font-semibold text-ink tabular">
                          {c.discountType === "PERCENT"
                            ? `${c.discountValue}% OFF`
                            : `${formatInr(c.discountValue)} FLAT OFF`}
                          {c.maxDiscountAmount ? (
                            <p className="text-xs font-normal text-muted">
                              Max {formatInr(c.maxDiscountAmount)}
                            </p>
                          ) : null}
                        </td>
                        <td data-label="Plan Scope" className="px-4 py-3.5 text-xs text-ink-soft">
                          {c.applicablePlan === "ALL" ? "All Plans" : c.applicablePlan}
                          {c.minOrderAmount > 0 && (
                            <p className="text-muted">Min order {formatInr(c.minOrderAmount)}</p>
                          )}
                        </td>
                        <td data-label="Usage & Expiry" className="px-4 py-3.5 text-xs text-muted tabular">
                          <p className="font-medium text-ink-soft">
                            {c.usedCount} / {c.maxUses ?? "∞"} used
                          </p>
                          <p>{c.validUntil ? `Expires ${formatDate(c.validUntil)}` : "No expiry"}</p>
                        </td>
                        <td data-label="Status" className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              c.isActive
                                ? "border border-success-200 bg-success-50 text-success-700"
                                : "border border-line bg-surface-2 text-muted"
                            }`}
                          >
                            {c.isActive ? "Active" : "Paused"}
                          </span>
                        </td>
                        <td data-label="Action" className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => void onToggleCoupon(c.id, !c.isActive)}
                            className="rounded-lg border border-line-strong px-2.5 py-1 text-xs font-semibold text-ink hover:bg-surface-2"
                          >
                            {c.isActive ? "Pause" : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal 1: Grant Free Trial (1M / 3M / 6M / 12M) */}
      {trialTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-pop">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Grant Free Trial</h3>
                <p className="mt-0.5 text-xs text-muted">
                  {trialTarget.libraryName} • {trialTarget.ownerName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTrialTarget(null)}
                className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submitTrial} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink">
                  Select Free Trial Duration (Unlimited Seats)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 3, 6, 12].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTrialMonths(m)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        trialMonths === m
                          ? "border-brand-700 bg-brand-700 text-white"
                          : "border-line bg-surface-2 text-ink hover:border-brand-300"
                      }`}
                    >
                      {m} Mo{m > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Admin Note (Optional)</label>
                <input
                  type="text"
                  value={trialNotes}
                  onChange={(e) => setTrialNotes(e.target.value)}
                  placeholder="e.g. Launch onboarding promo for Patna hub"
                  className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTrialTarget(null)}
                  className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-ink-soft hover:bg-surface-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={trialBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {trialBusy ? "Activating..." : `Activate ${trialMonths}-Month Trial`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Create Coupon */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-6 shadow-pop">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Create Discount Coupon</h3>
                <p className="mt-0.5 text-xs text-muted">
                  Owners can apply this code in the subscription upgrade checkout modal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCouponModal(false)}
                className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submitCoupon} className="mt-4 space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Coupon Code *</label>
                  <input
                    required
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. WELCOME20"
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 font-mono text-sm uppercase text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Applicable Plan</label>
                  <select
                    value={applicablePlan}
                    onChange={(e) => setApplicablePlan(e.target.value)}
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  >
                    <option value="ALL">All Paid Plans</option>
                    <option value="SEAT_ADDON_1M">Per-Seat Monthly (Rs 10/seat)</option>
                    <option value="UNLIMITED_1M">Unlimited Monthly (Rs 499)</option>
                    <option value="UNLIMITED_6M">6-Month Offer (Rs 3,000)</option>
                    <option value="UNLIMITED_12M">12-Month Offer (Rs 4,800)</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Discount Type *</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as "PERCENT" | "FLAT")}
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  >
                    <option value="PERCENT">Percent (%)</option>
                    <option value="FLAT">Flat (Rs)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">
                    {discountType === "PERCENT" ? "Percent Value *" : "Flat Rs Off *"}
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max={discountType === "PERCENT" ? "100" : undefined}
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Max Discount (Rs)</label>
                  <input
                    type="number"
                    min="1"
                    value={maxDiscount}
                    onChange={(e) => setMaxDiscount(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Min Order (Rs)</label>
                  <input
                    type="number"
                    min="0"
                    value={minOrderAmount}
                    onChange={(e) => setMinOrderAmount(e.target.value)}
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Max Uses</label>
                  <input
                    type="number"
                    min="1"
                    value={maxUses}
                    onChange={(e) => setMaxUses(e.target.value)}
                    placeholder="Unlimited"
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Expiry Date</label>
                  <input
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Description</label>
                <input
                  type="text"
                  value={couponDesc}
                  onChange={(e) => setCouponDesc(e.target.value)}
                  placeholder="e.g. Launch special 20% discount for study hubs"
                  className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand-600 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-ink-soft hover:bg-surface-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={couponBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  {couponBusy ? "Saving..." : "Create Coupon"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
