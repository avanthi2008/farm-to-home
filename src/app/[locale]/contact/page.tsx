import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getDictionary, isValidLocale } from "@/i18n";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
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
    path: "/contact",
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
  });
}

export default async function ContactPage({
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
            label: dict.breadcrumbs.contact,
            currentPath: `/${locale}/contact`,
          },
        ]}
      />

      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-mid">
          {dict.contact.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest sm:text-4xl">
          {dict.contact.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-muted sm:text-base">
          {dict.contact.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Address + Google Maps */}
        <div className="pamphlet-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold-light">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-forest">
              {dict.contact.addressTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink">
              {siteConfig.businessName}
              <br />
              {siteConfig.address}
            </p>
          </div>

          <div className="mt-6">
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
            >
              <span>{dict.contact.openMapsBtn}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Hours & Phone */}
        <div className="pamphlet-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold-light">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-forest">
                    {dict.contact.hoursTitle}
                  </h2>
                  <p className="text-sm font-semibold text-ink">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-leaf-border pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold-light">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-forest">
                    {dict.contact.phoneTitle}
                  </h2>
                  <p className="text-base font-bold text-forest">
                    +91 {siteConfig.displayPhone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.telHref}
              className="inline-flex items-center gap-2 rounded-full border border-forest px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              <Phone className="h-4 w-4" />
              <span>{dict.contact.callNowBtn}</span>
            </a>
          </div>
        </div>

        {/* WhatsApp Direct */}
        <div className="pamphlet-card flex flex-col justify-between rounded-3xl bg-forest p-6 text-cream sm:p-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white">
              <MessageCircle className="h-6 w-6 fill-current" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-white">
              {dict.contact.whatsappTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
              {dict.contact.whatsappDesc}
            </p>
          </div>

          <div className="mt-6">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              <span>{dict.contact.chatWhatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Bulk Orders Card */}
        <div className="pamphlet-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-soft text-forest">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-forest">
              {dict.contact.bulkCardTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {dict.contact.bulkCardDesc}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={`/${locale}/wholesale`}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep transition-colors hover:bg-gold-light"
            >
              <span>{dict.contact.bulkCardBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
