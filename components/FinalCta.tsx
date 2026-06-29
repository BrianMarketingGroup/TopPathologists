import { ArrowRight, Phone } from "lucide-react";
import Button from "./Button";
import Container from "./Container";
import { siteConfig } from "@/site.config";

export default function FinalCta() {
  return (
    <section className="bg-navy py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal via-transparent to-transparent pointer-events-none" />

      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-teal-light uppercase tracking-widest mb-4">
            List Your Practice
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Reach More
            <br />
            <span className="text-teal-light">Patients?</span>
          </h2>
          <div className="w-12 h-0.5 bg-teal/40 mx-auto mb-8" />
          <p className="text-white/70 text-xl leading-relaxed mb-10">
            Secure your listing before our August 2026 launch and lock in pre-launch pricing —
            the balance of 2026 plus all of 2027 at the standard annual rate.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/apply" variant="primary" size="lg">
              List Your Practice
              <ArrowRight className="h-5 w-5" />
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20 hover:border-white/50 transition-colors"
            >
              <Phone className="h-5 w-5 text-teal-light" />
              {siteConfig.phone}
            </a>
          </div>
          <p className="text-white/30 text-xs mt-6">
            Prefer to talk? Our team is ready to answer your questions.
          </p>
        </div>
      </Container>
    </section>
  );
}
