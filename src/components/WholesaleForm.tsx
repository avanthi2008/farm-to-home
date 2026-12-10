"use client";

import React, { useState } from "react";
import { Building2, Check, MessageCircle } from "lucide-react";
import { PRODUCTS, type Locale } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { getWhatsAppUrl } from "@/config/site";

interface WholesaleFormProps {
  locale: Locale;
  dict: Dictionary;
}

export function WholesaleForm({ locale, dict }: WholesaleFormProps) {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState(
    dict.wholesale.businessTypes[0]
  );
  const [mobile, setMobile] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [packs, setPacks] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const toggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName)
        ? prev.filter((c) => c !== catName)
        : [...prev, catName]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) {
      setError(dict.wholesale.validationError);
      return;
    }
    setError("");

    const lines: string[] = [
      dict.wholesale.whatsappHeader,
      "",
      `Name / Business: ${name.trim()}`,
      `Type: ${businessType}`,
      `Mobile: ${mobile.trim()}`,
    ];

    if (selectedCategories.length > 0) {
      lines.push(`Categories: ${selectedCategories.join(", ")}`);
    }
    if (packs.trim()) {
      lines.push(`${dict.wholesale.packsLabel}: ${packs.trim()}`);
    }
    if (location.trim()) {
      lines.push(`Delivery Location: ${location.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Sizes & Notes: ${notes.trim()}`);
    }

    window.open(getWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="pamphlet-card rounded-3xl p-6 sm:p-8"
    >
      <div className="flex items-center gap-2.5 text-forest">
        <Building2 className="h-5 w-5 text-forest-mid" />
        <h2 className="font-serif text-2xl font-bold">{dict.wholesale.formTitle}</h2>
      </div>
      <p className="mt-1.5 text-sm text-ink-muted">
        {dict.wholesale.formSubtitle}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ws-name"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.nameLabel}
          </label>
          <input
            id="ws-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.wholesale.namePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="ws-type"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.businessTypeLabel}
          </label>
          <select
            id="ws-type"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          >
            {dict.wholesale.businessTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="ws-mobile"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.mobileLabel}
          </label>
          <input
            id="ws-mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder={dict.wholesale.mobilePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="ws-packs"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.packsLabel}
          </label>
          <input
            id="ws-packs"
            type="text"
            value={packs}
            onChange={(e) => setPacks(e.target.value)}
            placeholder={dict.wholesale.packsPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ws-location"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.locationLabel}
          </label>
          <input
            id="ws-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={dict.wholesale.locationPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-forest">
            {dict.wholesale.categoryLabel}
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRODUCTS.map((cat) => {
              const label = cat.name[locale];
              const checked = selectedCategories.includes(label);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(label)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    checked
                      ? "border-forest bg-forest text-cream"
                      : "border-leaf-border bg-white text-forest hover:bg-cream-soft"
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ws-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            {dict.wholesale.notesLabel}
          </label>
          <textarea
            id="ws-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={dict.wholesale.notesPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1ebe5d] cursor-pointer"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span>{dict.wholesale.submitBtn}</span>
      </button>

      <p className="mt-3 text-center text-xs text-ink-muted">
        {dict.wholesale.whatsappHelper}
      </p>
    </form>
  );
}
