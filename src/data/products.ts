export type Locale = "en" | "ta";

export type CategorySlug =
  | "round-banana-leaf-plates"
  | "square-banana-leaf-plates"
  | "rectangle-banana-leaf-plates"
  | "meals-leaf"
  | "single-side-banana-leaf";

export interface ProductSize {
  label: string;
  name: Record<Locale, string>;
  /**
   * Optional price in INR (e.g. 250).
   * Leave as null to display "Contact for price" + WhatsApp enquiry.
   */
  price: number | null;
  image?: string;
}

export interface ProductCategory {
  id: string;
  slug: CategorySlug;
  /**
   * TODO: REVIEW_TAMIL — Tamil (`ta`) names and descriptions below are draft
   * translations marked for native-speaker review before final publishing.
   */
  name: Record<Locale, string>;
  shortDescription: Record<Locale, string>;
  bulkNote: Record<Locale, string>;
  sizeNote?: Record<Locale, string>;
  image: string;
  sizes: ProductSize[];
}

export const LEGACY_CATEGORY_SLUGS: Record<string, CategorySlug> = {
  round: "round-banana-leaf-plates",
  square: "square-banana-leaf-plates",
  rectangle: "rectangle-banana-leaf-plates",
  sheets: "single-side-banana-leaf",
  "banana-leaf-sheets": "single-side-banana-leaf",
  "leaf-sheets": "single-side-banana-leaf",
};

export const PRODUCTS: ProductCategory[] = [
  {
    id: "round-banana-leaf-plates",
    slug: "round-banana-leaf-plates",
    name: {
      en: "Round Banana Leaf Plates",
      // TODO: REVIEW_TAMIL — Verify Tamil product name
      ta: "வட்ட வாழை இலைத் தட்டுகள்",
    },
    shortDescription: {
      en: 'Circle-shaped banana leaf plates available in 9 sizes (5", 6", 7", 8", 9", 10", 11", 12", 13") for snacks, tiffin, and full meals.',
      // TODO: REVIEW_TAMIL — Verify Tamil description
      ta: 'சிற்றுண்டி முதல் முழு உணவு வரை 9 அளவுகளில் (5", 6", 7", 8", 9", 10", 11", 12", 13") கிடைக்கும் வட்ட வடிவ வாழை இலைத் தட்டுகள்.',
    },
    bulkNote: {
      en: "Contact for bulk orders",
      // TODO: REVIEW_TAMIL — Verify Tamil bulk note
      ta: "மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்",
    },
    image: "/images/products/round-plate.png",
    sizes: [
      {
        label: '5"',
        name: {
          en: '5" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '5" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
        // Temporary placeholder cropped from pamphlet.png (see PROGRESS.md)
        image: "/images/products/round-plate-5.png",
      },
      {
        label: '6"',
        name: {
          en: '6" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '6" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
        // Temporary placeholder cropped from pamphlet.png (see PROGRESS.md)
        image: "/images/products/round-plate-6.png",
      },
      {
        label: '7"',
        name: {
          en: '7" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '7" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
        // Temporary placeholder cropped from pamphlet.png (see PROGRESS.md)
        image: "/images/products/round-plate-7.png",
      },
      {
        label: '8"',
        name: {
          en: '8" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '8" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
      {
        label: '9"',
        name: {
          en: '9" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '9" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
      {
        label: '10"',
        name: {
          en: '10" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '10" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
      {
        label: '11"',
        name: {
          en: '11" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '11" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
      {
        label: '12"',
        name: {
          en: '12" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '12" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
      {
        label: '13"',
        name: {
          en: '13" Round Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '13" வட்ட வாழை இலைத் தட்டு',
        },
        price: null,
      },
    ],
  },
  {
    id: "square-banana-leaf-plates",
    slug: "square-banana-leaf-plates",
    name: {
      en: "Square Banana Leaf Plates",
      // TODO: REVIEW_TAMIL — Verify Tamil product name
      ta: "சதுர வாழை இலைத் தட்டுகள்",
    },
    shortDescription: {
      en: 'Clean square-shaped 10" banana leaf plates suited for serving and catering.',
      // TODO: REVIEW_TAMIL — Verify Tamil description
      ta: 'உணவு பரிமாறவும் கேட்டரிங் சேவைக்கும் ஏற்ற 10" சதுர வடிவ வாழை இலைத் தட்டுகள்.',
    },
    bulkNote: {
      en: "Contact for bulk orders",
      // TODO: REVIEW_TAMIL — Verify Tamil bulk note
      ta: "மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்",
    },
    image: "/images/products/square-plate.png",
    sizes: [
      {
        label: '10"',
        name: {
          en: '10" Square Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '10" சதுர வாழை இலைத் தட்டு',
        },
        price: null,
      },
    ],
  },
  {
    id: "rectangle-banana-leaf-plates",
    slug: "rectangle-banana-leaf-plates",
    name: {
      en: "Rectangle Banana Leaf Plates",
      // TODO: REVIEW_TAMIL — Verify Tamil product name
      ta: "செவ்வக வாழை இலைத் தட்டுகள்",
    },
    shortDescription: {
      en: 'Spacious 17x11" rectangle banana leaf plates ideal for meal combos and functions.',
      // TODO: REVIEW_TAMIL — Verify Tamil description
      ta: 'விழாக்கள் மற்றும் முழு சாப்பாட்டிற்கு ஏற்ற 17x11" செவ்வக வடிவ வாழை இலைத் தட்டுகள்.',
    },
    bulkNote: {
      en: "Contact for bulk orders",
      // TODO: REVIEW_TAMIL — Verify Tamil bulk note
      ta: "மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்",
    },
    image: "/images/products/rectangle-plate.png",
    sizes: [
      {
        label: '17x11"',
        name: {
          en: '17x11" Rectangle Banana Leaf Plate',
          // TODO: REVIEW_TAMIL
          ta: '17x11" செவ்வக வாழை இலைத் தட்டு',
        },
        price: null,
      },
    ],
  },
  {
    id: "meals-leaf",
    slug: "meals-leaf",
    name: {
      en: "Meals Leaf",
      // TODO: REVIEW_TAMIL — Verify Tamil product name
      ta: "முழு சாப்பாட்டு வாழை இலை",
    },
    shortDescription: {
      en: 'Traditional 20" banana meals leaf for weddings, functions, hotels, and festive dining.',
      // TODO: REVIEW_TAMIL — Verify Tamil description
      ta: 'திருமணம், விசேஷங்கள் மற்றும் ஹோட்டல் விருந்துகளுக்கு ஏற்ற 20" பாரம்பரிய சாப்பாட்டு வாழை இலை.',
    },
    bulkNote: {
      en: "Contact for bulk orders",
      // TODO: REVIEW_TAMIL — Verify Tamil bulk note
      ta: "மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்",
    },
    image: "/images/products/meals-leaf.png",
    sizes: [
      {
        label: '20"',
        name: {
          en: '20" Meals Leaf',
          // TODO: REVIEW_TAMIL
          ta: '20" சாப்பாட்டு வாழை இலை',
        },
        price: null,
      },
    ],
  },
  {
    id: "single-side-banana-leaf",
    slug: "single-side-banana-leaf",
    name: {
      en: "Single Side Banana Leaf",
      // TODO: REVIEW_TAMIL — Verify Tamil name "ஒற்றை பக்க வாழை இலை"
      ta: "ஒற்றை பக்க வாழை இலை",
    },
    shortDescription: {
      en: 'Fresh trimmed Single Side Banana Leaf in four sizes (20"x13"+, 18"x11"+, 16"x9"+, 14"x8"+) for catering, hotels, and food serving.',
      // TODO: REVIEW_TAMIL — Verify Tamil description
      ta: 'கேட்டரிங், ஹோட்டல்கள் மற்றும் உணவு பரிமாற நான்கு அளவுகளில் (20"x13"+, 18"x11"+, 16"x9"+, 14"x8"+) கிடைக்கும் புதிய ஒற்றை பக்க வாழை இலை.',
    },
    bulkNote: {
      en: "Contact for bulk orders",
      // TODO: REVIEW_TAMIL — Verify Tamil bulk note
      ta: "மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்",
    },
    sizeNote: {
      en: '"+" means this size or larger',
      // TODO: REVIEW_TAMIL — Verify Tamil size note
      ta: '"+" என்பது குறிப்பிட்ட அளவு அல்லது அதற்கு மேல் என்பதைக் குறிக்கும்',
    },
    image: "/images/products/single-side-banana-leaf-20x13.png",
    sizes: [
      {
        label: '20"x13"+',
        name: {
          en: '20"x13"+ Single Side Banana Leaf',
          // TODO: REVIEW_TAMIL
          ta: '20"x13"+ ஒற்றை பக்க வாழை இலை',
        },
        price: null,
        image: "/images/products/single-side-banana-leaf-20x13.png",
      },
      {
        label: '18"x11"+',
        name: {
          en: '18"x11"+ Single Side Banana Leaf',
          // TODO: REVIEW_TAMIL
          ta: '18"x11"+ ஒற்றை பக்க வாழை இலை',
        },
        price: null,
        image: "/images/products/single-side-banana-leaf-18x11.png",
      },
      {
        label: '16"x9"+',
        name: {
          en: '16"x9"+ Single Side Banana Leaf',
          // TODO: REVIEW_TAMIL
          ta: '16"x9"+ ஒற்றை பக்க வாழை இலை',
        },
        price: null,
        image: "/images/products/single-side-banana-leaf-16x9.png",
      },
      {
        label: '14"x8"+',
        name: {
          en: '14"x8"+ Single Side Banana Leaf',
          // TODO: REVIEW_TAMIL
          ta: '14"x8"+ ஒற்றை பக்க வாழை இலை',
        },
        price: null,
        image: "/images/products/single-side-banana-leaf-14x8.png",
      },
    ],
  },
];

export function resolveCategorySlug(rawSlug: string): CategorySlug | null {
  const direct = PRODUCTS.find((p) => p.slug === rawSlug);
  if (direct) return direct.slug;
  return LEGACY_CATEGORY_SLUGS[rawSlug] ?? null;
}

export function getProductBySlug(slug: string): ProductCategory | undefined {
  const resolved = resolveCategorySlug(slug);
  return resolved ? PRODUCTS.find((p) => p.slug === resolved) : undefined;
}

export const GALLERY_ITEMS: Array<{
  id: string;
  src: string;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}> = [
  {
    id: "pamphlet-full",
    src: "/images/source/pamphlet.png",
    title: {
      en: "Farm to Home Enterprises Product Catalogue",
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: "Farm to Home Enterprises தயாரிப்பு பட்டியல்",
    },
    caption: {
      en: "Complete range of banana leaf plates, meals leaf, and Single Side Banana Leaf.",
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: "வாழை இலைத் தட்டுகள், சாப்பாட்டு இலை மற்றும் ஒற்றை பக்க வாழை இலையின் முழு விவரம்.",
    },
  },
  {
    id: "round-lineup",
    src: "/images/products/round-plates-lineup.png",
    title: {
      en: 'Round Banana Leaf Plates (5", 6", 7", 8", 9", 10", 11", 12", 13")',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: 'வட்ட வாழை இலைத் தட்டுகள் (5", 6", 7", 8", 9", 10", 11", 12", 13")',
    },
    caption: {
      en: 'All nine circle sizes from 5" to 13" crafted for snacks, tiffin, and dining.',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: 'சிற்றுண்டி முதல் விருந்து வரை 5" முதல் 13" வரை 9 வட்ட அளவுகளில்.',
    },
  },
  {
    id: "square-plate",
    src: "/images/products/square-plate.png",
    title: {
      en: 'Square Banana Leaf Plate (10")',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: 'சதுர வாழை இலைத் தட்டு (10")',
    },
    caption: {
      en: '10-inch square banana leaf plate — contact for bulk orders.',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: '10" சதுர வாழை இலைத் தட்டு — மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்.',
    },
  },
  {
    id: "rectangle-plate",
    src: "/images/products/rectangle-plate.png",
    title: {
      en: 'Rectangle Banana Leaf Plate (17x11")',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: 'செவ்வக வாழை இலைத் தட்டு (17x11")',
    },
    caption: {
      en: '17x11 inch rectangular banana leaf plate for full meal servings.',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: 'முழு சாப்பாட்டிற்கு ஏற்ற 17x11" செவ்வக வாழை இலைத் தட்டு.',
    },
  },
  {
    id: "meals-leaf",
    src: "/images/products/meals-leaf.png",
    title: {
      en: 'Traditional Meals Leaf (20")',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: 'சாப்பாட்டு வாழை இலை (20")',
    },
    caption: {
      en: '20-inch meals leaf for weddings, functions, and hotels.',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: 'திருமணம், விசேஷங்கள் மற்றும் ஹோட்டல்களுக்கான 20" சாப்பாட்டு வாழை இலை.',
    },
  },
  {
    id: "single-side-banana-leaf",
    src: "/images/products/single-side-banana-leaf-lineup.png",
    title: {
      en: "Single Side Banana Leaf (4 Sizes)",
      // TODO: REVIEW_TAMIL — Verify Tamil gallery title
      ta: "ஒற்றை பக்க வாழை இலை (4 அளவுகள்)",
    },
    caption: {
      en: 'Single Side Banana Leaf available in 20"x13"+, 18"x11"+, 16"x9"+, and 14"x8"+.',
      // TODO: REVIEW_TAMIL — Verify Tamil gallery caption
      ta: '20"x13"+, 18"x11"+, 16"x9"+ மற்றும் 14"x8"+ அளவுகளில் ஒற்றை பக்க வாழை இலை.',
    },
  },
];
