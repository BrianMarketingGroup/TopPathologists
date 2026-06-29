"use client";

import { useState, useMemo } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { specialtyGroups } from "@/content/specialties";

const OTHER = "Other";

interface SpecialtySelectProps {
  value: string[];
  onChange: (specialties: string[]) => void;
  otherValue: string;
  onOtherChange: (v: string) => void;
  error?: string;
}

export default function SpecialtySelect({
  value,
  onChange,
  otherValue,
  onOtherChange,
  error,
}: SpecialtySelectProps) {
  const [query, setQuery] = useState("");
  const [openVerticals, setOpenVerticals] = useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!q) return specialtyGroups;
    return specialtyGroups
      .map((g) => ({
        vertical: g.vertical,
        specialties: g.specialties.filter(
          (s) => s.toLowerCase().includes(q) || g.vertical.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.specialties.length > 0);
  }, [q]);

  const otherSelected = value.includes(OTHER);
  const isOpen = (v: string) => !!q || openVerticals.includes(v);

  function toggleVertical(v: string) {
    setOpenVerticals((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }
  function toggle(specialty: string) {
    onChange(value.includes(specialty) ? value.filter((s) => s !== specialty) : [...value, specialty]);
  }
  function remove(specialty: string) {
    onChange(value.filter((s) => s !== specialty));
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Selected chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((s, i) => (
            <span
              key={s}
              className={clsx(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                i === 0 ? "bg-gold text-white" : "bg-navy/10 text-navy border border-navy/20",
              )}
            >
              {i === 0 && <span className="opacity-70">First</span>}
              {s}
              <button type="button" onClick={() => remove(s)} className="hover:opacity-70 transition-opacity" aria-label={`Remove ${s}`}>
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
        <input
          type="text"
          placeholder="Search specialties…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={clsx(
            "w-full rounded-lg border bg-white pl-10 pr-4 py-3 text-sm placeholder-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold",
            error ? "border-red-400" : "border-cream-dark hover:border-gold/50",
          )}
        />
      </div>

      {/* Grouped, expandable list */}
      <div className={clsx("rounded-lg border max-h-72 overflow-y-auto", error ? "border-red-400" : "border-cream-dark")}>
        {filtered.length === 0 && (
          <p className="px-4 py-3 text-sm text-muted text-center">No specialties match your search.</p>
        )}
        {filtered.map((group) => {
          const open = isOpen(group.vertical);
          const selectedCount = group.specialties.filter((s) => value.includes(s)).length;
          return (
            <div key={group.vertical} className="border-b border-cream-dark last:border-b-0">
              <button
                type="button"
                onClick={() => toggleVertical(group.vertical)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-cream transition-colors"
              >
                <span className="text-sm font-semibold text-navy">
                  {group.vertical}
                  {selectedCount > 0 && (
                    <span className="ml-2 text-[10px] font-semibold text-gold uppercase">{selectedCount} selected</span>
                  )}
                </span>
                <ChevronDown className={clsx("h-4 w-4 text-muted transition-transform", open && "rotate-180")} />
              </button>
              {open && (
                <div className="px-2 pb-2">
                  {group.specialties.map((s) => {
                    const sel = value.includes(s);
                    return (
                      <label
                        key={s}
                        className={clsx(
                          "flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors",
                          sel ? "bg-gold/5" : "hover:bg-cream",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={sel}
                          onChange={() => toggle(s)}
                          className="h-4 w-4 rounded border-cream-dark accent-gold flex-shrink-0"
                        />
                        <span className={clsx("text-sm", sel ? "text-navy font-medium" : "text-dark")}>{s}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Other */}
        {!q && (
          <label
            className={clsx(
              "flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors border-t border-cream-dark",
              otherSelected ? "bg-gold/5" : "hover:bg-cream",
            )}
          >
            <input
              type="checkbox"
              checked={otherSelected}
              onChange={() => toggle(OTHER)}
              className="h-4 w-4 rounded border-cream-dark accent-gold flex-shrink-0"
            />
            <span className="text-sm font-semibold text-navy">Other — my specialty isn&apos;t listed</span>
          </label>
        )}
      </div>

      {otherSelected && (
        <input
          type="text"
          value={otherValue}
          onChange={(e) => onOtherChange(e.target.value)}
          placeholder="Tell us about your specialty — we're always expanding our categories…"
          className="w-full rounded-lg border border-cream-dark bg-white px-4 py-3 text-sm placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold"
        />
      )}

      {error && (
        <p className="text-xs text-red-600" role="alert">{error}</p>
      )}
    </div>
  );
}
