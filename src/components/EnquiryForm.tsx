"use client";

import { useState, useRef } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

type FormValues = {
  fullName: string;
  userType: "Library Owner" | "Student" | "Other";
  enquiryType: "List Your Library" | "Open New Library" | "List Someone's Library" | "Other Enquiry";
  mobile: string;
  email: string;
  address: string;
  message: string;
  website: string; // honeypot
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    userType: "Library Owner",
    enquiryType: "List Your Library",
    mobile: "",
    email: "",
    address: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);

  function validateField(field: keyof FormValues, val: string): string | undefined {
    const clean = val.trim();
    if (field === "fullName") {
      if (!clean) return "Full name is required.";
      if (clean.length < 2) return "Enter at least 2 characters.";
    }
    if (field === "mobile") {
      const digits = clean.replace(/\D/g, "");
      if (!digits) return "10-digit mobile number is required.";
      if (!/^[6-9]\d{9}$/.test(digits)) {
        return "Enter a valid 10-digit Indian mobile number starting with 6-9.";
      }
    }
    if (field === "email" && clean.length > 0) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
        return "Enter a valid email address or leave blank.";
      }
    }
    if (field === "address") {
      if (!clean) return "City / area address is required.";
      if (clean.length < 3) return "Enter at least 3 characters.";
    }
    return undefined;
  }

  function handleBlur(field: keyof FormValues) {
    const val = values[field];
    if (!val && field === "email") return;
    const err = validateField(field, val);
    if (err) {
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  }

  function handleChange(field: keyof FormValues, val: string) {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMsg) setStatusMsg(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: FormErrors = {
      fullName: validateField("fullName", values.fullName),
      mobile: validateField("mobile", values.mobile),
      email: validateField("email", values.email),
      address: validateField("address", values.address),
    };

    setErrors(nextErrors);

    if (nextErrors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.mobile) {
      mobileRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.address) {
      addressRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };

      if (res.ok && data.success) {
        setStatusMsg({
          type: "success",
          text:
            data.message ||
            "Enquiry submitted successfully! Our onboarding team will contact you shortly.",
        });
        setValues({
          fullName: "",
          userType: "Library Owner",
          enquiryType: "List Your Library",
          mobile: "",
          email: "",
          address: "",
          message: "",
          website: "",
        });
        setErrors({});
      } else {
        setStatusMsg({
          type: "error",
          text: data.message || "Could not submit enquiry. Please check your details and try again.",
        });
      }
    } catch {
      setStatusMsg({
        type: "error",
        text: "Network error while submitting. Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-form-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
    >
      <h3 id="enquiry-form-heading" className="text-xl font-black text-slate-900">
        Request Onboarding / Enquiry
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Fill out your details and our team will help list your library or answer your questions.
      </p>

      {/* Honeypot anti-spam field hidden from assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enq-website">Website</label>
        <input
          id="enq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <fieldset>
          <legend className="text-sm font-extrabold text-slate-800">I am a</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["Library Owner", "Student", "Other"] as const).map((role) => (
              <label
                key={role}
                className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors sm:text-sm ${
                  values.userType === role
                    ? "border-[#0F4DD2] bg-[#EEF3FF] text-[#0F4DD2]"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="userType"
                  value={role}
                  checked={values.userType === role}
                  onChange={() => handleChange("userType", role)}
                  className="sr-only"
                />
                <span>{role}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="enq-type" className="block text-sm font-extrabold text-slate-800">
            Enquiry Type <span aria-hidden="true" className="text-rose-600">*</span>
          </label>
          <select
            id="enq-type"
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) => handleChange("enquiryType", e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base font-semibold text-slate-900"
          >
            <option value="List Your Library">List Your Library</option>
            <option value="Open New Library">Open New Library (Consultation)</option>
            <option value="List Someone's Library">Suggest a Library in My City</option>
            <option value="Other Enquiry">General / Support Enquiry</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className="block text-sm font-extrabold text-slate-800">
              Full Name <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <input
              ref={nameRef}
              id="enq-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              maxLength={100}
              value={values.fullName}
              aria-invalid={errors.fullName ? "true" : undefined}
              aria-describedby={errors.fullName ? "err-name" : undefined}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              placeholder="e.g. Rajesh Kumar"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900"
            />
            {errors.fullName && (
              <p id="err-name" className="mt-1.5 text-xs font-bold text-rose-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-mobile" className="block text-sm font-extrabold text-slate-800">
              Mobile / WhatsApp (10 digits){" "}
              <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <input
              ref={mobileRef}
              id="enq-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel-national"
              enterKeyHint="next"
              maxLength={10}
              value={values.mobile}
              aria-invalid={errors.mobile ? "true" : undefined}
              aria-describedby={errors.mobile ? "err-mobile" : undefined}
              onChange={(e) => handleChange("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
              onBlur={() => handleBlur("mobile")}
              placeholder="9876543210"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900"
            />
            {errors.mobile && (
              <p id="err-mobile" className="mt-1.5 text-xs font-bold text-rose-600">
                {errors.mobile}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-email" className="block text-sm font-extrabold text-slate-800">
              Email Address (optional)
            </label>
            <input
              ref={emailRef}
              id="enq-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              maxLength={120}
              value={values.email}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "err-email" : undefined}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder="name@example.com"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900"
            />
            {errors.email && (
              <p id="err-email" className="mt-1.5 text-xs font-bold text-rose-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-address" className="block text-sm font-extrabold text-slate-800">
              City / Area Address <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <input
              ref={addressRef}
              id="enq-address"
              name="address"
              type="text"
              required
              autoComplete="address-level2"
              enterKeyHint="next"
              maxLength={300}
              value={values.address}
              aria-invalid={errors.address ? "true" : undefined}
              aria-describedby={errors.address ? "err-address" : undefined}
              onChange={(e) => handleChange("address", e.target.value)}
              onBlur={() => handleBlur("address")}
              placeholder="e.g. Boring Road, Patna"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900"
            />
            {errors.address && (
              <p id="err-address" className="mt-1.5 text-xs font-bold text-rose-600">
                {errors.address}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="enq-msg" className="block text-sm font-extrabold text-slate-800">
            Message / Total Seats (optional)
          </label>
          <textarea
            id="enq-msg"
            name="message"
            rows={3}
            maxLength={1500}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder="Tell us about your library seat count, shifts, or question..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900"
          />
        </div>

        <div aria-live="polite" role="status">
          {statusMsg && (
            <div
              className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm font-bold ${
                statusMsg.type === "success"
                  ? "border-[#26B891]/40 bg-[#ECF9F5] text-[#065F46]"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {statusMsg.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#26B891]" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F4DD2] px-6 text-base font-extrabold text-white shadow-lg shadow-[#0F4DD2]/25 transition-all hover:bg-[#0A3EB2] disabled:cursor-not-allowed disabled:opacity-65"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
        </button>
      </div>
    </form>
  );
}
