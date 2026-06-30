/**
 * LabPulse — layered scan-line pulse system for the Emerald & Gilt theme.
 * Three stacked sine bands (two emerald fills + the gold "Gilt Baseline")
 * drawn over two periods so a translateX(-50%) loop is seamless.
 * Mirrors the boat-charters Swell component exactly in structure.
 */

const BAND =
  "M0,112 C360,52 1080,172 1440,112 C1800,52 2520,172 2880,112 L2880,200 L0,200 Z";
const CREST =
  "M0,118 C360,58 1080,178 1440,118 C1800,58 2520,178 2880,118";

export default function LabPulse({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}
    >
      {/* Back band — deep lab-dark fill */}
      <div className="absolute bottom-0 left-0 h-full w-[200%] animate-scan" style={{ animationDuration: "26s" }}>
        <svg className="h-full w-full" viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path d={BAND} fill="#0d2b1e" fillOpacity="0.55" style={{ filter: "blur(1px)" }} />
        </svg>
      </div>

      {/* Mid band — emerald living-light fill, opposite direction */}
      <div
        className="absolute bottom-0 left-0 h-full w-[200%] animate-scan"
        style={{ animationDuration: "18s", animationDirection: "reverse" }}
      >
        <svg className="h-full w-full" viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path d={BAND} fill="#1C6E63" fillOpacity="0.10" />
        </svg>
      </div>

      {/* Crest — the Gilt Baseline (gold) with emerald refraction echo */}
      <div className="absolute bottom-0 left-0 h-full w-[200%] animate-scan" style={{ animationDuration: "12s" }}>
        <svg className="h-full w-full" viewBox="0 0 2880 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="giltBaseline" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9a7a10" />
              <stop offset="45%" stopColor="#F7D774" />
              <stop offset="52%" stopColor="#fffacd" />
              <stop offset="60%" stopColor="#F7D774" />
              <stop offset="100%" stopColor="#9a7a10" />
            </linearGradient>
          </defs>
          <path d={CREST} fill="none" stroke="#4BAA9D" strokeOpacity="0.4" strokeWidth="1" transform="translate(0,3)" />
          <path
            d={CREST}
            fill="none"
            stroke="url(#giltBaseline)"
            strokeOpacity="0.75"
            strokeWidth="1.6"
            style={{ filter: "drop-shadow(0 0 6px rgba(212,175,55,0.5))" }}
          />
        </svg>
      </div>
    </div>
  );
}
