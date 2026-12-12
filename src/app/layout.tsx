import type { Metadata } from "next";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/noto-sans-tamil/tamil-400.css";
import "@fontsource/noto-sans-tamil/tamil-500.css";
import "@fontsource/noto-sans-tamil/tamil-600.css";
import "@fontsource/noto-sans-tamil/tamil-700.css";
import "@fontsource/noto-sans-tamil/latin-400.css";
import "@fontsource/noto-sans-tamil/latin-500.css";
import "@fontsource/noto-sans-tamil/latin-600.css";
import "@fontsource/noto-sans-tamil/latin-700.css";
import { CartProvider } from "@/context/CartContext";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.businessName,
  description: `${siteConfig.tagline} — ${siteConfig.description}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col pamphlet-bg antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
