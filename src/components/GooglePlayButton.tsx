type GooglePlayButtonProps = {
  variant?: "dark" | "light";
  className?: string;
};

const PLAYSTORE_URL =
  process.env.NEXT_PUBLIC_PLAYSTORE_URL || "https://play.google.com/store";

export function GooglePlayButton({
  variant = "dark",
  className = "",
}: GooglePlayButtonProps) {
  const styles =
    variant === "light"
      ? "bg-white text-ink hover:bg-brand-50 border border-white/20"
      : "bg-ink text-white hover:bg-[#1d2939] border border-ink";

  const eyebrowStyles = variant === "light" ? "text-muted" : "text-white/75";

  return (
    <a
      href={PLAYSTORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Jodo Library app on Google Play Store (opens in a new tab)"
      className={`inline-flex min-h-12 items-center gap-3 rounded-lg px-4 py-2 shadow-xs transition-colors ${styles} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.52.23-.995.61-1.34Z"
        />
        <path
          fill="#34A853"
          d="M17.224 8.568L13.793 12l-10.183-10.186c.385-.353.95-.465 1.482-.166l12.132 6.92Z"
        />
        <path
          fill="#FBBC05"
          d="M20.69 10.546a1.65 1.65 0 0 1 0 2.908l-3.466 1.978L13.793 12l3.431-3.432 3.466 1.978Z"
        />
        <path
          fill="#EA4335"
          d="M13.793 12l3.431 3.432-12.132 6.92c-.532.299-1.097.187-1.482-.166L13.793 12Z"
        />
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span
          className={`text-[10px] font-semibold tracking-wider uppercase ${eyebrowStyles}`}
        >
          Get it on
        </span>
        <span className="font-display mt-0.5 text-[15px] font-bold tracking-tight">
          Google Play
        </span>
      </span>
    </a>
  );
}
