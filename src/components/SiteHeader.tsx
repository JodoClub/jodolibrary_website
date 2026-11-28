"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#comparison", label: "Why Jodo" },
  { href: "/#calculator", label: "ROI Calculator" },
  { href: "/#cities", label: "Cities" },
  { href: "/#enquiry", label: "Contact / List Library" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-offset-4"
        >
          <img
            src="/images/logo-transparent.png"
            alt="Jodo Library home"
            width={148}
            height={42}
            fetchPriority="high"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-[40px] items-center rounded-xl px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                      isCurrent
                        ? "border border-[#0F4DD2]/25 bg-[#EEF3FF] text-[#0F4DD2]"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/admin"
                aria-current={pathname === "/admin" ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                  pathname === "/admin"
                    ? "border border-[#0F4DD2]/30 bg-[#EEF3FF] text-[#0F4DD2]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-[#26B891]" aria-hidden="true" />
                <span>Admin</span>
              </Link>
            </li>
          </ul>

          <div className="hidden items-center gap-2.5 sm:flex">
            <Link
              href="/#enquiry"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F4DD2] px-4 py-2 text-sm font-extrabold text-white shadow-sm shadow-[#0F4DD2]/25 whitespace-nowrap transition-all hover:bg-[#0A3EB2]"
            >
              List Your Library
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center rounded-xl px-4 text-sm font-bold text-slate-800 hover:bg-[#EEF3FF] hover:text-[#0F4DD2]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/admin"
                aria-current={pathname === "/admin" ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center gap-2 rounded-xl px-4 text-sm font-bold text-slate-800 hover:bg-[#EEF3FF] hover:text-[#0F4DD2]"
              >
                <ShieldCheck className="h-4 w-4 text-[#26B891]" aria-hidden="true" />
                <span>Admin Portal</span>
              </Link>
            </li>
            <li className="pt-2">
              <Link
                href="/#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#0F4DD2] px-4 text-sm font-extrabold text-white"
              >
                List Your Library — Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
