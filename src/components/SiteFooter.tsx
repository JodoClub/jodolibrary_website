import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#090D16] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-xl">
              <img
                src="/images/app-icon.png"
                alt="Jodo Library icon"
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-xl border border-white/15 object-cover"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">jodolibrary</p>
                <p className="text-xs font-semibold text-[#26B891]">Study spaces, made simple.</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Built for Indian self-study libraries, reading rooms, and competitive exam aspirants.
              Manage desks, shifts, attendance QR, and renewals in one place.
            </p>
            <p className="text-xs font-semibold text-slate-400">
              Official Website:{" "}
              <a
                href="https://www.jodolibrary.in"
                className="text-white underline decoration-[#26B891]/70 underline-offset-4 hover:text-[#26B891]"
              >
                www.jodolibrary.in
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="hover:text-white">
                  Library Owner Tools
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-white">
                  Student Discovery & QR Pass
                </Link>
              </li>
              <li>
                <Link href="/#comparison" className="hover:text-white">
                  Compare Features
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-white">
                  Revenue & Time Calculator
                </Link>
              </li>
              <li>
                <Link href="/#enquiry" className="hover:text-white">
                  List Your Library
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
              Legal & Admin
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ShieldCheck className="h-4 w-4 text-[#26B891]" aria-hidden="true" />
                  <span>Admin Control Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
              Connect &amp; Hubs
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#26B891]" aria-hidden="true" />
                <span>Patna · Delhi NCR · Lucknow · Prayagraj · Kota · Jaipur &amp; Pan-India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#26B891]" aria-hidden="true" />
                <a href="mailto:support@jodolibrary.in" className="hover:text-white">
                  support@jodolibrary.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Jodo Library (www.jodolibrary.in). All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
