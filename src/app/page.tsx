import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  Minus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroPreview } from "@/components/HeroPreview";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { RoiCalculator } from "@/components/RoiCalculator";
import { EnquiryForm } from "@/components/EnquiryForm";

const STUDY_CITIES = [
  "Patna",
  "Delhi NCR",
  "Lucknow",
  "Prayagraj",
  "Varanasi",
  "Jaipur",
  "Kota",
  "Indore",
  "Gaya",
  "Muzaffarpur",
  "Bhopal",
  "Kanpur",
];

const COMPARISON_ROWS = [
  {
    feature: "Setup Time (Desks & Standee QR)",
    register: "Days of manual numbering",
    others: "30-60 min CSV / manual setup",
    jodo: "Under 2 minutes (Auto-generated)",
  },
  {
    feature: "Dedicated Student App + Owner App",
    register: "No",
    others: "Mostly web-only or single app",
    jodo: "Yes (Live Student Pass + Owner Console)",
  },
  {
    feature: "Attendance Without Biometric Hardware",
    register: "Paper register",
    others: "Paid add-on or hardware dependent",
    jodo: "Included free (Entrance Standee QR)",
  },
  {
    feature: "Automated Renewal & Expiry Alerts",
    register: "Manual phone calls",
    others: "Extra WhatsApp API fees",
    jodo: "Built-in FCM Push & Expiry Reminders",
  },
  {
    feature: "Online Library Discovery & Map",
    register: "Word of mouth only",
    others: "Limited directory",
    jodo: "Full photo, amenity & rate-card showcase",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Hero Section matching Flutter Welcome Screen #090D16 Hero Card */}
        <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-10">
          <div className="relative overflow-hidden rounded-[36px] bg-[#090D16] p-6 text-white shadow-2xl shadow-slate-900/20 sm:p-10 lg:p-14">
            {/* Subtle radial brand glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#0F4DD2]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#26B891]/15 blur-3xl"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#26B891]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>India&apos;s Modern Study Library &amp; Abhyasika OS</span>
                </div>

                <h1 className="hero-title font-black text-white">
                  Study spaces, <br />
                  <span className="text-[#26B891]">made simple.</span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Discover the right desk or automate your entire library—visual floor maps,
                  multi-shift fee tracking, digital standee QR attendance, and instant renewal
                  alerts in one connected platform.
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <Link
                    href="/#enquiry"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#0F4DD2] px-6 text-base font-extrabold text-white shadow-lg shadow-[#0F4DD2]/35 transition-all hover:bg-[#0A3EB2]"
                  >
                    <span>List Your Library</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#features"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/8 px-6 text-base font-extrabold text-white transition-all hover:bg-white/15"
                  >
                    <span>Explore Features</span>
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-6">
                  <div>
                    <p className="text-xl font-black text-white sm:text-2xl">100+</p>
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Libraries
                    </p>
                  </div>
                  <div>
                    <p className="text-xl font-black text-[#26B891] sm:text-2xl">4.9 ★</p>
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Avg. Rating
                    </p>
                  </div>
                  <div>
                    <p className="text-xl font-black text-white sm:text-2xl">24×7</p>
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Support
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroPreview />
              </div>
            </div>
          </div>
        </section>

        {/* Dual Audience Features */}
        <FeaturesShowcase />

        {/* How It Works in 3 Steps */}
        <section className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF9F5] px-3.5 py-1 text-xs font-extrabold text-[#1E9C7A] uppercase">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Go Live in Under 2 Minutes</span>
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
                From paper register to smart library in 3 steps
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  icon: Smartphone,
                  title: "One-Tap Google Onboarding",
                  desc: "Sign up via Google, enter your library name, city, and total seat capacity. Jodo auto-creates your desks and entrance QR standee.",
                },
                {
                  step: "02",
                  icon: QrCode,
                  title: "Print Standee & Admit Students",
                  desc: "Add students by mobile number or accept online discovery requests. Assign shifts, generate digital fee receipts, and share seat pass.",
                },
                {
                  step: "03",
                  icon: ShieldCheck,
                  title: "Automated Attendance & Renewals",
                  desc: "Students scan at entry/exit. You track real-time occupancy, monthly collections, and automated expiry reminders—zero guesswork.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F4DD2] text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-3xl font-black text-slate-200">{item.step}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table vs Competitors */}
        <section id="comparison" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              Why libraries switch to Jodo Library
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Designed from the ground up for Indian reading rooms—combining owner operations and
              student discovery together.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Feature comparison between Paper Registers, Legacy Library Software, and Jodo Library
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className="px-6 py-4 font-extrabold text-slate-900">
                    Capability
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold text-slate-500">
                    Paper Register / Excel
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold text-slate-500">
                    Traditional Tools
                  </th>
                  <th
                    scope="col"
                    className="bg-[#EEF3FF] px-6 py-4 font-black text-[#0F4DD2]"
                  >
                    Jodo Library
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-6 py-4 font-bold text-slate-900">
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Minus className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span>{row.register}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.others}</td>
                    <td className="bg-[#EEF3FF]/45 px-6 py-4 font-extrabold text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#26B891]" aria-hidden="true" />
                        <span>{row.jodo}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ROI Calculator */}
        <RoiCalculator />

        {/* Active Study Hubs / Cities */}
        <section id="cities" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Powering aspirant study hubs across India
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              From UPSC &amp; BPSC hubs in Patna and Delhi NCR to JEE/NEET corridors in Kota and
              Jaipur—onboard your city&apos;s reading room today.
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {STUDY_CITIES.map((city) => (
                <li
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-extrabold text-slate-800"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#0F4DD2]" aria-hidden="true" />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Enquiry & Contact Section */}
        <section id="enquiry" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FF] px-3.5 py-1 text-xs font-extrabold text-[#0F4DD2] uppercase">
                Partner Onboarding &amp; Support
              </span>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Ready to list your library or need help?
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Whether you run an existing study library, are launching a new reading room, or are
                a student needing account assistance—submit your enquiry and our team will connect
                directly.
              </p>

              <ul className="space-y-3 pt-2 text-sm font-semibold text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#26B891]" aria-hidden="true" />
                  <span>Instant digital desk setup &amp; standee QR generation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#26B891]" aria-hidden="true" />
                  <span>Dedicated account recovery &amp; onboarding assistance</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#26B891]" aria-hidden="true" />
                  <span>No biometric hardware cost required to start</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
