"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import {
  PRODUCTS,
  resolveCategorySlug,
  type CategorySlug,
  type Locale,
  type ProductCategory,
} from "@/data/products";
import type { Dictionary } from "@/i18n";
import { useCart } from "@/context/CartContext";
import { getWhatsAppUrl } from "@/config/site";

interface ProductsCatalogProps {
  locale: Locale;
  dict: Dictionary;
}

export function ProductCard({
  product,
  locale,
  dict,
  showCategoryLink = true,
}: {
  product: ProductCategory;
  locale: Locale;
  dict: Dictionary;
  showCategoryLink?: boolean;
}) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].label);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeSizeObj =
    product.sizes.find((s) => s.label === selectedSize) ?? product.sizes[0];
  const displayImage = activeSizeObj.image || product.image;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      categorySlug: product.slug,
      size: selectedSize,
      quantity,
      image: displayImage,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  const whatsappMessage = `${dict.cart.whatsappHeader}\n- ${product.name[locale]} (${dict.cart.sizeLabel}: ${selectedSize}, ${dict.products.quantity}: ${quantity})`;

  return (
    <article className="pamphlet-card flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6">
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-cream-soft/80 p-4">
        <Image
          src={displayImage}
          alt={activeSizeObj.name[locale]}
          width={380}
          height={240}
          className="max-h-40 w-auto object-contain"
        />
        <span className="absolute right-3 top-3 rounded-full bg-forest px-3 py-1 text-[11px] font-semibold text-cream shadow-sm">
          {dict.products.bulkBadge}
        </span>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-serif text-xl font-bold text-forest sm:text-2xl">
            <Link
              href={`/${locale}/products/${product.slug}`}
              className="hover:text-forest-mid transition-colors"
            >
              {product.name[locale]}
            </Link>
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-ink-muted">
          {product.shortDescription[locale]}
        </p>

        {/* Size chips */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <span>{dict.products.selectSize}</span>
            {product.sizeNote && (
              <span className="font-normal normal-case text-forest-mid">
                {product.sizeNote[locale]}
              </span>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((sz) => {
              const selected = sz.label === selectedSize;
              return (
                <button
                  key={sz.label}
                  type="button"
                  onClick={() => setSelectedSize(sz.label)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? "border-forest bg-forest text-cream shadow-sm"
                      : "border-leaf-border bg-white text-forest hover:border-forest-mid hover:bg-cream-soft"
                  }`}
                >
                  {sz.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price + Bulk Note */}
        <div className="mt-5 rounded-2xl border border-leaf-border/80 bg-cream-soft/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {dict.products.priceLabel}
            </span>
            <span className="text-sm font-bold text-forest">
              {activeSizeObj.price !== null
                ? `₹${activeSizeObj.price}`
                : dict.products.contactForPrice}
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {product.bulkNote[locale]}
          </p>
        </div>

        {/* Estimated Quantity + Add to Cart */}
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {dict.products.quantity}
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-leaf-border bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-forest hover:text-forest-mid cursor-pointer"
                aria-label={dict.products.qtyDecrease}
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                type="number"
                min={1}
                max={9999}
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setQuantity(Number.isFinite(val) && val > 0 ? val : 1);
                }}
                aria-label={dict.products.quantity}
                className="w-14 bg-transparent text-center text-sm font-bold text-forest"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(9999, q + 1))}
                className="p-2.5 text-forest hover:text-forest-mid cursor-pointer"
                aria-label={dict.products.qtyIncrease}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                justAdded
                  ? "bg-forest-mid text-white"
                  : "bg-forest text-cream hover:bg-forest-deep"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{dict.products.addedToCart}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>{dict.products.addToCart}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct Enquire + View Category / Cart */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-forest-mid hover:text-forest hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
            <span>{dict.products.enquireWhatsapp}</span>
          </a>

          {justAdded ? (
            <Link
              href={`/${locale}/cart`}
              className="inline-flex items-center gap-1 text-forest hover:underline"
            >
              <span>{dict.products.goToCart}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            showCategoryLink && (
              <Link
                href={`/${locale}/products/${product.slug}`}
                className="inline-flex items-center gap-1 text-forest-mid hover:text-forest hover:underline"
              >
                <span>{dict.products.viewCategoryPage}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductsCatalog({ locale, dict }: ProductsCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const resolved = categoryParam ? resolveCategorySlug(categoryParam) : null;
  const activeCategory: "all" | CategorySlug = resolved ?? "all";

  const handleSelectCategory = (slug: "all" | CategorySlug) => {
    const nextUrl =
      slug === "all"
        ? `/${locale}/products`
        : `/${locale}/products?category=${slug}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.slug === activeCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Header */}
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.products.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest sm:text-4xl">
          {dict.products.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-muted sm:text-base">
          {dict.products.subtitle}
        </p>
      </div>

      {/* Category Filter */}
      <div
        className="mt-8 flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label="Product category filter"
      >
        <button
          type="button"
          onClick={() => handleSelectCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
            activeCategory === "all"
              ? "bg-forest text-cream shadow-sm"
              : "border border-leaf-border bg-white text-forest hover:bg-cream-soft"
          }`}
        >
          {dict.products.filterAll}
        </button>

        {PRODUCTS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleSelectCategory(cat.slug)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
              activeCategory === cat.slug
                ? "bg-forest text-cream shadow-sm"
                : "border border-leaf-border bg-white text-forest hover:bg-cream-soft"
            }`}
          >
            {cat.name[locale]}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            dict={dict}
          />
        ))}
      </div>

      {/* Natural SEO Content Block */}
      <section className="pamphlet-card mt-12 rounded-3xl p-6 sm:p-8">
        <h2 className="font-serif text-xl font-bold text-forest sm:text-2xl">
          {dict.products.seoIntroTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          {dict.products.seoIntroBody}
        </p>
      </section>

      {/* Bulk Notice Strip */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-leaf-border bg-forest p-6 text-cream sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-serif text-xl font-bold text-white">
            {dict.products.bulkNoticeTitle}
          </h2>
          <p className="mt-1 text-sm text-cream/85">
            {dict.products.bulkNoticeText}
          </p>
        </div>
        <Link
          href={`/${locale}/wholesale`}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep transition-colors hover:bg-gold-light"
        >
          <span>{dict.products.bulkNoticeBtn}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
