import { z } from "zod";

export const SPECIALTIES = [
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
] as const;

export const applySchema = z.object({
  type: z.literal("apply").default("apply"),

  // Step 1: Practice Details
  practiceName: z.string().min(2, "Practice name is required"),
  practiceType: z.string().min(1, "Select a practice type"),
  practiceCity: z.string().min(1, "City is required"),
  practiceState: z.string().min(1, "State is required"),
  website: z.string().optional(),
  ownerPhone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s\(\)\-\+\.]+$/, "Enter a valid phone number"),
  ownerEmail: z.string().email("Enter a valid email address"),
  yearsInPractice: z.string().optional(),
  boardCertified: z.boolean().default(false),

  // Step 2: Cities, Specialties & Practice Info
  locations: z
    .array(z.object({
      city: z.string().min(1, "City is required"),
      state: z.string().length(2, "Select a state"),
    }))
    .min(1, "Add at least one city"),
  featuredLocations: z.array(z.string()).default([]),
  specialties: z.array(z.string()).optional().default([]),
  description: z.string().max(1000).optional(),
  insuranceAccepted: z.string().optional(),

  // Step 3: Contact person
  contactFirstName: z.string().min(1, "First name is required"),
  contactLastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  contactPhone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s\(\)\-\+\.]+$/, "Enter a valid phone number"),
  contactTitle: z.string().optional(),
  notes: z.string().max(1000).optional(),

  // Step 4: Billing
  cardNumber: z.string().regex(/^[\d\s]{13,25}$/, "Enter a valid card number"),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Enter expiry as MM/YY"),
  cardCvv: z.string().regex(/^\d{3,4}$/, "Enter a valid CVV"),
  cardName: z.string().min(2, "Name on card is required"),
  billingAddress: z.string().min(5, "Billing address is required"),
  billingCity: z.string().min(2, "Billing city is required"),
  billingState: z.string().length(2, "Select a state"),
  billingZip: z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),

  consentToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms to continue" }),
  }),

  _honeypot: z.string().max(0, "Bot detected").optional(),
});

export const contactSchema = z.object({
  type: z.literal("contact").default("contact"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s\(\)\-\+\.]+$/, "Enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Please confirm your consent to continue" }),
  }),
  _honeypot: z.string().max(0, "Bot detected").optional(),
});

export type ApplyFormData = z.infer<typeof applySchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
