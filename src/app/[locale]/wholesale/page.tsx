import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, HeartHandshake, Sparkles, UtensilsCrossed } from "lucide-react";
import { WholesaleForm } from "@/components/WholesaleForm";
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
    path: "/wholesale",
    title: dict.meta.wholesaleTitle,
    description: dict.meta.wholesaleDescription,
  });
}

export default async function WholesalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const icons = [Building2, UtensilsCrossed, HeartHandshake, Sparkles];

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
            label: dict.breadcrumbs.wholesale,
            currentPath: `/${locale}/wholesale`,
          },
        ]}
      />

      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.wholesale.eyebrow}
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl font-serif text-3xl font-bold text-forest sm:text-4xl">
          {dict.wholesale.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-muted sm:text-base">
          {dict.wholesale.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Use cases */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-serif text-2xl font-bold text-forest">
            {dict.wholesale.useCasesTitle}
          </h2>
          <div className="grid gap-4">
            {dict.wholesale.useCases.map((uc, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={uc.title}
                  className="pamphlet-card flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest">
                      {uc.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      {uc.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: WhatsApp Wholesale Form */}
        <div className="lg:col-span-7">
          <WholesaleForm locale={locale} dict={dict} />
        </div>
      </div>
    </div>
  );
}
