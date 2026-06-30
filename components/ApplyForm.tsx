"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Plus, Trash2, Star, CheckCircle } from "lucide-react";
import { applySchema, type ApplyFormData, SPECIALTIES } from "@/lib/schema";
import { locationKey } from "@/lib/pricing";
import { getTrafficSource } from "./TrafficSourceTracker";
import PricingEstimate from "./PricingEstimate";
import CityCombobox from "./CityCombobox";
import { US_STATES as states } from "@/content/states";

const STEP_FIELDS: Record<number, (keyof ApplyFormData)[]> = {
  1: ["practiceName", "practiceType", "practiceCity", "practiceState", "ownerPhone", "ownerEmail"],
  2: ["locations"],
  3: ["contactFirstName", "contactLastName", "email", "contactPhone"],
  4: ["cardNumber", "cardExpiry", "cardCvv", "cardName", "billingAddress", "billingCity", "billingState", "billingZip", "consentToTerms"],
};

const PRACTICE_TYPES = ["Private Practice", "Hospital-Based", "Academic / University", "Reference Lab", "Independent Lab", "Group Practice", "Other"];
const YEARS_OPTIONS = ["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10–20 years", "20+ years"];
const STEPS = ["Practice", "Cities & Specialties", "Contact", "Billing"];

function formatCC(v: string) { return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); }
function formatExpiry(v: string) { const d = v.replace(/\D/g, "").slice(0, 4); return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; }
function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function ApplyForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const { register, handleSubmit, trigger, watch, setValue, control, clearErrors, formState: { errors } } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: { type: "apply", locations: [{ city: "", state: "" }], featuredLocations: [], specialties: [], boardCertified: false, consentToTerms: true },
    mode: "onTouched",
  });

  const { fields, append, remove } = useFieldArray({ control, name: "locations" });

  const locations = watch("locations") ?? [];
  const featuredLocations = watch("featuredLocations") ?? [];
  const specialties = watch("specialties") ?? [];
  const practiceCity = watch("practiceCity") ?? "";
  const practiceState = watch("practiceState") ?? "";
  const validLocations = locations.filter((l) => l.city && l.state);

  // Cities whose single Featured Listing is already claimed (globally, from the
  // Top-Spots inventory) — keyed "city|state".
  const [takenCities, setTakenCities] = useState<string[]>([]);

  const checkAvailability = useCallback(async (city: string, state: string) => {
    if (!city || !state) return;
    try {
      const params = new URLSearchParams({ city, state });
      const res = await fetch(`/api/cities/availability?${params}`);
      const data = await res.json();
      const key = `${city}|${state}`;
      setTakenCities((prev) => {
        const without = prev.filter((k) => k !== key);
        return data.featuredTaken ? [...without, key] : without;
      });
    } catch {
      // Fail open — never block the form on an availability check.
    }
  }, []);

  const locationsKey = validLocations.map(locationKey).join(",");
  useEffect(() => {
    validLocations.forEach((loc) => checkAvailability(loc.city, loc.state));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationsKey, checkAvailability]);

  const toggleFeatured = useCallback((loc: { city: string; state: string }) => {
    const key = locationKey(loc);
    const cur = featuredLocations;
    setValue("featuredLocations", cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key], { shouldValidate: true });
  }, [featuredLocations, setValue]);

  const toggleSpecialty = useCallback((specialty: string) => {
    const cur = specialties;
    setValue("specialties", cur.includes(specialty) ? cur.filter((s) => s !== specialty) : [...cur, specialty], { shouldValidate: true });
  }, [specialties, setValue]);

  useEffect(() => {
    const validKeys = validLocations.map(locationKey);
    // Remove keys no longer valid or taken
    const filtered = featuredLocations.filter((k) => validKeys.includes(k) && !takenCities.includes(k));
    // Auto-select any new valid cities not already in featuredLocations and not taken
    const newKeys = validKeys.filter((k) => !takenCities.includes(k) && !featuredLocations.includes(k));
    const merged = [...filtered, ...newKeys];
    if (merged.length !== featuredLocations.length || newKeys.length > 0) {
      setValue("featuredLocations", merged);
    }
  }, [validLocations, takenCities, setValue]); // eslint-disable-line react-hooks/exhaustive-deps

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const goNext = async () => {
    const ok = await trigger(STEP_FIELDS[step] as (keyof ApplyFormData)[]);
    if (ok) {
      const next = step + 1;
      clearErrors();
      setStep(next);
      scrollTop();
    } else {
      setTimeout(() => {
        const firstError = document.querySelector('[aria-invalid="true"]');
        if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    }
  };
  const goBack = () => { setStep((s) => s - 1); scrollTop(); };

  const onSubmit = async (data: ApplyFormData) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const payload = {
        ...data,
        featuredLocations: data.featuredLocations.filter((k) => !takenCities.includes(k)),
      };
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-traffic-source": getTrafficSource(),
          "x-landing-page": window.location.pathname,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setServerError(body.error ?? "Something went wrong. Please try again.");
        return;
      }
      router.push("/apply/thanks");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inp = (err?: { message?: string }) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal/40 transition-all duration-200 hover:border-teal/50 ${err ? "border-red-400 bg-red-50/20" : "border-pearl-dark focus:border-teal"}`;
  const lbl = "block text-sm font-semibold text-navy mb-1.5";
  const err = "text-xs text-red-500 mt-1";

  return (
    <div ref={topRef} className="max-w-2xl mx-auto">
      {/* Step progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          {STEPS.map((label, i) => {
            const n = i + 1;
            return (
              <div key={label} className="flex-1 flex flex-col items-center gap-1.5">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-black transition-colors ${n < step ? "bg-teal text-white" : n === step ? "bg-navy text-white" : "bg-pearl-dark text-muted"}`}>
                  {n < step ? <CheckCircle className="h-4 w-4" /> : n}
                </div>
                <span className={`text-[11px] font-medium hidden sm:block ${n === step ? "text-navy" : "text-muted"}`}>{label}</span>
              </div>
            );
          })}
        </div>
        <div className="h-1.5 bg-pearl-dark rounded-full overflow-hidden">
          <div className="h-full bg-teal rounded-full transition-all duration-500" style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }} />
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && step < 4 && (e.target as HTMLElement).tagName !== "TEXTAREA") {
            e.preventDefault();
          }
        }}
        noValidate
      >
        <input type="text" aria-hidden tabIndex={-1} className="absolute opacity-0 h-0 w-0 pointer-events-none" {...register("_honeypot")} />
        {/* ── Step 1 ── */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-xl font-black text-navy">Practice Details</h2>
            <div>
              <label className={lbl}>Practice Name *</label>
              <input {...register("practiceName")} placeholder="Austin Pathology Associates" className={inp(errors.practiceName)} />
              {errors.practiceName && <p className={err}>{errors.practiceName?.message}</p>}
            </div>
            <div>
              <label className={lbl}>Practice Type *</label>
              <select {...register("practiceType")} className={inp(errors.practiceType)}>
                <option value="">Select type…</option>
                {PRACTICE_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
              {errors.practiceType && <p className={err}>{errors.practiceType?.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={lbl}>Practice City *</label>
                <CityCombobox
                  state={practiceState}
                  value={practiceCity}
                  onChange={(city) => setValue("practiceCity", city, { shouldValidate: !!city })}
                  error={errors.practiceCity?.message}
                />
                {errors.practiceCity && <p className={err}>{errors.practiceCity.message}</p>}
              </div>
              <div>
                <label className={lbl}>State *</label>
                <select
                  value={practiceState}
                  onChange={(e) => { setValue("practiceState", e.target.value); setValue("practiceCity", ""); }}
                  className={inp(errors.practiceState)}
                >
                  <option value="">State…</option>
                  {states.map((s) => <option key={s.abbr} value={s.abbr}>{s.name}</option>)}
                </select>
                {errors.practiceState && <p className={err}>{errors.practiceState.message}</p>}
              </div>
            </div>
            <div>
              <label className={lbl}>Practice Website</label>
              <input {...register("website")} placeholder="https://austinpathology.com" className={inp()} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={lbl}>Practice Phone *</label>
                <input {...register("ownerPhone")} placeholder="(512) 555-0100" className={inp(errors.ownerPhone)}
                  onChange={(e) => { const f = formatPhone(e.target.value); e.target.value = f; setValue("ownerPhone", f); }} />
                {errors.ownerPhone && <p className={err}>{errors.ownerPhone?.message}</p>}
              </div>
              <div>
                <label className={lbl}>Practice Email *</label>
                <input {...register("ownerEmail")} type="email" placeholder="info@austinpathology.com" className={inp(errors.ownerEmail)} />
                {errors.ownerEmail && <p className={err}>{errors.ownerEmail?.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={lbl}>Years in Practice</label>
                <select {...register("yearsInPractice")} className={inp()}>
                  <option value="">Select…</option>
                  {YEARS_OPTIONS.map((y) => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div className="flex items-end pb-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" {...register("boardCertified")} className="h-4 w-4 accent-teal rounded" />
                  <span className="text-sm font-medium text-navy">Board Certified</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 2 ── */}
        {step === 2 && (
          <div className="space-y-8">
            {/* Cities */}
            <div>
              <h2 className="text-xl font-black text-navy mb-1">Cities to List In</h2>
              <p className="text-sm text-muted mb-5">Add each city where you want your practice listed. $289/city — only 1 Featured Listing per city.</p>
              <div className="space-y-3">
                {fields.map((field, i) => {
                  const currentState = locations[i]?.state ?? "";
                  const excludeKeys = locations
                    .filter((_, j) => j !== i)
                    .filter((l) => l.city && l.state)
                    .map((l) => `${l.city}|${l.state}`);
                  return (
                    <div key={field.id} className="flex gap-3 items-start">
                      <div className="flex-1 grid grid-cols-5 gap-3">
                        <div className="col-span-2">
                          <select
                            {...register(`locations.${i}.state`)}
                            className={inp(errors.locations?.[i]?.state)}
                            onChange={(e) => { setValue(`locations.${i}.state`, e.target.value); setValue(`locations.${i}.city`, ""); }}
                          >
                            <option value="">State…</option>
                            {states.map((s) => <option key={s.abbr} value={s.abbr}>{s.name}</option>)}
                          </select>
                        </div>
                        <div className="col-span-3">
                          <CityCombobox
                            state={currentState}
                            value={locations[i]?.city ?? ""}
                            onChange={(city) => setValue(`locations.${i}.city`, city, { shouldValidate: !!city })}
                            excludeKeys={excludeKeys}
                          />
                        </div>
                      </div>
                      {fields.length > 1 && (
                        <button type="button" onClick={() => remove(i)} className="mt-0.5 p-2.5 rounded-lg hover:bg-red-50 text-muted hover:text-red-500 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <button type="button" onClick={() => append({ city: "", state: "" })} className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-navy-dark bg-transparent text-navy-dark text-base font-bold hover:bg-navy-dark hover:text-white hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 shadow-sm">
                <Plus className="h-5 w-5" /> Add Another City
              </button>
            </div>

            {/* Featured upgrade */}
            {validLocations.length > 0 && (
              <div className="bg-navy/5 rounded-xl p-5 border border-pearl-dark">
                <h3 className="font-bold text-navy mb-1 flex items-center gap-2">
                  <Star className="h-4 w-4 text-gold" /> Featured Listing Upgrade
                </h3>
                <p className="text-xs text-muted mb-4">Top placement in each city. Only 1 available per city. First city +$689 · Additional +$345 each (50% off).</p>
                <div className="space-y-2">
                  {validLocations.map((loc) => {
                    const key = locationKey(loc);
                    const taken = takenCities.includes(key);
                    const active = !taken && featuredLocations.includes(key);
                    if (taken) {
                      return (
                        <div key={key}
                          className="w-full flex items-center gap-3 rounded-xl border border-pearl-dark bg-pearl px-4 py-3 text-sm opacity-75 cursor-not-allowed">
                          <span className="h-5 w-5 rounded border-2 border-gray-300 bg-gray-100 flex-shrink-0" />
                          <span className="flex-1 text-left font-semibold text-muted line-through decoration-muted/50">{loc.city}, {loc.state}</span>
                          <span className="text-[11px] font-bold text-red-500/80 uppercase tracking-wide">Featured taken</span>
                        </div>
                      );
                    }
                    return (
                      <button key={key} type="button" onClick={() => toggleFeatured(loc)}
                        className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all duration-200 group ${active ? "bg-gold/10 border-gold featured-glow" : "bg-white border-pearl-dark hover:border-gold/40 hover:bg-gold/5"}`}>
                        <span className={`h-5 w-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${active ? "bg-gold border-gold" : "border-gray-300 group-hover:border-gold/60"}`}>
                          {active && (
                            <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 12 12">
                              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </span>
                        <span className="flex-1 text-left font-semibold text-navy">{loc.city}, {loc.state}</span>
                        {active ? (
                          <span className="flex items-center gap-1 text-xs font-bold text-gold uppercase tracking-wide">
                            <Star className="h-3 w-3 fill-gold" /> Featured
                          </span>
                        ) : (
                          <span className="text-xs text-muted group-hover:text-gold/80 transition-colors">+ Get Featured</span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {takenCities.some((k) => validLocations.some((l) => locationKey(l) === k)) && (
                  <p className="text-xs text-muted mt-3">
                    Cities marked “Featured taken” already have their one Featured Listing claimed —
                    they’ll still be included as Basic Listings.
                  </p>
                )}
              </div>
            )}

            {/* Specialties */}
            <div>
              <h2 className="text-xl font-black text-navy mb-1">Specialties <span className="text-sm font-normal text-muted">(optional)</span></h2>
              <p className="text-sm text-muted mb-4">Select all treatment areas your practice offers.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPECIALTIES.map((specialty) => {
                  const checked = specialties.includes(specialty);
                  return (
                    <button key={specialty} type="button" onClick={() => toggleSpecialty(specialty)}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-left transition-all ${checked ? "bg-teal/10 border-teal text-navy" : "bg-white border-pearl-dark text-muted hover:border-teal/40"}`}>
                      <span className={`h-4 w-4 rounded flex-shrink-0 border flex items-center justify-center transition-colors ${checked ? "bg-teal border-teal" : "border-pearl-dark"}`}>
                        {checked && <CheckCircle className="h-3 w-3 text-white" />}
                      </span>
                      {specialty}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={lbl}>Practice Description</label>
              <textarea {...register("description")} rows={3} placeholder="Describe your practice philosophy and what sets you apart…" className={inp()} />
            </div>
            <div>
              <label className={lbl}>Insurance Accepted</label>
              <input {...register("insuranceAccepted")} placeholder="e.g. Aetna, UnitedHealth, Medicare, most major plans…" className={inp()} />
            </div>

            <PricingEstimate locations={validLocations} featuredLocations={featuredLocations} />
          </div>
        )}

        {/* ── Step 3 ── */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-xl font-black text-navy">Contact Information</h2>
            <p className="text-sm text-muted">Who should we contact regarding this listing?</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={lbl}>First Name *</label>
                <input {...register("contactFirstName")} placeholder="Jane" className={inp(errors.contactFirstName)} />
                {errors.contactFirstName && <p className={err}>{errors.contactFirstName?.message}</p>}
              </div>
              <div>
                <label className={lbl}>Last Name *</label>
                <input {...register("contactLastName")} placeholder="Smith" className={inp(errors.contactLastName)} />
                {errors.contactLastName && <p className={err}>{errors.contactLastName?.message}</p>}
              </div>
            </div>
            <div>
              <label className={lbl}>Title / Role</label>
              <input {...register("contactTitle")} placeholder="Practice Manager" className={inp()} />
            </div>
            <div>
              <label className={lbl}>Email Address *</label>
              <input {...register("email")} type="email" placeholder="jane@austinpathology.com" className={inp(errors.email)} />
              {errors.email && <p className={err}>{errors.email?.message}</p>}
            </div>
            <div>
              <label className={lbl}>Phone Number *</label>
              <input {...register("contactPhone")} placeholder="(512) 555-0100" className={inp(errors.contactPhone)}
                onChange={(e) => { const f = formatPhone(e.target.value); e.target.value = f; setValue("contactPhone", f); }} />
              {errors.contactPhone && <p className={err}>{errors.contactPhone?.message}</p>}
            </div>
            <div>
              <label className={lbl}>Notes</label>
              <textarea {...register("notes")} rows={3} placeholder="Anything else we should know…" className={inp()} />
            </div>
            <PricingEstimate locations={validLocations} featuredLocations={featuredLocations} />
          </div>
        )}

        {/* ── Step 4 ── */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-xl font-black text-navy">Billing & Payment</h2>
            <div className="bg-teal/10 border border-teal/30 rounded-xl p-4 text-sm text-navy">
              <p className="font-semibold mb-1">Pre-Launch Special — You&apos;re Locking In Early</p>
              <p className="text-muted">Your listing will be active for a full 12-month term at the standard annual price.</p>
            </div>
            <div>
              <label className={lbl}>Card Number *</label>
              <input {...register("cardNumber")} placeholder="1234 5678 9012 3456" maxLength={19} className={inp(errors.cardNumber)}
                onChange={(e) => { const f = formatCC(e.target.value); e.target.value = f; setValue("cardNumber", f); }} />
              {errors.cardNumber && <p className={err}>{errors.cardNumber?.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={lbl}>Expiry (MM/YY) *</label>
                <input {...register("cardExpiry")} placeholder="MM/YY" maxLength={5} className={inp(errors.cardExpiry)}
                  onChange={(e) => { const f = formatExpiry(e.target.value); e.target.value = f; setValue("cardExpiry", f); }} />
                {errors.cardExpiry && <p className={err}>{errors.cardExpiry?.message}</p>}
              </div>
              <div>
                <label className={lbl}>CVV *</label>
                <input {...register("cardCvv")} placeholder="123" maxLength={4} className={inp(errors.cardCvv)} />
                {errors.cardCvv && <p className={err}>{errors.cardCvv?.message}</p>}
              </div>
            </div>
            <div>
              <label className={lbl}>Name on Card *</label>
              <input {...register("cardName")} placeholder="Jane Smith" className={inp(errors.cardName)} />
              {errors.cardName && <p className={err}>{errors.cardName?.message}</p>}
            </div>
            <div className="border-t border-pearl-dark pt-5">
              <h3 className="font-bold text-navy mb-4">Billing Address</h3>
              <div className="space-y-4">
                <div>
                  <label className={lbl}>Street Address *</label>
                  <input {...register("billingAddress")} placeholder="123 Main Street" className={inp(errors.billingAddress)} />
                  {errors.billingAddress && <p className={err}>{errors.billingAddress?.message}</p>}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className={lbl}>City *</label>
                    <input {...register("billingCity")} placeholder="Austin" className={inp(errors.billingCity)} />
                    {errors.billingCity && <p className={err}>{errors.billingCity?.message}</p>}
                  </div>
                  <div>
                    <label className={lbl}>State *</label>
                    <select {...register("billingState")} className={inp(errors.billingState)}>
                      <option value="">State…</option>
                      {states.map((s) => <option key={s.abbr} value={s.abbr}>{s.name}</option>)}
                    </select>
                    {errors.billingState && <p className={err}>{errors.billingState?.message}</p>}
                  </div>
                  <div>
                    <label className={lbl}>ZIP *</label>
                    <input {...register("billingZip")} placeholder="78701" maxLength={10} className={inp(errors.billingZip)} />
                    {errors.billingZip && <p className={err}>{errors.billingZip?.message}</p>}
                  </div>
                </div>
              </div>
            </div>
            <PricingEstimate locations={validLocations} featuredLocations={featuredLocations} />
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" {...register("consentToTerms")} className="mt-0.5 h-4 w-4 accent-teal flex-shrink-0" />
              <span className="text-xs text-muted leading-relaxed">
                I agree to the <a href="/terms" target="_blank" className="text-teal underline">Terms of Service</a> and <a href="/privacy" target="_blank" className="text-teal underline">Privacy Policy</a>, consent to being contacted by the TopPathologists.com team regarding my listing, and agree to receive marketing communications via email or SMS. Reply STOP to opt out at any time.
              </span>
            </label>
            {errors.consentToTerms && <p className={err}>{errors.consentToTerms?.message}</p>}
            <p className="text-xs text-muted text-center">
              Your payment will appear on your card or bank statement as <span className="font-medium text-navy">Digital Service Brands</span>.
            </p>
          </div>
        )}

        {serverError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
            {serverError}
          </div>
        )}

        {/* Nav buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-pearl-dark">
          {step > 1 ? (
            <button type="button" onClick={goBack} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-pearl-dark text-sm font-semibold text-navy hover:bg-pearl-dark/60 hover:border-navy/30 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200">
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          ) : <div />}
          {step < 4 ? (
            <button type="button" onClick={goNext} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gold text-navy-dark text-sm font-bold hover:bg-gold-light hover:scale-[1.04] hover:shadow-lg hover:shadow-gold/35 active:scale-[0.99] transition-all duration-200">
              Continue <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 px-8 py-2.5 rounded-lg bg-gold text-white text-sm font-bold hover:bg-gold-light hover:scale-[1.04] hover:shadow-xl hover:shadow-gold/35 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none transition-all duration-200">
              {submitting ? "Submitting…" : "Submit Application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
