import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  resolveCategorySlug,
} from "@/data/products";
import { getDictionary, isValidLocale, LOCALES } from "@/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { ProductCard } from "@/components/ProductsCatalog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, buildProductSchema } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ locale: string; category: string }> = [];
  for (const locale of LOCALES) {
    for (const product of PRODUCTS) {
      params.push({ locale, category: product.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isValidLocale(locale)) return {};
  const product = getProductBySlug(category);
  if (!product) return {};

  const sizeList = product.sizes.map((s) => s.label).join(", ");
  const title =
    locale === "ta"
      ? `${product.name.ta} | Farm to Home Enterprises, தேனி`
      : `${product.name.en} | Farm to Home Enterprises, Theni`;
  const description =
    locale === "ta"
      ? `${product.name.ta} (${sizeList}) — ${product.shortDescription.ta}`
      : `${product.name.en} (${sizeList}) — ${product.shortDescription.en}`;

  return buildPageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title,
    description,
    image: product.image,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;
  if (!isValidLocale(locale)) notFound();

  const resolvedSlug = resolveCategorySlug(category);
  if (!resolvedSlug) notFound();
  if (resolvedSlug !== category) {
    permanentRedirect(`/${locale}/products/${resolvedSlug}`);
  }

  const product = getProductBySlug(resolvedSlug);
  if (!product) notFound();

  const dict = getDictionary(locale);
  const otherCategories = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildProductSchema(product, locale)} />

      <Breadcrumbs
        items={[
          {
            label: dict.breadcrumbs.home,
            href: `/${locale}`,
            currentPath: `/${locale}`,
          },
          {
            label: dict.breadcrumbs.products,
            href: `/${locale}/products`,
            currentPath: `/${locale}/products`,
          },
          {
            label: product.name[locale],
            currentPath: `/${locale}/products/${product.slug}`,
          },
        ]}
      />

      <Link
        href={`/${locale}/products`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-mid hover:text-forest"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{dict.home.viewAllProducts}</span>
      </Link>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.products.eyebrow}
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-bold text-forest sm:text-4xl">
          {product.name[locale]}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
          {product.shortDescription[locale]}
        </p>
      </div>

      <div className="mt-8 max-w-xl">
        <ProductCard
          product={product}
          locale={locale}
          dict={dict}
          showCategoryLink={false}
        />
      </div>

      {/* Other Categories internal linking */}
      <section className="mt-14 border-t border-leaf-border pt-10">
        <h2 className="font-serif text-2xl font-bold text-forest">
          {dict.home.categoriesTitle}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/${locale}/products/${cat.slug}`}
              className="pamphlet-card group flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <h3 className="font-serif text-base font-bold text-forest group-hover:text-forest-mid">
                  {cat.name[locale]}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {cat.sizes.map((s) => s.label).join(", ")}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-forest">
                <span>{dict.home.exploreCategory}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
