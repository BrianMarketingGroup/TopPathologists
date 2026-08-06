export const PRICING = {
  cityListing: 289,
  cityFeatured: 689,
  cityFeaturedAdditional: 345,
  baseCity: 289,
  spotlightCity: 689,
} as const;

// ---------------------------------------------------------------------------
// Legacy types — used by the old ApplyForm / PricingEstimate flow
// ---------------------------------------------------------------------------

export interface LegacyQuoteInput {
  locations: { city: string; state: string }[];
  featuredLocations: string[];
}

export interface QuoteLineItem {
  label: string;
  amount: number;
}

export interface Quote {
  lineItems: QuoteLineItem[];
  total: number;
}

export function locationKey(loc: { city: string; state: string }): string {
  return `${loc.city}|${loc.state}`;
}

export function calculateQuoteLegacy({ locations, featuredLocations }: LegacyQuoteInput): Quote {
  if (locations.length === 0) return { lineItems: [], total: 0 };

  const lineItems: QuoteLineItem[] = [];
  const totalCities = locations.length;
  const featuredCount = featuredLocations.length;

  lineItems.push({
    label: `Basic Listing — ${totalCities} cit${totalCities > 1 ? "ies" : "y"}`,
    amount: totalCities * PRICING.cityListing,
  });

  if (featuredCount > 0) {
    lineItems.push({ label: "Featured Listing — first city", amount: PRICING.cityFeatured });
    if (featuredCount > 1) {
      lineItems.push({
        label: `Featured Listing — ${featuredCount - 1} additional cit${featuredCount > 2 ? "ies" : "y"} (50% off)`,
        amount: (featuredCount - 1) * PRICING.cityFeaturedAdditional,
      });
    }
  }

  const total = lineItems.reduce((sum, item) => sum + item.amount, 0);
  return { lineItems, total };
}

// ---------------------------------------------------------------------------
// New BFF-aligned types — used by the checkout wizard
// ---------------------------------------------------------------------------

export interface QuoteInput {
  cities: { city: string; state: string }[];
  featured: boolean;
  // "city|state" keys the user has opted out of for City Spotlight
  excludedFeatured: string[];
}

export function calculateQuote({ cities, featured, excludedFeatured }: QuoteInput): Quote {
  const lineItems: QuoteLineItem[] = [];
  const cityCount = Math.max(1, cities.length);

  lineItems.push({
    label: `Company listing × ${cityCount} cit${cityCount > 1 ? "ies" : "y"}`,
    amount: PRICING.baseCity * cityCount,
  });

  if (featured && cities.length > 0) {
    const featuredCities = cities.filter(
      (loc) => !excludedFeatured.includes(`${loc.city}|${loc.state}`)
    );
    if (featuredCities.length > 0) {
      lineItems.push({
        label: `City Spotlight × ${featuredCities.length} cit${featuredCities.length > 1 ? "ies" : "y"}`,
        amount: PRICING.spotlightCity * featuredCities.length,
      });
    }
  }

  const total = lineItems.reduce((sum, item) => sum + item.amount, 0);
  return { lineItems, total };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
