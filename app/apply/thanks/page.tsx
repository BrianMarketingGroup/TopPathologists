import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Container from "@/components/Container";
import { siteConfig } from "@/site.config";

export default function ThanksPage() {
  return (
    <section className="py-24 bg-pearl min-h-screen">
      <Container>
        <div className="max-w-lg mx-auto text-center">
          <div className="h-16 w-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-teal" />
          </div>
          <h1 className="text-3xl font-black text-navy mb-4">Application Received</h1>
          <p className="text-muted mb-3 leading-relaxed">
            Thank you for applying to list your practice on TopPathologists.com.
            Your listing goes live with the August 2026 directory launch. If we
            have any questions while setting it up, we&apos;ll reach out.
          </p>
          <p className="text-muted mb-8 text-sm leading-relaxed">
            Your listing is active for a full 12-month term beginning at launch.
          </p>
          <p className="text-xs text-muted mb-8">
            Your payment will appear on your card or bank statement as{" "}
            <span className="font-medium text-navy">Digital Service Brands</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors">
              Return Home
            </Link>
            <a href={siteConfig.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-pearl-dark text-sm font-semibold text-navy hover:bg-pearl-dark/50 transition-colors">
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
