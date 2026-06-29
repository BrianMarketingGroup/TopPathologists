import Image from "next/image";
import { Sun } from "lucide-react";
import Button from "./Button";
import Container from "./Container";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1920&q=80"
          alt=""
          fill
          className="object-cover object-center opacity-[0.22]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      </div>

      <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent pointer-events-none" />

      <Container>
        <div className="relative py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: headline */}
          <FadeIn direction="left">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 mb-6">
              <Sun className="h-3.5 w-3.5 text-gold fill-gold" />
              <span className="text-xs font-semibold text-gold uppercase tracking-widest">
                Enhanced Listings Now Open — Pre-Launch Pricing
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Get Your Vacation
              <br />
              Rental Found by
              <br />
              <span className="text-gold">Travelers.</span>
            </h1>

            <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
              List your property on ByOwnerVacationRentals.com and connect directly with
              travelers searching for their perfect vacation rental — by destination, by owner.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/apply" variant="primary" size="lg">
                List Your Property
              </Button>
              <Button href="/how-it-works" variant="outline-light" size="lg">
                See Pricing
              </Button>
            </div>
          </FadeIn>

          {/* Right: showcase image */}
          <FadeIn direction="right" delay={0.15}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md mt-10 lg:mt-0">
                <div className="absolute -inset-4 bg-gold/10 rounded-3xl blur-2xl z-0" />
                <div className="relative rounded-2xl border border-gold/20 bg-navy shadow-2xl overflow-hidden group z-10">
                  <div className="relative h-[460px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"
                      alt="A beautiful vacation rental property"
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                    <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                      Showcase your property&apos;s amenities, location, and what makes it unforgettable.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>

      {/* Bottom wave */}
      <div
        className="absolute bottom-0 left-0 right-0 h-8 bg-white"
        style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
      />
    </section>
  );
}
