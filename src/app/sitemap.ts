import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { LOCALES } from "@/i18n";
import { getAbsoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/products",
    "/wholesale",
    "/about",
    "/gallery",
    "/contact",
  ];

  const categoryPaths = PRODUCTS.map((cat) => `/products/${cat.slug}`);
  const allPaths = [...staticPaths, ...categoryPaths];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const p of allPaths) {
      entries.push({
        url: getAbsoluteUrl(`/${locale}${p}`),
        lastModified: new Date(),
        changeFrequency: p === "" || p.startsWith("/products") ? "weekly" : "monthly",
        priority: p === "" ? 1.0 : p.startsWith("/products") ? 0.9 : 0.7,
        alternates: {
          languages: {
            en: getAbsoluteUrl(`/en${p}`),
            ta: getAbsoluteUrl(`/ta${p}`),
          },
        },
      });
    }
  }

  return entries;
}
