import Container from "@/components/Container";
import Button from "@/components/Button";
import { CheckCircle } from "lucide-react";
import { PRICING, formatCurrency } from "@/lib/pricing";
import { siteConfig } from "@/site.config";

export const metadata = { title: `How It Works — ${siteConfig.name}` };

export default function HowItWorksPage() {
  return (
    <section className="py-20 bg-pearl">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-black text-navy mb-4">How It Works</h1>
          <p className="text-muted text-lg mb-12">
            Getting your practice listed is simple. Here&apos;s what to expect.
          </p>

          <div className="space-y-10 mb-16">
            {[
              {
                step: "01",
                title: "Submit Your Application",
                body: "Complete our online application with your practice information, city selections, specialties, and preferred listing tier. The process takes about 10 minutes.",
              },
              {
                step: "02",
                title: "We Review and Build Your Profile",
                body: "Our team reviews your application, confirms your information, and publishes your professional practice profile on TopPathologists.com.",
              },
              {
                step: "03",
                title: "Patients and Physicians Discover Your Practice",
                body: "Your listing appears in our directory when patients and referring physicians search for pathologists in your city. Featured listings receive top placement and a highlighted badge.",
              },
              {
                step: "04",
                title: "Annual Excellence Awards",
                body: "All listed practices are eligible for consideration in our annual Pathology Excellence Awards — an additional recognition opportunity within your community.",
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="flex gap-6">
                <div className="h-12 w-12 rounded-full bg-teal flex items-center justify-center text-white font-black flex-shrink-0">
                  {step}
                </div>
                <div>
                  <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
                  <p className="text-muted leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-2xl border border-pearl-dark p-8 mb-10 shadow-sm">
            <h2 className="text-2xl font-black text-navy mb-2">Pricing</h2>
            <p className="text-muted mb-6">One-time annual fee. No recurring charges.</p>

            <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 mb-6">
              <p className="font-bold text-navy mb-1">Pre-Launch Special</p>
              <p className="text-muted text-sm">Sign up before our August 2026 launch and secure your listing at pre-launch pricing — a full 12-month term at the standard annual rate.</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-muted uppercase tracking-widest mb-2">Basic Listing</p>
                <p className="text-3xl font-black text-navy">{formatCurrency(PRICING.cityListing)}</p>
                <p className="text-muted text-sm">per city / year</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-muted uppercase tracking-widest mb-2">Featured Listing</p>
                <p className="text-3xl font-black text-navy">+{formatCurrency(PRICING.cityFeatured)}</p>
                <p className="text-muted text-sm">first city · +{formatCurrency(PRICING.cityFeaturedAdditional)} additional (50% off)</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-pearl-dark">
              <ul className="space-y-2 text-sm text-muted">
                {[
                  "Only 1 Featured Listing available per city",
                  "Normal term: 12 months, paid once",
                  "Featured listings receive priority placement",
                  "All practices eligible for Pathology Excellence Awards",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-teal flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button href="/apply" variant="primary" size="lg">List Your Practice</Button>
        </div>
      </Container>
    </section>
  );
}
