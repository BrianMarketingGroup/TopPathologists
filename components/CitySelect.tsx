"use client";

import { useState, useMemo } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { cityGroups } from "@/content/cities";

interface CitySelectProps {
  value: string[];
  onChange: (cities: string[]) => void;
  error?: string;
}

export default function CitySelect({ value, onChange, error }: CitySelectProps) {
  const [query, setQuery] = useState("");
  const [openRegions, setOpenRegions] = useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return cityGroups
      .map((g) => ({
        region: g.region,
        cities: g.cities.filter((c) => {
          if (value.includes(c)) return false;
          if (!q) return true;
          return c.toLowerCase().includes(q) || g.region.toLowerCase().includes(q);
        }),
      }))
      .filter((g) => g.cities.length > 0);
  }, [q, value]);

  const isOpen = (r: string) => !!q || openRegions.includes(r);

  function toggleRegion(r: string) {
    setOpenRegions((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  }

  function toggle(city: string) {
    onChange(value.includes(city) ? value.filter((c) => c !== city) : [...value, city]);
  }

  function remove(city: string) {
    onChange(value.filter((c) => c !== city));
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Selected chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((city) => (
            <span
              key={city}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/30 px-3 py-1 text-xs font-medium text-navy"
            >
              {city}
              <button
                type="button"
                onClick={() => remove(city)}
                className="hover:opacity-70 transition-opacity"
                aria-label={`Remove ${city}`}
              >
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
          placeholder="Search cities…"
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
          <p className="px-4 py-3 text-sm text-muted text-center">No cities match your search.</p>
        )}
        {filtered.map((group) => {
          const open = isOpen(group.region);
          const selectedCount = group.cities.filter((c) => value.includes(c)).length;
          return (
            <div key={group.region} className="border-b border-cream-dark last:border-b-0">
              <button
                type="button"
                onClick={() => toggleRegion(group.region)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-cream transition-colors"
              >
                <span className="text-sm font-semibold text-navy">
                  {group.region}
                  {selectedCount > 0 && (
                    <span className="ml-2 text-[10px] font-semibold text-gold uppercase">{selectedCount} selected</span>
                  )}
                </span>
                <ChevronDown className={clsx("h-4 w-4 text-muted transition-transform", open && "rotate-180")} />
              </button>
              {open && (
                <div className="px-2 pb-2">
                  {group.cities.map((city) => {
                    const sel = value.includes(city);
                    return (
                      <label
                        key={city}
                        className={clsx(
                          "flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors",
                          sel ? "bg-gold/5" : "hover:bg-cream",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={sel}
                          onChange={() => toggle(city)}
                          className="h-4 w-4 rounded border-cream-dark accent-gold flex-shrink-0"
                        />
                        <span className={clsx("text-sm", sel ? "text-navy font-medium" : "text-dark")}>{city}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p className="text-xs text-red-600" role="alert">{error}</p>
      )}
    </div>
  );
}
