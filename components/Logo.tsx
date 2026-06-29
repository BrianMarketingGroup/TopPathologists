import { siteConfig } from "@/site.config";

interface LogoProps {
  variant?: "onDark" | "onLight";
  className?: string;
}

export default function Logo({ variant = "onDark", className = "" }: LogoProps) {
  const topColor = variant === "onDark" ? "#FFFFFF" : "#1a4e3a";
  const tealColor = "#0f766e";
  return (
    <div className={`flex items-center gap-[0.55em] select-none ${className}`}>
      <div className="flex flex-col leading-[1.1]">
        <span
          className="font-sans font-black uppercase tracking-[0.18em]"
          style={{ color: topColor, fontSize: "1.15em" }}
        >
          {siteConfig.wordmark.top}
        </span>
        <span
          className="font-sans font-black uppercase"
          style={{ color: tealColor, fontSize: "0.72em", letterSpacing: "0.06em" }}
        >
          {siteConfig.wordmark.bottom}<span style={{ fontSize: "0.78em" }}>{siteConfig.wordmark.tld}</span>
        </span>
      </div>
    </div>
  );
}
