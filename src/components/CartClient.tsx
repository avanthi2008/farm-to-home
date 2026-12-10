"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { getProductBySlug, type Locale } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { useCart } from "@/context/CartContext";
import { getWhatsAppUrl } from "@/config/site";

interface CartClientProps {
  locale: Locale;
  dict: Dictionary;
}

export function CartClient({ locale, dict }: CartClientProps) {
  const { items, hydrated, totalQuantity, updateQuantity, removeItem, clearCart } =
    useCart();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const getProductDetails = (productId: string, sizeLabel: string) => {
    const product = getProductBySlug(productId);
    const sizeObj = product?.sizes.find((s) => s.label === sizeLabel);
    return {
      name: product ? product.name[locale] : productId,
      alt: sizeObj ? sizeObj.name[locale] : productId,
      price: sizeObj?.price ?? null,
    };
  };

  const handleOrderOnWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !address.trim()) {
      setError(dict.cart.validationError);
      return;
    }
    setError("");

    const lines: string[] = [dict.cart.whatsappHeader, ""];
    items.forEach((item, idx) => {
      const details = getProductDetails(item.productId, item.size);
      lines.push(
        `${idx + 1}. ${details.name} | ${dict.cart.sizeLabel}: ${item.size} | ${dict.cart.itemCountLabel}: ${item.quantity}`
      );
    });

    lines.push("");
    lines.push(`${dict.cart.itemCountLabel}: ${totalQuantity}`);
    lines.push(`Name: ${name.trim()}`);
    lines.push(`Mobile: ${mobile.trim()}`);
    lines.push(`Address: ${address.trim()}`);
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-ink-muted">
        ...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.cart.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest sm:text-4xl">
          {dict.cart.title}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
          {dict.cart.subtitle}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="pamphlet-card mx-auto mt-10 max-w-xl rounded-3xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream-soft text-forest">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-forest">
            {dict.cart.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-muted">{dict.cart.emptySubtitle}</p>
          <Link
            href={`/${locale}/products`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream transition-colors hover:bg-forest-deep"
          >
            <span>{dict.cart.browseProducts}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-forest">
                {dict.cart.itemCountLabel}: {totalQuantity}
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href={`/${locale}/products`}
                  className="text-xs font-semibold text-forest-mid hover:underline"
                >
                  {dict.cart.continueShopping}
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                >
                  {dict.cart.clearCart}
                </button>
              </div>
            </div>

            {items.map((item) => {
              const details = getProductDetails(item.productId, item.size);
              return (
                <div
                  key={item.key}
                  className="pamphlet-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-cream-soft p-2">
                      <Image
                        src={item.image}
                        alt={details.alt}
                        width={80}
                        height={80}
                        className="max-h-16 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="font-serif text-lg font-bold text-forest">
                        {details.name}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                        <span className="rounded-full bg-cream-soft px-2.5 py-0.5 font-semibold text-forest">
                          {dict.cart.sizeLabel}: {item.size}
                        </span>
                        <span>• {dict.cart.bulkLabel}</span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-forest-mid">
                        {details.price !== null
                          ? `₹${details.price}`
                          : dict.cart.priceLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="flex items-center rounded-full border border-leaf-border bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="p-2 text-forest hover:text-forest-mid cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-bold text-forest">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="p-2 text-forest hover:text-forest-mid cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                      aria-label={dict.cart.remove}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{dict.cart.remove}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Customer Details Form + WhatsApp Order Button */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleOrderOnWhatsApp}
              className="pamphlet-card rounded-3xl p-6 sm:p-7"
            >
              <h2 className="font-serif text-xl font-bold text-forest">
                {dict.cart.detailsTitle}
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                {dict.cart.detailsSubtitle}
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="cart-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {dict.cart.nameLabel}
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.cart.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-mobile"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {dict.cart.mobileLabel}
                  </label>
                  <input
                    id="cart-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={dict.cart.mobilePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-address"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {dict.cart.addressLabel}
                  </label>
                  <textarea
                    id="cart-address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={dict.cart.addressPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {dict.cart.notesLabel}
                  </label>
                  <textarea
                    id="cart-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={dict.cart.notesPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-leaf-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1ebe5d] cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                <span>{dict.cart.orderWhatsappBtn}</span>
              </button>

              <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted">
                {dict.cart.whatsappHelper}
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
