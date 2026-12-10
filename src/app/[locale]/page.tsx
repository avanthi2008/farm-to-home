import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sprout,
  Sun,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getDictionary, isValidLocale } from "@/i18n";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "",
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const claimIcons = {
    natural: Leaf,
    eco: Sprout,
    chemicalFree: ShieldCheck,
    sustainable: Sun,
  } as const;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-forest text-cream">
        {/* Subtle banana leaf foliage from pamphlet edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 opacity-35 md:block"
        >
          <Image
            src="/images/gallery/plantation-foliage-left.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 0px, 25vw"
            className="object-cover object-left"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 opacity-35 md:block"
        >
          <Image
            src="/images/gallery/plantation-foliage-right.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 0px, 25vw"
            className="object-cover object-right"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-forest" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-22">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            <Leaf className="h-3.5 w-3.5" />
            {dict.home.heroEyebrow}
          </p>

          <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {dict.home.heroTitle}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-cream/90 sm:text-lg">
            {dict.home.heroSubtitle}
          </p>

          <p className="mt-3 text-xs font-semibold tracking-wider text-gold-light sm:text-sm">
            {dict.home.heroClaims}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href={`/${locale}/products`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-deep shadow-md transition-all hover:bg-gold-light sm:w-auto"
            >
              <span>{dict.home.shopNowBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/40 bg-forest-deep/80 px-7 py-3.5 text-sm font-semibold text-cream transition-all hover:border-gold-light hover:bg-forest-deep sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>{dict.home.whatsappOrderBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5 Product Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
              {dict.home.categoriesEyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-forest sm:text-3xl">
              {dict.home.categoriesTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
              {dict.home.categoriesSubtitle}
            </p>
          </div>
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-mid"
          >
            <span>{dict.home.viewAllProducts}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((cat) => (
            <Link
              key={cat.id}
              href={`/${locale}/products/${cat.slug}`}
              className="pamphlet-card group flex flex-col overflow-hidden rounded-3xl p-5"
            >
              <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-cream-soft/80 p-4">
                <Image
                  src={cat.image}
                  alt={cat.name[locale]}
                  width={360}
                  height={220}
                  className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-forest">
                    {cat.name[locale]}
                  </h3>
                  <span className="shrink-0 rounded-full bg-cream-soft px-2.5 py-0.5 text-[11px] font-semibold text-forest-mid">
                    {dict.products.bulkBadge}
                  </span>
                </div>

                <p className="mt-2 text-sm text-ink-muted">
                  {cat.shortDescription[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.sizes.map((sz) => (
                    <span
                      key={sz.label}
                      className="rounded-full border border-leaf-border bg-white px-2.5 py-0.5 text-xs font-medium text-forest"
                    >
                      {sz.label}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-leaf-border/70 pt-3 text-sm font-semibold text-forest">
                  <span>{dict.products.contactForPrice}</span>
                  <span className="inline-flex items-center gap-1 text-forest-mid group-hover:translate-x-0.5 transition-transform">
                    {dict.home.exploreCategory}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us (Pamphlet Claims Only) */}
      <section className="border-y border-leaf-border bg-cream-soft/60 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
              {dict.home.whyEyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-forest sm:text-3xl">
              {dict.home.whyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
              {dict.home.whySubtitle}
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.claims.map((claim) => {
              const Icon =
                claimIcons[claim.key as keyof typeof claimIcons] ?? Leaf;
              return (
                <div
                  key={claim.key}
                  className="pamphlet-card rounded-2xl p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold-light">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-forest">
                    {claim.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {claim.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bulk Orders Section */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="overflow-hidden rounded-3xl bg-forest text-cream shadow-xl">
          <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-5 lg:p-12">
            <div className="lg:col-span-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                <Building2 className="h-4 w-4" />
                {dict.home.bulkEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                {dict.home.bulkTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/85 sm:text-base">
                {dict.home.bulkDescription}
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                {dict.home.bulkFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-xs font-medium text-gold-light sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-2 lg:items-end">
              <Link
                href={`/${locale}/wholesale`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-forest-deep transition-colors hover:bg-gold-light lg:w-auto"
              >
                <span>{dict.home.bulkBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/35 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep lg:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>{dict.home.bulkWhatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="border-t border-leaf-border bg-card py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold text-forest">
                {dict.home.contactStripTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {dict.home.contactStripSubtitle}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {dict.home.phoneLabel}
                  </p>
                  <a
                    href={siteConfig.telHref}
                    className="text-sm font-bold text-forest hover:underline"
                  >
                    {siteConfig.displayPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {dict.home.hoursLabel}
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {dict.home.locationLabel}
                  </p>
                  <Link
                    href={`/${locale}/contact`}
                    className="text-sm font-semibold text-forest hover:underline"
                  >
                    {siteConfig.shortLocation}
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-forest px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              <span>{dict.home.viewContactBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
