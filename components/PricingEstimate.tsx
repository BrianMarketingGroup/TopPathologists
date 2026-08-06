"use client";

import { calculateQuoteLegacy, formatCurrency } from "@/lib/pricing";

interface PricingEstimateProps {
  locations: { city: string; state: string }[];
  featuredLocations: string[];
}

export default function PricingEstimate({ locations, featuredLocations }: PricingEstimateProps) {
  const validLocations = locations.filter((l) => l.city && l.state);
  const quote = calculateQuoteLegacy({ locations: validLocations, featuredLocations });

  if (validLocations.length === 0) return null;

  return (
    <div className="rounded-xl border border-pearl-dark bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-navy mb-3">Estimated Total</p>
      <ul className="space-y-1.5 mb-3">
        {quote.lineItems.map((li) => (
          <li key={li.label} className="flex justify-between text-sm text-foreground">
            <span>{li.label}</span>
            <span className="font-medium">{formatCurrency(li.amount)}</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-pearl-dark pt-3 flex justify-between text-base font-bold text-navy">
        <span>Total (12-month term)</span>
        <span>{formatCurrency(quote.total)}</span>
      </div>
      <p className="text-xs text-muted mt-2">Pay once. One-time annual fee, no recurring charges.</p>
    </div>
  );
}
