import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartClient } from "@/components/CartClient";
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
    path: "/cart",
    title: dict.meta.cartTitle,
    description: dict.meta.cartDescription,
    noIndex: true,
  });
}

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Breadcrumbs
          items={[
            {
              label: dict.breadcrumbs.home,
              href: `/${locale}`,
              currentPath: `/${locale}`,
            },
            {
              label: dict.breadcrumbs.cart,
              currentPath: `/${locale}/cart`,
            },
          ]}
        />
      </div>
      <CartClient locale={locale} dict={dict} />
    </>
  );
}
