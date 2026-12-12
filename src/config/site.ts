export const siteConfig = {
  // The only site address. Replace this placeholder with your Vercel URL.
  // If NEXT_PUBLIC_SITE_URL is set, that value is used instead.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://farm-to-home-six.vercel.app",
  businessName: "Farm to Home Enterprises",
  tagline: "Fresh from the Farm",
  description: "Premium Banana Leaf Plates, Meals Leaf & Single Side Banana Leaf",
  // Single source of truth for WhatsApp & phone contact
  whatsappNumber: "917639443344",
  displayPhone: "7639443344",
  telHref: "tel:+917639443344",
  address:
    "Rajlakshmi Complex, Theni Main Road, Jakkampatty, Aunipatty, Theni District, Tamil Nadu",
  addressParts: {
    streetAddress: "Rajlakshmi Complex, Theni Main Road, Jakkampatty",
    addressLocality: "Aunipatty",
    addressRegion: "Tamil Nadu",
    addressSubregion: "Theni District",
    addressCountry: "IN",
  },
  shortLocation: "Theni District, Tamil Nadu",
  workingHours: "9:00 AM to 6:00 PM",
  openingHoursSchema: "Mo-Su 09:00-18:00",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Rajlakshmi Complex, Theni Main Road, Jakkampatty, Aunipatty, Theni District, Tamil Nadu"
    ),
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
