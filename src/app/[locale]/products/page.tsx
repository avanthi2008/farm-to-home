import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductsCatalog } from "@/components/ProductsCatalog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildProductSchema } from "@/components/JsonLd";
import { PRODUCTS } from "@/data/products";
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
    path: "/products",
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    image: "/images/products/round-plates-lineup.webp",
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: buildProductSchema(product, locale),
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Breadcrumbs
          items={[
            {
              label: dict.breadcrumbs.home,
              href: `/${locale}`,
              currentPath: `/${locale}`,
            },
            {
              label: dict.breadcrumbs.products,
              currentPath: `/${locale}/products`,
            },
          ]}
        />
      </div>
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-ink-muted">
            Loading products...
          </div>
        }
      >
        <ProductsCatalog locale={locale} dict={dict} />
      </Suspense>
    </>
  );
}
