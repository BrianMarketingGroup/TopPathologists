import Image from "next/image";
import { siteConfig } from "@/site.config";

interface LogoProps {
  variant?: "onDark" | "onLight";
  className?: string;
  style?: React.CSSProperties;
}

export default function Logo({ variant = "onDark", className = "", style }: LogoProps) {
  const topColor = variant === "onDark" ? "#FFFFFF" : "#0d2b1e";
  const bottomColor = "#4BAA9D";
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`} style={style}>
      {/* Logo mark */}
      <Image
        src="/logo-mark.png"
        alt="TopPathologists.com logo"
        width={36}
        height={36}
        className="flex-shrink-0 rounded-full"
        style={{ objectFit: "contain" }}
      />
      {/* Wordmark */}
      <div className="flex flex-col leading-[1.1]">
        <span
          className="font-sans font-black uppercase tracking-[0.18em]"
          style={{ color: topColor, fontSize: "1.15em" }}
        >
          {siteConfig.wordmark.top}
        </span>
        <span
          className="font-sans font-black uppercase"
          style={{ color: bottomColor, fontSize: "0.72em", letterSpacing: "0.06em" }}
        >
          {siteConfig.wordmark.bottom}
          <span style={{ fontSize: "0.78em" }}>{siteConfig.wordmark.tld}</span>
        </span>
      </div>
    </div>
  );
}
