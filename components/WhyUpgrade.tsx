import { TrendingUp, BadgeCheck, Users, Globe, Star, Home } from "lucide-react";
import Container from "./Container";
import FadeIn from "./FadeIn";

const POINTS = [
  {
    icon: TrendingUp,
    heading: "Increase Your Visibility",
    body: "Get your property in front of travelers actively searching for vacation rentals by destination. An enhanced listing ensures your property is part of their decision-making process.",
  },
  {
    icon: Users,
    heading: "Promote Direct Bookings",
    body: "Help travelers connect directly with you without relying exclusively on large booking platforms. A professional listing profile gives guests a way to discover and evaluate your property.",
  },
  {
    icon: Star,
    heading: "Differentiate Your Property",
    body: "Showcase your home's amenities, location, unique features, and guest experience. Whether your property offers ocean views, a private pool, or mountain access — tell that story.",
  },
  {
    icon: BadgeCheck,
    heading: "Build Trust with Travelers",
    body: "Trust is one of the most important factors when selecting accommodations. A professional profile provides transparency and helps guests feel more comfortable before making a booking decision.",
  },
  {
    icon: Globe,
    heading: "Strengthen Your Online Presence",
    body: "Your listing provides another channel through which travelers can discover and evaluate your property — complementing your presence on Airbnb, VRBO, and your own website.",
  },
  {
    icon: Home,
    heading: "Reach Travelers at Every Stage",
    body: "From family vacations and weekend getaways to seasonal escapes, travelers research and compare multiple properties before booking. Be there when they're looking.",
  },
];

export default function WhyUpgrade() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              Why List Your Property?
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-4">
              Stand Out to Travelers Searching for Their Next Vacation
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-5" />
            <p className="text-muted text-lg leading-relaxed">
              Today&apos;s travelers have more options than ever. Before booking, guests compare
              properties, amenities, locations, and value. A listing on ByOwnerVacationRentals.com
              ensures your property is part of that conversation.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {POINTS.map(({ icon: Icon, heading, body }, i) => (
            <FadeIn key={heading} delay={i * 0.06}>
              <div className="rounded-xl border border-cream-dark bg-cream p-6 h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 border border-gold/20 mb-4">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy mb-2">{heading}</h3>
                <p className="text-sm text-muted leading-relaxed">{body}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-navy font-display text-xl font-semibold mt-12">
            Simple. Professional. Owner-Direct.
          </p>
          <p className="text-center text-muted max-w-xl mx-auto mt-2">
            An enhanced listing gives your property a stronger presence online and helps
            travelers learn what makes your rental special before they book.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
