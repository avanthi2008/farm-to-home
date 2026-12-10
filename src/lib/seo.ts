import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/data/products";

interface BuildMetadataOptions {
  locale: Locale;
  path: string; // "" for home, "/products", "/products/single-side-banana-leaf", etc.
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
}

export function getAbsoluteUrl(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/gallery/hero-plantation.webp",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = getAbsoluteUrl(`/${locale}${normalizedPath}`);
  const enUrl = getAbsoluteUrl(`/en${normalizedPath}`);
  const taUrl = getAbsoluteUrl(`/ta${normalizedPath}`);
  const imageUrl = getAbsoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        ta: taUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.businessName,
      locale: locale === "ta" ? "ta_IN" : "en_IN",
      alternateLocale: locale === "ta" ? ["en_IN"] : ["ta_IN"],
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
