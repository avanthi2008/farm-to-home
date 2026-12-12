"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type Locale } from "@/data/products";
import type { Dictionary } from "@/i18n";

interface GalleryGridProps {
  locale: Locale;
  dict: Dictionary;
}

export function GalleryGrid({ locale, dict }: GalleryGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeItem = GALLERY_ITEMS.find((item) => item.id === selectedId);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeItem) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem]);

  return (
    <>
      <div className="mt-10 flex justify-center">
        {GALLERY_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className="pamphlet-card group flex w-full max-w-md flex-col overflow-hidden rounded-3xl p-4 text-left cursor-pointer"
          >
            <div className="relative flex h-60 w-full items-center justify-center overflow-hidden rounded-2xl bg-cream-soft/80 p-3">
              <Image
                src={item.src}
                alt={item.title[locale]}
                width={500}
                height={400}
                className="max-h-54 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-forest/90 px-2.5 py-1 text-[11px] font-semibold text-cream opacity-90 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" />
                <span>{dict.gallery.viewLarger}</span>
              </span>
            </div>

            <div className="mt-4 px-1">
              <span className="block font-serif text-lg font-bold text-forest">
                {item.title[locale]}
              </span>
              <span className="mt-1 block text-sm text-ink-muted">
                {item.caption[locale]}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[locale]}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-card p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-forest">
                  {activeItem.title[locale]}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {activeItem.caption[locale]}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-full bg-cream-soft p-2 text-forest hover:bg-forest hover:text-cream cursor-pointer"
                aria-label={dict.gallery.closeModal}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex justify-center rounded-2xl bg-cream-soft/70 p-4">
              <Image
                src={activeItem.src}
                alt={activeItem.title[locale]}
                width={950}
                height={1344}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
