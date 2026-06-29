import Container from "@/components/Container";
import Button from "@/components/Button";
import { siteConfig } from "@/site.config";

export const metadata = { title: `About — ${siteConfig.name}` };

export default function AboutPage() {
  return (
    <section className="py-20 bg-pearl">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-black text-navy mb-6">About TopPathologists.com</h1>
          <div className="prose prose-slate max-w-none space-y-5 text-muted leading-relaxed">
            <p>
              TopPathologists.com is a national directory designed to connect patients and referring
              physicians with leading pathology practices across the United States. Our mission is to
              help patients and healthcare providers make confident, informed decisions when selecting
              a pathologist.
            </p>
            <p>
              We understand that choosing a pathology practice is an important decision. Physicians
              and patients compare subspecialty expertise, diagnostic capabilities, turnaround times,
              credentials, and overall fit. Our directory gives practices a professional platform to
              communicate exactly what sets them apart.
            </p>
            <p>
              Whether you specialize in surgical pathology, cytopathology, neuropathology, molecular
              pathology, or another subspecialty, a listing on TopPathologists.com helps ensure your
              practice is visible when patients and referrers are actively searching for expertise.
            </p>
            <p>
              Each year, we recognize outstanding practices through the TopPathologists.com
              Pathology Excellence Awards — celebrating the practices that go above and beyond
              in diagnostic precision, patient care, and innovation.
            </p>
          </div>
          <div className="mt-10">
            <Button href="/apply" variant="primary" size="lg">List Your Practice</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
