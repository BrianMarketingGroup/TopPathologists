import { CheckCircle, Shield, Star, Zap } from "lucide-react";
import Container from "@/components/Container";
import ApplyForm from "@/components/ApplyForm";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: `List Your Practice — ${siteConfig.name}`,
  description: "Apply to list your pathology practice on TopPathologists.com and reach patients and referring physicians searching for pathology expertise in your city.",
};

const TRUST = [
  { icon: Star, text: "Only 1 Featured Listing per city" },
  { icon: Shield, text: "Verified pathology practices only" },
  { icon: Zap, text: "Goes live August 2026" },
];

const INCLUDED = [
  "Dedicated practice profile page",
  "Subspecialties & credentials display",
  "City directory placement",
  "Contact information",
  "TopPathologists.com recognition badge",
  "Annual Excellence Award",
];

export default function ApplyPage() {
  return (
    <>
      {/* Dark header */}
      <section className="bg-navy-dark text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #0891b2 0%, transparent 60%)" }}
        />
        <Container className="relative text-center">
          <div className="inline-flex items-center gap-2 bg-teal/20 border border-teal/30 rounded-full px-4 py-1.5 text-sm text-teal-light font-medium mb-5">
            <Zap className="h-3.5 w-3.5" />
            Pre-launch pricing — secure your 1-year term now
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            List Your Practice
          </h1>
          <p className="text-white/65 max-w-xl mx-auto text-lg">
            Secure your listing before the August 2026 launch and reach patients
            and referring physicians searching for pathology expertise in your city.
          </p>
          {/* Trust row */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-8 text-sm text-white/60">
            {TRUST.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-teal" />
                {text}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + sidebar */}
      <section className="bg-pearl py-12 min-h-screen">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col gap-6 sticky top-24">
              {/* What's included */}
              <div className="bg-white rounded-2xl border border-pearl-dark shadow-sm p-6">
                <p className="text-xs font-bold text-teal uppercase tracking-widest mb-4">What&apos;s Included</p>
                <ul className="space-y-2.5">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-navy/80">
                      <CheckCircle className="h-4 w-4 text-teal flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing */}
              <div className="bg-navy-dark rounded-2xl p-6 text-white">
                <p className="text-xs font-bold text-teal-light uppercase tracking-widest mb-4">Pricing</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/65">Basic listing</span>
                    <span className="font-bold">$289 / city</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Featured listing</span>
                    <span className="font-bold text-gold">+$689 / city</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Additional featured</span>
                    <span className="font-bold text-gold">+$345 / city</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 text-xs text-white/45 leading-relaxed">
                    One-time annual fee. 12-month term.
                  </div>
                </div>
              </div>

              {/* Help */}
              <div className="rounded-xl border border-pearl-dark bg-white p-5 text-center">
                <p className="text-sm font-semibold text-navy mb-1">Need help?</p>
                <p className="text-xs text-muted mb-3">Our team is available to walk you through the listing process.</p>
                <a href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-teal-light transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
            </aside>

            {/* Form card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg border border-pearl-dark overflow-hidden">
                {/* Card header */}
                <div className="bg-gradient-to-r from-navy to-navy-light px-8 py-5 flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold">Practice Application</p>
                    <p className="text-white/55 text-xs mt-0.5">All information is kept confidential</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-teal/20 border border-teal/30 rounded-full px-3 py-1.5">
                    <Shield className="h-3 w-3 text-teal" />
                    <span className="text-teal-light text-xs font-semibold">Secure</span>
                  </div>
                </div>
                {/* Form body */}
                <div className="p-6 sm:p-8">
                  <ApplyForm />
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>
    </>
  );
}
