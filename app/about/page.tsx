import {
  Microscope, ShieldCheck, Star, FlaskConical, MapPin, Award, Users, CheckCircle, Dna,
} from "lucide-react";
import Container from "@/components/Container";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: `About — ${siteConfig.name}`,
  description: `Learn how ${siteConfig.name} connects patients and referring physicians with the nation's leading pathology practices — and how a listing puts your practice in front of the people who need your expertise.`,
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.3em] uppercase text-teal-light mb-5">
      <span className="h-1.5 w-1.5 rotate-45 bg-teal-light shadow-[0_0_8px_2px_rgba(75,170,157,0.6)]" />
      {children}
    </p>
  );
}

const VALUES = [
  {
    icon: Microscope,
    title: "Be Found at the Right Moment",
    body: "Physicians and patients research before they refer. A listing puts your practice in front of the right people exactly when they are selecting a pathologist.",
  },
  {
    icon: ShieldCheck,
    title: "Built on Verified Expertise",
    body: "Diagnostic accuracy is a matter of patient outcomes. A professional profile lets physicians and patients evaluate your subspecialties, credentials, and capabilities before choosing a partner.",
  },
  {
    icon: Star,
    title: "Stand Out in Your Specialty",
    body: "Showcase your subspecialty focus, technology, board certifications, and diagnostic philosophy — what makes your practice the right choice for complex and routine cases alike.",
  },
];

const INCLUDED = [
  {
    icon: FlaskConical,
    title: "Dedicated Practice Profile",
    body: "A polished page presenting your practice, subspecialties, credentials, and contact details — optimized for physicians and patients searching by city.",
  },
  {
    icon: MapPin,
    title: "City Directory Placement",
    body: "Appear in every city where you practice, so referring physicians and patients can find you no matter where they're searching.",
  },
  {
    icon: Award,
    title: "Featured Upgrade",
    body: "Claim the single Featured spot per city for premium, top-of-page placement — the most visible position in your market.",
  },
  {
    icon: Users,
    title: "Subspecialty Spotlight",
    body: "Highlight your areas of diagnostic expertise — from surgical pathology and cytopathology to molecular and neuropathology — so the right cases find the right pathologist.",
  },
];

const SUBSPECIALTIES = [
  "Anatomic Pathology",
  "Clinical Pathology",
  "Surgical Pathology",
  "Cytopathology",
  "Neuropathology",
  "Dermatopathology",
  "Hematopathology",
  "Forensic Pathology",
  "Molecular Pathology",
  "Pediatric Pathology",
  "GI Pathology",
  "Breast Pathology",
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-dark text-pearl py-20 sm:py-28">
        <div className="absolute inset-0 carbon opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-teal/10 blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-10 w-[320px] h-[320px] rounded-full bg-gold/[0.06] blur-[90px] pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <Eyebrow>The Pathology Directory</Eyebrow>
              <h1 className="race-head text-4xl sm:text-5xl lg:text-6xl text-pearl mb-6 leading-[1.05]">
                Where Precision Meets{" "}
                <span className="race-head--accent">Patient Discovery.</span>
              </h1>
              <p className="text-lg sm:text-xl text-pearl/70 leading-relaxed">
                {siteConfig.name} connects patients and referring physicians with the nation&apos;s
                leading pathology practices — so every case finds the right expertise, and every
                great practice gets found.
              </p>
            </div>
          </FadeIn>
        </Container>
        <div className="absolute inset-x-0 bottom-0"><div className="h-px waterline" /></div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 carbon opacity-[0.35] pointer-events-none" />
        <Container className="relative">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <Eyebrow>Our Mission</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                Helping Physicians and Patients Choose with Confidence
              </h2>
              <div className="h-px waterline w-24 mx-auto mb-8" />
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="space-y-5 text-muted leading-relaxed text-lg text-left sm:text-center">
                <p>
                  Selecting a pathology practice is one of the most consequential decisions in a
                  patient&apos;s care journey. Physicians and patients don&apos;t choose the first
                  name they see — they compare subspecialty expertise, diagnostic capabilities,
                  turnaround times, technology, credentials, and track record.
                </p>
                <p>
                  We built {siteConfig.name} to make that process easier on both sides. For
                  physicians and patients, it&apos;s a trusted, curated place to discover and
                  compare pathology practices by city and subspecialty. For practices, it&apos;s a
                  refined platform to communicate exactly what makes your diagnostic team exceptional
                  — and to be visible at the moment it matters most.
                </p>
                <p>
                  Pathology is the foundation of modern medicine. The right diagnosis drives every
                  treatment decision that follows. Our directory exists to ensure the expertise your
                  patients need is never hard to find.
                </p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Why list ─────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-x-0 top-0"><div className="h-px waterline" /></div>
        <div className="absolute inset-0 dot-grid opacity-[0.1] pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <Eyebrow>Why Get Listed</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                Every Referral Starts with Research
              </h2>
              <p className="text-muted text-lg">
                Before a physician refers a case or a patient chooses a practice, they research.
                A listing keeps your practice part of that conversation.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, body }, i) => (
              <FadeIn key={title} delay={i * 0.08}>
                <div className="group glass rounded-2xl p-7 h-full hover:border-teal/40 hover:-translate-y-1.5 transition-all duration-300">
                  <div className="h-12 w-12 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 animate-glow-breathe">
                    <Icon className="h-5 w-5 text-teal-light" />
                  </div>
                  <h3 className="race-head text-xl text-pearl mb-2">{title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── What's included ──────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 carbon opacity-[0.35] pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-14">
              <Eyebrow>What You Get</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                Everything a Listing Includes
              </h2>
              <div className="h-px waterline w-24 mx-auto" />
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {INCLUDED.map(({ icon: Icon, title, body }, i) => (
              <FadeIn key={title} delay={i * 0.07}>
                <div className="flex gap-4 rounded-2xl glass p-6 h-full hover:border-teal/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="h-11 w-11 flex-shrink-0 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-teal-light" />
                  </div>
                  <div>
                    <h3 className="race-head text-lg text-pearl mb-1">{title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Subspecialties ───────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-x-0 top-0"><div className="h-px waterline" /></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal/10 blur-3xl rounded-full pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-10 max-w-2xl mx-auto">
              <Eyebrow>Every Subspecialty Welcome</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                From Surgical Pathology to Molecular Diagnostics
              </h2>
              <p className="text-muted text-lg">
                Whatever your diagnostic focus, your profile helps physicians and patients find
                the subspecialty expertise they need.
              </p>
            </div>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-3">
            {SUBSPECIALTIES.map((s, i) => {
              const premium = s === "Molecular Pathology";
              return (
                <FadeIn key={s} delay={i * 0.04}>
                  <span className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium ${premium ? "border border-gold/50 text-gold-light bg-gold/[0.06]" : "glass text-pearl/90"}`}>
                    <Dna className={`h-3.5 w-3.5 ${premium ? "text-gold" : "text-teal"}`} />
                    {s}
                  </span>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <Container className="relative">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-navy to-navy-dark text-center px-6 py-16 sm:py-20">
              <div className="absolute inset-0 carbon opacity-20 pointer-events-none" />
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-40 bg-gold/15 blur-3xl rounded-full pointer-events-none" />
              <div className="relative">
                <Eyebrow>Pre-Launch Pricing</Eyebrow>
                <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                  Claim Your City Before the{" "}
                  <span className="race-head--accent">August 2026</span> Launch
                </h2>
                <p className="text-muted max-w-xl mx-auto mb-8 text-lg">
                  Reserve your listing now and reach patients and referring physicians at the
                  moment they are searching for pathology expertise in your city.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button href="/apply" variant="primary" size="lg">List Your Practice</Button>
                  <Button href="/how-it-works" variant="outline-light" size="lg">How It Works</Button>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
                  {["One-time annual fee", "Verified pathology practices", "Only 1 Featured per city"].map((t) => (
                    <span key={t} className="inline-flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal flex-shrink-0" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
