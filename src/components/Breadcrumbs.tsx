import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { getAbsoluteUrl } from "@/lib/seo";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  currentPath: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    url: getAbsoluteUrl(item.href ?? item.currentPath),
  }));

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(schemaItems)} />
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-muted sm:text-sm">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.currentPath} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-forest-mid/60" />}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-forest-mid hover:text-forest hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-forest" aria-current="page">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
