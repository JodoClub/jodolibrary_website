"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  LayoutGrid,
  Pause,
  Play,
  QrCode,
  Sparkles,
} from "lucide-react";

type ShowcaseSlide = {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  metricBadge: string;
  specs: string[];
  image: string;
  imageAlt: string;
  bgGradient: string;
  glowColor: string;
  pillAccent: string;
  chips: [
    { label: string; value: string; icon: "desk" | "qr" | "fee" },
    { label: string; value: string; icon: "desk" | "qr" | "fee" },
  ];
};

const SLIDES: ShowcaseSlide[] = [
  {
    id: "desk",
    tabLabel: "Study Pod",
    eyebrow: "01 · Aspirant Space",
    title: "Reserved Study Desk.",
    subtitle: "Built for 14-hour deep focus with dedicated seats & shifts.",
    metricBadge: "AC & Non-AC Shifts",
    specs: ["Assigned Seat #", "Morning / 24×7", "Live Availability"],
    image: "/images/showcase-desk.jpg",
    imageAlt: "3D studio render of a modern acoustic self-study library desk pod with warm lamp",
    bgGradient: "from-[#062420] via-[#0c453d] to-[#051b18]",
    glowColor: "bg-brand-400/25",
    pillAccent: "text-brand-300",
    chips: [
      { label: "Desk #A-12", value: "Full-Day AC", icon: "desk" },
      { label: "Membership", value: "₹1,200 / mo", icon: "fee" },
    ],
  },
  {
    id: "qr",
    tabLabel: "QR Standee",
    eyebrow: "02 · Zero-Hardware Entry",
    title: "Entrance QR Standee.",
    subtitle: "1-tap phone scan logs attendance & study streaks automatically.",
    metricBadge: "₹0 Biometric Cost",
    specs: ["Instant Entry/Exit", "Study Streak Log", "Anti-Proxy"],
    image: "/images/showcase-qr.jpg",
    imageAlt: "3D studio render of a frosted acrylic library QR check-in standee with scanning phone",
    bgGradient: "from-[#061433] via-[#0d2d6b] to-[#040e24]",
    glowColor: "bg-info-500/25",
    pillAccent: "text-sky-300",
    chips: [
      { label: "Standee Scan", value: "07:14 AM In", icon: "qr" },
      { label: "Hall Occupancy", value: "42 / 50 Active", icon: "desk" },
    ],
  },
  {
    id: "console",
    tabLabel: "Floor Console",
    eyebrow: "03 · Owner Command",
    title: "Live Floor & Fees.",
    subtitle: "Track occupied desks, Cash/UPI receipts & renewal alerts live.",
    metricBadge: "Automated Renewals",
    specs: ["Visual Seat Map", "Cash & UPI Ledger", "FCM Alerts"],
    image: "/images/showcase-console.jpg",
    imageAlt: "3D studio render of a tilted tablet showing live emerald seat map tiles and analytics",
    bgGradient: "from-[#061e1b] via-[#10423b] to-[#041513]",
    glowColor: "bg-brand-300/25",
    pillAccent: "text-brand-200",
    chips: [
      { label: "Collected", value: "₹68,400 / mo", icon: "fee" },
      { label: "Seats Filled", value: "92% Occupied", icon: "desk" },
    ],
  },
];

function ChipIcon({ kind }: { kind: "desk" | "qr" | "fee" }) {
  if (kind === "qr") return <QrCode className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />;
  if (kind === "fee")
    return <IndianRupee className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />;
  return <LayoutGrid className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />;
}

export function ScrollShowcase3D() {
  const [state, setState] = useState<{
    index: number;
    prevIndex: number | null;
    dir: "ltr" | "rtl";
    tick: number;
  }>({
    index: 0,
    prevIndex: null,
    dir: "ltr",
    tick: 0,
  });

  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const goTo = useCallback((nextIdx: number, dir: "ltr" | "rtl" = "ltr") => {
    setState((prev) => {
      const normalized = (nextIdx + SLIDES.length) % SLIDES.length;
      if (normalized === prev.index) return prev;
      return {
        index: normalized,
        prevIndex: prev.index,
        dir,
        tick: prev.tick + 1,
      };
    });
  }, []);

  // Auto-scroll left to right every 4.2s unless paused, hovered, or reduced-motion
  useEffect(() => {
    if (isPaused || isHovered || reducedMotion) return;
    const timer = window.setInterval(() => {
      goTo(state.index + 1, "ltr");
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, reducedMotion, state.index, goTo]);

  const activeSlide = SLIDES[state.index];
  const prevSlide = state.prevIndex !== null ? SLIDES[state.prevIndex] : null;

  const renderSlide = (slide: ShowcaseSlide, roleClass: string) => (
    <div
      className={`absolute inset-0 flex flex-col justify-between bg-linear-to-br p-5 sm:p-6 ${slide.bgGradient} ${roleClass}`}
    >
      {/* Ambient radial glow + micro dot grid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${slide.glowColor}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* Top metadata row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/95 backdrop-blur-md">
          <Sparkles className={`h-3 w-3 ${slide.pillAccent}`} aria-hidden="true" />
          <span>{slide.eyebrow}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
          <CheckCircle2 className={`h-3 w-3 ${slide.pillAccent}`} aria-hidden="true" />
          <span>{slide.metricBadge}</span>
        </span>
      </div>

      {/* Center 3D Visual + Floating Chips */}
      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        <div className={`relative w-full max-w-[390px] ${reducedMotion ? "" : "hero-float-3d"}`}>
          <div className="overflow-hidden rounded-2xl [mask-image:radial-gradient(ellipse_62%_64%_at_50%_50%,black_36%,transparent_88%)]">
            <img
              src={slide.image}
              alt={slide.imageAlt}
              width={1280}
              height={720}
              className="h-auto w-full object-cover select-none"
            />
          </div>
        </div>

        {/* Left & Right Floating Telemetry Chips */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 hidden rounded-xl border border-white/20 bg-black/45 px-2.5 py-1.5 backdrop-blur-md sm:flex sm:items-center sm:gap-2"
        >
          <ChipIcon kind={slide.chips[0].icon} />
          <div>
            <p className="text-[10px] font-medium text-white/70">{slide.chips[0].label}</p>
            <p className="tabular text-xs font-semibold text-white">{slide.chips[0].value}</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-1 hidden rounded-xl border border-white/20 bg-black/45 px-2.5 py-1.5 backdrop-blur-md sm:flex sm:items-center sm:gap-2"
        >
          <ChipIcon kind={slide.chips[1].icon} />
          <div>
            <p className="text-[10px] font-medium text-white/70">{slide.chips[1].label}</p>
            <p className="tabular text-xs font-semibold text-white">{slide.chips[1].value}</p>
          </div>
        </div>
      </div>

      {/* Bottom Headline & Specs */}
      <div className="relative z-10 space-y-2 pb-12 sm:pb-14">
        <h2 className="font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
          {slide.title}
        </h2>
        <p className="max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
          {slide.subtitle}
        </p>
        <ul className="flex flex-wrap gap-1.5 pt-0.5">
          {slide.specs.map((spec) => (
            <li
              key={spec}
              className="rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 text-[11px] font-medium text-white/90"
            >
              {spec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient outer teal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-linear-to-br from-brand-200/50 via-transparent to-ai-200/40 blur-2xl"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Jodo Library 3D interactive showcase"
        className="relative min-h-[470px] overflow-hidden rounded-2xl border border-brand-900/20 bg-brand-950 text-white shadow-sheet sm:min-h-[530px]"
      >
        {/* Outgoing Slide (exits smoothly to the right on LTR auto-scroll) */}
        {prevSlide && (
          <div
            key={`exit-${state.tick}-${prevSlide.id}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {renderSlide(
              prevSlide,
              reducedMotion
                ? "opacity-0"
                : state.dir === "ltr"
                  ? "hero-slide-exit-ltr"
                  : "hero-slide-exit-rtl",
            )}
          </div>
        )}

        {/* Active Slide (enters smoothly from left to right on LTR auto-scroll) */}
        <div
          key={`active-${state.tick}-${activeSlide.id}`}
          aria-live="off"
          className="absolute inset-0"
        >
          {renderSlide(
            activeSlide,
            state.prevIndex === null || reducedMotion
              ? ""
              : state.dir === "ltr"
                ? "hero-slide-enter-ltr"
                : "hero-slide-enter-rtl",
          )}
        </div>

        {/* Left & Right Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={() => goTo(state.index - 1, "rtl")}
          aria-label="Previous 3D library feature"
          className="absolute top-1/2 left-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-brand-700"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => goTo(state.index + 1, "ltr")}
          aria-label="Next 3D library feature"
          className="absolute top-1/2 right-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-brand-700"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Bottom Frosted Pill Switcher + WCAG 2.2.2 Pause/Play Control */}
        <div className="absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 px-3">
          <div className="flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-black/45 p-1 backdrop-blur-md">
            <div role="tablist" aria-label="3D showcase slides" className="flex items-center gap-1">
              {SLIDES.map((item, idx) => {
                const active = idx === state.index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goTo(idx, "ltr")}
                    className={`min-h-8 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-all sm:px-3 ${
                      active
                        ? "bg-white text-ink shadow-xs"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play auto-scroll" : "Pause auto-scroll"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {!reducedMotion && !isPaused && !isHovered && (
            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
              <div
                key={`prog-${state.tick}`}
                className="hero-progress-fill h-full origin-left bg-brand-300"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
