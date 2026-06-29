import Image from "next/image";
import { CheckCircle, Star, TrendingUp, Shield, Users, Zap, Award } from "lucide-react";
import Container from "@/components/Container";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import DirectoryPreview from "@/components/DirectoryPreview";
import AwardsDinner from "@/components/AwardsDinner";
import Faq from "@/components/Faq";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import FinalCta from "@/components/FinalCta";
import { faqItems } from "@/content/faq";
import { siteConfig } from "@/site.config";

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Increase Your Visibility",
    body: "Get your practice in front of patients and referring physicians actively searching for pathology expertise and diagnostic services in your area.",
  },
  {
    icon: Shield,
    title: "Build Trust and Credibility",
    body: "A professional profile helps patients and healthcare providers learn about your subspecialties, credentials, and diagnostic capabilities before choosing a pathologist.",
  },
  {
    icon: Star,
    title: "Differentiate Your Practice",
    body: "Showcase your subspecialties, technology, board certifications, and diagnostic philosophy — what makes your practice the right choice for complex cases.",
  },
  {
    icon: Users,
    title: "Reach Referrers and Patients",
    body: "Physicians and patients compare pathology practices before selecting a partner. A listing ensures your practice is part of that research process.",
  },
  {
    icon: Zap,
    title: "Highlight Your Subspecialty Expertise",
    body: "Whether you specialize in surgical pathology, cytopathology, neuropathology, molecular pathology, or another subspecialty, your profile communicates exactly what sets you apart.",
  },
  {
    icon: Award,
    title: "Strengthen Your Online Presence",
    body: "An enhanced listing provides another trusted channel through which referring physicians and patients can discover and evaluate your practice.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Submit Your Application",
    body: "Complete our simple application with your practice details, specialties, and the cities where you want to be listed.",
  },
  {
    step: "02",
    title: "Your Profile Goes Live",
    body: "We build and publish your professional practice profile, optimized to appear when patients and physicians search for pathologists in your city.",
  },
  {
    step: "03",
    title: "Patients Find Your Practice",
    body: "Prospective patients and referring physicians discover your listing, learn about your subspecialties and capabilities, and reach out directly.",
  },
];

const SPECIALTIES = [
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

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="bg-navy-dark text-white pt-16 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 60% 50%, #0891b2 0%, transparent 55%)" }}
        />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            {/* Text */}
            <div className="py-12 lg:py-20">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]">
                Where Precision Meets<br />
                <span className="text-teal-light">Patient Discovery.</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/75 mb-10 max-w-xl leading-relaxed">
                TopPathologists.com connects patients and referring physicians with leading pathology
                practices. A listing puts your expertise in front of people actively searching for
                pathology care — at the moment they need it most.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="/apply" variant="primary" size="lg">
                  List Your Practice
                </Button>
                <Button href="/how-it-works" variant="outline-light" size="lg">
                  How It Works
                </Button>
              </div>
            </div>
            {/* Hero image */}
            <div className="hidden lg:flex items-end justify-end relative">
              <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal/10 blur-3xl pointer-events-none" />
              <div className="relative rounded-t-2xl overflow-hidden shadow-2xl w-full max-w-sm ml-auto"
                style={{ aspectRatio: "4/5" }}>
                <Image
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=560&h=700&fit=crop&q=85"
                  alt="Pathologist in lab"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="360px"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Trust strip ──────────────────────────────────────────────── */}
      <section className="bg-navy py-5 border-y border-navy-light">
        <Container>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-3 text-white/70 text-sm font-medium">
            {[
              "Verified Pathology Practices",
              "Launch Date: August 2026",
              "Pre-Launch Pricing Available",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-teal" />
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Why list ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-pearl dot-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pearl via-transparent to-pearl pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold tracking-widest text-teal uppercase mb-3">Why Get Listed</p>
              <h2 className="text-3xl sm:text-4xl font-black text-navy mb-4">
                Physicians and Patients Research Before They Refer
              </h2>
              <p className="text-muted max-w-2xl mx-auto text-lg">
                Before selecting a pathologist, physicians and patients compare subspecialty expertise,
                credentials, turnaround times, and diagnostic capabilities. A listing on TopPathologists.com
                ensures your practice is part of that decision-making process.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map(({ icon: Icon, title, body }, i) => (
              <FadeIn key={title} delay={i * 0.07}>
                <div className="group glass-light rounded-2xl p-7 shadow-sm hover:border-glow-teal hover:-translate-y-1.5 transition-all duration-300 h-full cursor-default">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-teal/20 to-teal/5 flex items-center justify-center mb-5 group-hover:from-teal/30 group-hover:to-teal/10 transition-all duration-300 border border-teal/15">
                    <Icon className="h-5 w-5 text-teal" />
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{body}</p>
                  <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-teal to-teal/0 group-hover:w-full transition-all duration-500" />
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Directory preview ─────────────────────────────────────────── */}
      <DirectoryPreview />

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="py-24 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold tracking-widest text-teal-light uppercase mb-3">Simple Process</p>
              <h2 className="text-3xl sm:text-4xl font-black mb-4">Three Steps to Get Listed</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px">
              <div className="h-full bg-gradient-to-r from-teal/40 via-teal/20 to-teal/40" />
            </div>
            {HOW_IT_WORKS.map(({ step, title, body }, i) => (
              <FadeIn key={step} delay={i * 0.12} direction="up">
                <div className="text-center relative group">
                  <div className="relative inline-flex mb-6">
                    <div className="absolute inset-0 rounded-full bg-teal/30 blur-md group-hover:bg-teal/50 transition-all duration-300 animate-glow-pulse" />
                    <div className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal to-teal/70 text-white text-xl font-black shadow-lg shadow-teal/40 group-hover:scale-110 transition-transform duration-300 ring-2 ring-teal/30">
                      {step}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-3">{title}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Specialties ──────────────────────────────────────────────── */}
      <section className="py-20 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal/8 blur-3xl rounded-full pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold tracking-widest text-teal-light uppercase mb-3">All Subspecialties Welcome</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                Showcase What Makes Your<br className="hidden sm:block" /> Practice Unique
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Whether you focus on surgical pathology, cytopathology, molecular diagnostics, or a
                rare subspecialty — your listing highlights your specific expertise.
              </p>
            </div>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {SPECIALTIES.map((s, i) => (
              <FadeIn key={s} delay={i * 0.04}>
                <span className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 text-sm font-semibold text-white/90 hover:border-teal/40 hover:text-teal-light hover:bg-teal/10 transition-all duration-200 cursor-default">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal flex-shrink-0" />
                  {s}
                </span>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <div className="text-center">
              <Button href="/apply" variant="primary" size="lg">Get Listed Now</Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────── */}
      <section id="pricing" className="py-24 bg-navy-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-gold/8 blur-3xl rounded-full pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-sm font-semibold tracking-widest text-gold-light uppercase mb-3">Transparent Pricing</p>
              <h2 className="text-3xl sm:text-4xl font-black mb-4">Simple, One-Time Annual Fee</h2>
              <p className="text-white/65 max-w-xl mx-auto">
                No monthly subscriptions. No per-click fees. Pay once and your listing is live for a full 12-month term.
              </p>
            </div>
          </FadeIn>

          {/* Pre-launch callout */}
          <FadeIn delay={0.1}>
            <div className="relative overflow-hidden bg-gradient-to-r from-gold/15 via-gold/10 to-gold/15 border border-gold/30 rounded-2xl p-6 mb-14 text-center max-w-2xl mx-auto">
              <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-transparent via-gold/5 to-transparent pointer-events-none" />
              <p className="text-gold font-bold text-lg mb-1">⚡ Pre-Launch Special</p>
              <p className="text-white/80 text-sm">
                Sign up before our August 2026 launch and secure your listing at pre-launch pricing —
                a full 12-month term at the standard annual rate.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto items-start">
            {/* Basic */}
            <FadeIn delay={0.15}>
              <div className="glass rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-black text-xl mb-1">Basic Listing</h3>
                <p className="text-white/55 text-sm mb-6">Standard directory placement</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">$289</span>
                  <span className="text-white/55 ml-2 text-sm">/ city / year</span>
                </div>
                <ul className="space-y-3 text-sm text-white/70 mb-8">
                  {[
                    "Practice profile page",
                    "Specialty & services listing",
                    "City directory placement",
                    "Contact information",
                    "Practice description",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button href="/apply" variant="outline-light" size="md" className="w-full">Get Basic Listing</Button>
              </div>
            </FadeIn>

            {/* Featured */}
            <FadeIn delay={0.25}>
              <div className="relative mt-6 md:mt-0 rounded-2xl p-[1px] bg-gradient-to-br from-teal via-teal/60 to-teal/30 glow-teal">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
                  <span className="bg-teal text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg shadow-teal/40">
                    Featured — Only 1 Per City
                  </span>
                </div>
                <div className="bg-navy-dark/95 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-teal/10 blur-2xl rounded-full pointer-events-none" />
                  <h3 className="font-black text-xl mb-1 text-white">Featured Listing</h3>
                  <p className="text-white/55 text-sm mb-6">Premium placement + spotlight badge</p>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-gradient-teal">$689</span>
                    <span className="text-white/55 ml-2 text-sm">/ city / year</span>
                  </div>
                  <ul className="space-y-3 text-sm text-white/80 mb-8 relative">
                    {[
                      "Everything in Basic",
                      "Featured badge + top placement",
                      "Highlighted in search results",
                      "Only 1 available per city",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-teal flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button href="/apply" variant="primary" size="md" className="w-full">Get Featured Listing</Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ── Awards & Recognition Dinner ──────────────────────────────── */}
      <AwardsDinner />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <Faq
        items={faqItems}
        title="Common Questions"
        subtitle="Everything you need to know about getting listed on TopPathologists.com."
      />

      {/* ── Announcement banner ──────────────────────────────────────── */}
      <AnnouncementBanner />

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <FinalCta />
    </>
  );
}
