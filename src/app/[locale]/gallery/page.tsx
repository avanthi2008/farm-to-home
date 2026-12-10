import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getDictionary, isValidLocale } from "@/i18n";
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
    path: "/gallery",
    title: dict.meta.galleryTitle,
    description: dict.meta.galleryDescription,
    image: "/images/products/single-side-banana-leaf-lineup.webp",
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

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
            label: dict.breadcrumbs.gallery,
            currentPath: `/${locale}/gallery`,
          },
        ]}
      />

      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.gallery.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest sm:text-4xl">
          {dict.gallery.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-muted sm:text-base">
          {dict.gallery.subtitle}
        </p>
      </div>

      <GalleryGrid locale={locale} dict={dict} />

      <div className="mt-12 rounded-3xl bg-forest p-7 text-center text-cream sm:p-9">
        <h2 className="font-serif text-2xl font-bold text-white">
          {dict.gallery.ctaTitle}
        </h2>
        <Link
          href={`/${locale}/products`}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep transition-colors hover:bg-gold-light"
        >
          <span>{dict.gallery.ctaBtn}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
