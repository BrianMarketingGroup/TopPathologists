import { MapPin, CheckCircle, Dna } from "lucide-react";
import Container from "@/components/Container";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: `Coverage — ${siteConfig.name}`,
  description: `${siteConfig.name} launches in 200+ U.S. cities in August 2026. See which markets are covered and secure your listing before launch.`,
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.3em] uppercase text-teal-light mb-5">
      <span className="h-1.5 w-1.5 rotate-45 bg-teal-light shadow-[0_0_8px_2px_rgba(75,170,157,0.6)]" />
      {children}
    </p>
  );
}

const FEATURED_CITIES = [
  { city: "New York", state: "NY" },
  { city: "Los Angeles", state: "CA" },
  { city: "Chicago", state: "IL" },
  { city: "Houston", state: "TX" },
  { city: "Dallas", state: "TX" },
  { city: "Phoenix", state: "AZ" },
  { city: "Philadelphia", state: "PA" },
  { city: "San Antonio", state: "TX" },
  { city: "San Diego", state: "CA" },
  { city: "Atlanta", state: "GA" },
  { city: "Denver", state: "CO" },
  { city: "Seattle", state: "WA" },
  { city: "Boston", state: "MA" },
  { city: "Miami", state: "FL" },
  { city: "Nashville", state: "TN" },
  { city: "Las Vegas", state: "NV" },
  { city: "Charlotte", state: "NC" },
  { city: "Austin", state: "TX" },
  { city: "Indianapolis", state: "IN" },
  { city: "Columbus", state: "OH" },
  { city: "San Francisco", state: "CA" },
  { city: "Portland", state: "OR" },
  { city: "Minneapolis", state: "MN" },
  { city: "Detroit", state: "MI" },
];

const STATS = [
  { value: "200+", label: "U.S. Cities at Launch" },
  { value: "50", label: "States Covered" },
  { value: "1", label: "Featured Listing Per City" },
  { value: "2026", label: "Directory Launch Year" },
];

export default function CoveragePage() {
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
              <Eyebrow>National Coverage</Eyebrow>
              <h1 className="race-head text-4xl sm:text-5xl lg:text-6xl text-pearl mb-6 leading-[1.05]">
                Launching in{" "}
                <span className="race-head--accent">200+ U.S. Cities.</span>
              </h1>
              <p className="text-lg sm:text-xl text-pearl/70 leading-relaxed">
                {siteConfig.name} covers major metropolitan areas and secondary markets across
                all 50 states — so patients and referring physicians can find top pathology
                expertise wherever they are.
              </p>
            </div>
          </FadeIn>
        </Container>
        <div className="absolute inset-x-0 bottom-0"><div className="h-px waterline" /></div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-navy-dark relative">
        <div className="absolute inset-0 carbon opacity-[0.35] pointer-events-none" />
        <Container className="relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label }, i) => (
              <FadeIn key={label} delay={i * 0.07}>
                <div className="text-center glass rounded-2xl py-8 px-4">
                  <p className="race-head text-4xl sm:text-5xl text-foil mb-2">{value}</p>
                  <p className="text-muted text-sm">{label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Featured cities ──────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-x-0 top-0"><div className="h-px waterline" /></div>
        <div className="absolute inset-0 dot-grid opacity-[0.1] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal/10 blur-3xl rounded-full pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <Eyebrow>Launch Markets</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                Major Markets at Launch
              </h2>
              <p className="text-muted text-lg">
                These cities go live in August 2026 — with hundreds more markets covered across
                every U.S. state. Only one Featured listing is available per city.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
            {FEATURED_CITIES.map(({ city, state }, i) => (
              <FadeIn key={`${city}-${state}`} delay={i * 0.03}>
                <div className="glass rounded-xl px-4 py-3 flex items-center gap-2 hover:border-teal/40 hover:-translate-y-0.5 transition-all duration-200">
                  <MapPin className="h-3.5 w-3.5 text-teal flex-shrink-0" />
                  <div>
                    <p className="text-pearl text-sm font-medium leading-tight">{city}</p>
                    <p className="text-muted text-xs">{state}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
            <FadeIn delay={FEATURED_CITIES.length * 0.03}>
              <div className="glass rounded-xl px-4 py-3 flex items-center gap-2 border-gold/30 bg-gold/[0.04]">
                <Dna className="h-3.5 w-3.5 text-gold flex-shrink-0" />
                <div>
                  <p className="text-gold-light text-sm font-medium leading-tight">+180 more</p>
                  <p className="text-muted text-xs">cities →</p>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3}>
            <p className="text-center text-muted text-sm">
              Don&apos;t see your city? Apply anyway — we&apos;re adding markets continuously
              and will notify you when your city goes live.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* ── How coverage works ───────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 carbon opacity-[0.35] pointer-events-none" />
        <Container className="relative">
          <FadeIn>
            <div className="text-center mb-14">
              <Eyebrow>How It Works</Eyebrow>
              <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                One Listing. Every City You Practice In.
              </h2>
              <div className="h-px waterline w-24 mx-auto" />
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "List Multiple Cities",
                body: "One application covers every city where your practice operates. Each city gets its own directory placement at the standard per-city rate.",
              },
              {
                title: "Only 1 Featured Per City",
                body: "The Featured upgrade is exclusive — only one practice can hold the Featured spot in each city. First to claim it locks it in.",
              },
              {
                title: "Nationwide Reach",
                body: "Whether you practice in one city or across multiple states, your listing reaches patients and referring physicians in every market you serve.",
              },
            ].map(({ title, body }, i) => (
              <FadeIn key={title} delay={i * 0.08}>
                <div className="glass rounded-2xl p-7 h-full hover:border-teal/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="h-8 w-8 rounded-full bg-teal/15 border border-teal/25 flex items-center justify-center mb-4">
                    <span className="text-teal-light text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="race-head text-lg text-pearl mb-2">{title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{body}</p>
                </div>
              </FadeIn>
            ))}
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
                <Eyebrow>Secure Your City</Eyebrow>
                <h2 className="race-head text-3xl sm:text-4xl text-pearl mb-4">
                  Featured Spots Are{" "}
                  <span className="race-head--accent">First Come, First Served.</span>
                </h2>
                <p className="text-muted max-w-xl mx-auto mb-8 text-lg">
                  Only one practice can hold the Featured listing in each city. Apply now to lock
                  in your market before the August 2026 launch.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button href="/apply" variant="primary" size="lg">Get Listed</Button>
                  <Button href="/#pricing" variant="outline-light" size="lg">See Pricing</Button>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
                  {["200+ cities at launch", "One-time annual fee", "Only 1 Featured per city"].map((t) => (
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
