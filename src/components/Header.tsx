"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Menu, ShoppingBag, X, Languages } from "lucide-react";
import type { Locale } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/config/site";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalQuantity, hydrated } = useCart();

  const otherLocale: Locale = locale === "en" ? "ta" : "en";
  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${otherLocale}${pathname.slice(`/${locale}`.length)}`
    : `/${otherLocale}`;

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/products`, label: dict.nav.products },
    { href: `/${locale}/wholesale`, label: dict.nav.wholesale },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/gallery`, label: dict.nav.gallery },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-forest-mid/30 bg-forest text-cream shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-forest-deep text-gold transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-wide text-cream sm:text-xl">
              {siteConfig.businessName.replace(" Enterprises", "")}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Enterprises
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-cream text-forest font-semibold"
                    : "text-cream/90 hover:bg-forest-mid/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Language Switcher + Cart + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-forest-deep/80 px-3 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
            title={otherLocale === "ta" ? "Switch to Tamil" : "Switch to English"}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{dict.nav.languageLabel}</span>
          </Link>

          <Link
            href={`/${locale}/cart`}
            className="relative inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-sm font-semibold text-forest-deep shadow-sm transition-all hover:bg-gold-light"
            onClick={() => setMobileOpen(false)}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{dict.nav.cart}</span>
            {hydrated && totalQuantity > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-forest-deep px-1.5 py-0.5 text-[11px] font-bold text-cream">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-cream hover:bg-forest-mid/70 lg:hidden"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-forest-mid/40 bg-forest-deep px-4 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-cream text-forest font-semibold"
                      : "text-cream/90 hover:bg-forest-mid/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
