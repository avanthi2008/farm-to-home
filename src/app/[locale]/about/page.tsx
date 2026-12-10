import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  Sun,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getDictionary, isValidLocale } from "@/i18n";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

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
    path: "/about",
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    image: "/images/products/meals-leaf.webp",
  });
}

export default async function AboutPage({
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          {
            label: dict.breadcrumbs.home,
            href: `/${locale}`,
            currentPath: `/${locale}`,
          },
          {
            label: dict.breadcrumbs.about,
            currentPath: `/${locale}/about`,
          },
        ]}
      />

      {/* Header Banner */}
      <div className="overflow-hidden rounded-3xl bg-forest text-cream shadow-xl">
        <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
              {dict.about.eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              {dict.about.title}
            </h1>
            <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold-light">
              {dict.about.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/90 sm:text-base">
              {dict.about.intro}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep transition-colors hover:bg-gold-light"
              >
                <span>{dict.about.exploreProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
              >
                <span>{dict.about.contactUs}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-gold/30 bg-card p-2 shadow-lg">
              <Image
                src="/images/products/meals-leaf.webp"
                alt={`${dict.about.title} — ${PRODUCTS[3].name[locale]}`}
                width={460}
                height={280}
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Core Commitments */}
      <section className="mt-12">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
            {dict.about.pillarsTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            {dict.about.pillarsSubtitle}
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.claims.map((claim) => {
            const Icon =
              claimIcons[claim.key as keyof typeof claimIcons] ?? Leaf;
            return (
              <div
                key={claim.key}
                className="pamphlet-card rounded-2xl p-6 text-center"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold-light">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold text-forest">
                  {claim.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {claim.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Range Overview */}
      <section className="mt-12">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
            {dict.about.rangeTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            {dict.about.rangeSubtitle}
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((cat) => (
            <Link
              key={cat.id}
              href={`/${locale}/products/${cat.slug}`}
              className="pamphlet-card group rounded-2xl p-5"
            >
              <h3 className="font-serif text-lg font-bold text-forest group-hover:text-forest-mid">
                {cat.name[locale]}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {cat.shortDescription[locale]}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cat.sizes.map((s) => (
                  <span
                    key={s.label}
                    className="rounded-full bg-cream-soft px-2.5 py-0.5 text-xs font-semibold text-forest"
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Visit / Contact summary */}
      <section className="pamphlet-card mt-12 rounded-3xl p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-forest">
          {dict.about.visitTitle}
        </h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {dict.about.addressLabel}
              </p>
              <p className="mt-1 text-sm text-ink">{siteConfig.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {dict.about.hoursLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {siteConfig.workingHours}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {dict.about.phoneLabel}
              </p>
              <a
                href={siteConfig.telHref}
                className="mt-1 inline-block text-sm font-bold text-forest hover:underline"
              >
                {siteConfig.displayPhone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
