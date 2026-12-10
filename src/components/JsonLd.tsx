import React from "react";
import { siteConfig } from "@/config/site";
import { getAbsoluteUrl } from "@/lib/seo";
import type { Locale, ProductCategory } from "@/data/products";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
    logo: getAbsoluteUrl("/images/products/meals-leaf.webp"),
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.whatsappNumber}`,
      contactType: "sales",
      availableLanguage: ["English", "Tamil"],
    },
  };
}

export function buildLocalBusinessSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.businessName,
    description: siteConfig.description,
    url: getAbsoluteUrl(`/${locale}`),
    image: getAbsoluteUrl("/images/gallery/hero-plantation.webp"),
    telephone: `+${siteConfig.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressParts.streetAddress,
      addressLocality: siteConfig.addressParts.addressLocality,
      addressRegion: siteConfig.addressParts.addressRegion,
      addressCountry: siteConfig.addressParts.addressCountry,
    },
    openingHours: siteConfig.openingHoursSchema,
    hasMap: siteConfig.googleMapsUrl,
    areaServed: "Theni District, Tamil Nadu",
  };
}

export function buildProductSchema(product: ProductCategory, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    description: product.shortDescription[locale],
    image: getAbsoluteUrl(product.image),
    url: getAbsoluteUrl(`/${locale}/products/${product.slug}`),
    brand: {
      "@type": "Brand",
      name: siteConfig.businessName,
    },
    category: product.name.en,
    additionalProperty: product.sizes.map((sz) => ({
      "@type": "PropertyValue",
      name: "Available Size",
      value: sz.label,
    })),
    offers: {
      "@type": "Offer",
      url: getAbsoluteUrl(`/${locale}/products/${product.slug}`),
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      seller: {
        "@type": "Organization",
        name: siteConfig.businessName,
      },
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
