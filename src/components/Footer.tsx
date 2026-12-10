import React from "react";
import Link from "next/link";
import { Clock, Leaf, MapPin, Phone } from "lucide-react";
import { PRODUCTS, type Locale } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-forest text-gold">
                <Leaf className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-bold text-cream">
                  {siteConfig.businessName}
                </h2>
                <p className="text-xs uppercase tracking-widest text-gold-light">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/80">
              {dict.footer.brandDesc}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold-light">
              {dict.footer.quickLinks}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-cream/85">
              <li>
                <Link href={`/${locale}`} className="hover:text-gold-light transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products`} className="hover:text-gold-light transition-colors">
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/wholesale`} className="hover:text-gold-light transition-colors">
                  {dict.nav.wholesale}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-gold-light transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/gallery`} className="hover:text-gold-light transition-colors">
                  {dict.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-gold-light transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold-light">
              {dict.footer.categories}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-cream/85">
              {PRODUCTS.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${locale}/products/${cat.slug}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {cat.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold-light">
              {dict.footer.contactInfo}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-cream/85">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors"
                >
                  WhatsApp / Tel: {siteConfig.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.workingHours}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pamphlet claims bar */}
        <div className="mt-10 border-t border-cream/15 pt-6 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-light">
            {dict.footer.claimsBar}
          </p>
          <p className="mt-3 text-xs text-cream/65">
            © {new Date().getFullYear()} {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
