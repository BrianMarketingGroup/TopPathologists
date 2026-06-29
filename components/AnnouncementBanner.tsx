import { Phone, Sparkles } from "lucide-react";
import Container from "./Container";
import { siteConfig } from "@/site.config";

export default function AnnouncementBanner() {
  return (
    <section className="bg-navy-dark border-y border-teal/20 py-8">
      <Container>
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-teal/20 border border-teal/30">
            <Sparkles className="h-5 w-5 text-teal-light" />
          </div>
          <div>
            <p className="text-lg font-semibold text-white">
              Applications Are Now Open — Pre-Launch Pricing Available.
            </p>
            <p className="text-white/60 text-sm mt-0.5">
              List your pathology practice before August 2026 and secure your 1-year listing at pre-launch pricing.
            </p>
          </div>
          <div className="flex-shrink-0 ml-auto hidden sm:flex items-center gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-teal/40 bg-teal/10 px-4 py-2 text-sm font-semibold text-teal-light hover:bg-teal/20 hover:border-teal/60 transition-colors"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
