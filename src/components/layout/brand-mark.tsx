import { cn } from "@/lib/utils/cn";

/**
 * Official GU-LMS mark — circular gradient fallback with inner highlight,
 * matching the landing and auth brand lockups.
 */
export function BrandMark({
  size = "md",
  className,
  logoUrl,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
  logoUrl?: string | null;
}) {
  const dims =
    size === "sm"
      ? "h-7 w-7"
      : size === "lg"
        ? "h-12 w-12"
        : "h-9 w-9";
  const logoDims =
    size === "sm"
      ? "h-8 w-8 rounded-full"
      : size === "lg"
        ? "h-14 w-14 rounded-full"
        : "h-10 w-10 rounded-full";
  const icon = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";
  const showLogo = Boolean(logoUrl);

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        showLogo
          ? "overflow-hidden bg-transparent"
          : "bg-[linear-gradient(140deg,hsl(221_83%_53%)_0%,hsl(215_90%_60%)_52%,hsl(226_72%_44%)_100%)] shadow-[0_10px_22px_-10px_hsl(221_83%_53%/0.6)] ring-1 ring-white/40 dark:ring-white/15",
        showLogo ? logoDims : dims,
        className
      )}
      aria-hidden
    >
      {showLogo ? (
        // eslint-disable-next-line @next/next/no-img-element -- the small API-hosted logo stays a native image to keep the static landing page free of image-client JavaScript.
        <img
          src={logoUrl ?? undefined}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full rounded-full object-contain"
        />
      ) : (
        <>
          <span
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(120%_90%_at_30%_18%,rgba(255,255,255,0.45),transparent_55%)]"
            aria-hidden
          />
          <svg
            className={cn("relative text-white", icon)}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m22 10-10-5L2 10l10 5 10-5Z" />
            <path d="M6 12v5c3 2.5 9 2.5 12 0v-5" />
            <path d="M22 10v6" />
          </svg>
        </>
      )}
    </span>
  );
}
