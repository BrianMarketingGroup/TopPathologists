import { Award, Calendar, Phone, Users } from "lucide-react";
import Image from "next/image";
import Button from "./Button";
import Container from "./Container";
import FadeIn from "./FadeIn";
import { LaurelLeft, LaurelRight } from "./LaurelWreath";
import { siteConfig } from "@/site.config";

export default function AwardsDinner() {
  return (
    <section className="bg-navy py-20 lg:py-28 overflow-hidden relative">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent pointer-events-none" />

      <Container>
        <FadeIn>
          <div className="text-center mb-14 lg:mb-16">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-5">
              Celebrate. Connect. Be Recognized.
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-8">
              <LaurelLeft className="h-20 w-9 sm:h-28 sm:w-12 lg:h-36 lg:w-16 text-gold/60 flex-shrink-0" />
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Annual Awards &amp;
                <br />
                <span className="text-gold">Recognition Dinner</span>
              </h2>
              <LaurelRight className="h-20 w-9 sm:h-28 sm:w-12 lg:h-36 lg:w-16 text-gold/60 flex-shrink-0" />
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: award emblem */}
          <FadeIn>
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-6 bg-gold/10 rounded-3xl blur-2xl" />
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 justify-center px-4 py-1.5 bg-gold text-white font-bold text-[10px] tracking-widest uppercase rounded-full shadow-md whitespace-nowrap">
                  Limited Time — List Today
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/20">
                  <Image
                    src="/award.png"
                    alt="TopPathologists.com — Pathology Excellence Award 2027"
                    width={1024}
                    height={802}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right: details */}
          <FadeIn delay={0.15}>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Every listed practice receives a custom recognition award and an invitation to the
              Annual Awards &amp; Recognition Dinner — an evening honoring the pathology practices
              featured on {siteConfig.name} for their commitment to exceptional patient care.
            </p>

            <div className="space-y-4 mb-10">
              {[
                {
                  icon: Award,
                  text: "Complimentary custom recognition award — display it in your practice",
                },
                { icon: Calendar, text: "Exclusive annual dinner for listed pathology practices" },
                { icon: Users, text: "Network with fellow pathologists and healthcare-industry leaders" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mt-0.5">
                    <Icon className="h-4 w-4 text-gold" />
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 items-center">
              <Button href="/how-it-works" variant="outline-gold" size="lg">
                Learn More
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 hover:text-gold hover:border-gold/50 hover:bg-gold/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold" />
                {siteConfig.phone}
              </a>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
