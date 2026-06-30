export interface NavLink {
  href: string;
  label: string;
}

export const siteConfig = {
  // Identity
  name: "TopPathologists.com",
  shortName: "Top Pathologists",
  legalEntity: "TopPathologists.com",
  domain: "toppathologists.com",
  url: "https://toppathologists.com",
  launchYear: 2026,

  // Wordmark
  wordmark: { top: "TOP", bottom: "PATHOLOGISTS", tld: ".com" },

  // SEO / social
  title: "TopPathologists.com — Get Your Practice Listed",
  description:
    "TopPathologists.com is a national directory connecting patients and healthcare providers with leading pathology practices. Claim an enhanced listing to reach patients and referring physicians actively searching for pathology expertise.",
  ogDescription:
    "Get an enhanced listing on TopPathologists.com — help patients and referring physicians find your practice when they need pathology expertise.",

  // Contact
  phone: "(866) 705-3290",
  phoneHref: "tel:+18667053290",
  salesEmail: "info@toppathologists.com",

  // Analytics
  gaMeasurementId: "G-XXXXXXXXXX",

  // Lead notification email
  notifications: {
    fromEmail: "listings@toppathologists.com",
    fromName: "Top Pathologists",
    replyTo: "sbansal@brianmarketinggroup.com",
    testEmail: "sbansal@brianmarketinggroup.com",
    recipients: [
      "sbansal@brianmarketinggroup.com",
    ],
  },

  // Traffic-source attribution cookie name
  trafficCookie: "tp_source",

  // Directory preview config
  directory: {
    subtext:
      "Every listing includes a ranked directory placement, a dedicated practice profile, and an optional Featured Listing upgrade. Switch between the views below.",
    browse: "Austin, TX",
    filter: "All Subspecialties",
    cta: "List Your Practice",
    headline: "Find Top Pathologists",
    listHeading: "Top Pathologists — Austin, TX",
    spotName: "Featured Listing",
    spotScope: "1 per city",
    servicesLabel: "Subspecialties",
    teamLabel: "About the Practice",
    noun: "practice",
    recognition: "Listed 2026",
    launch: "August 2026",
    toggles: { spotlight: "Featured", profile: "Profile", directory: "Directory" },
    directorySlug: "austin-tx",
    profileSlug: "austin-pathology-associates",
  },

  // Navigation
  nav: [
    { href: "/about", label: "About" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ] as NavLink[],

  footer: {
    company: [
      { href: "/about", label: "About Us" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/contact", label: "Contact" },
    ] as NavLink[],
    forPractices: [
      { href: "/apply", label: "List Your Practice" },
      { href: "/how-it-works", label: "Why Get Listed" },
      { href: "/how-it-works", label: "Pricing" },
    ] as NavLink[],
  },
} as const;

export type SiteConfig = typeof siteConfig;
