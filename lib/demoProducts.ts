export interface DemoProduct {
  _id: string;
  title: string;
  price: number;
  category: string;
  fileType: "ZIP" | "FIG" | "PDF";
  thumbnail: string;
  rating: number;
  reviewCount: number;
  sellerName: string;
  description: string;
  version: string;
  license: string;
}

export const demoProducts: DemoProduct[] = [
  {
    _id: "demo-1",
    title: "SaaS Dashboard UI Kit",
    price: 29,
    category: "UI Kits",
    fileType: "FIG",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80",
    rating: 4.9,
    reviewCount: 18,
    sellerName: "StudioNova",
    description:
      "Complete Figma component system with dark/light tokens, tables, charts, and responsive layouts.",
    version: "v2.1",
    license: "Commercial Multi-Project License",
  },
  {
    _id: "demo-2",
    title: "Next.js E-Commerce Template",
    price: 45,
    category: "Website Templates",
    fileType: "ZIP",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
    rating: 4.8,
    reviewCount: 12,
    sellerName: "CodeCraft",
    description:
      "Production-ready Next.js storefront template with filtering, cart state, and clean Tailwind styling.",
    version: "v1.4",
    license: "Standard Commercial License",
  },
  {
    _id: "demo-3",
    title: "3D Abstract Icon Pack",
    price: 19,
    category: "Illustrations",
    fileType: "ZIP",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=900&q=80",
    rating: 4.7,
    reviewCount: 9,
    sellerName: "PixelForge",
    description:
      "High-resolution transparent PNG & source pack tailored for SaaS landing pages and pitch decks.",
    version: "v1.0",
    license: "Royalty-Free Asset License",
  },
  {
    _id: "trend-1",
    title: "MERN Stack Starter Boilerplate",
    price: 39,
    category: "Source Code",
    fileType: "ZIP",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
    rating: 5.0,
    reviewCount: 27,
    sellerName: "DevLab",
    description:
      "Auth-ready Express + MongoDB + Next.js starter architecture with role guards and API structure.",
    version: "v3.0",
    license: "Developer Team License",
  },
  {
    _id: "trend-2",
    title: "Portfolio & Resume Template",
    price: 22,
    category: "Website Templates",
    fileType: "ZIP",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
    rating: 4.8,
    reviewCount: 14,
    sellerName: "StudioNova",
    description:
      "Minimalist developer and designer portfolio with case-study layout and print-ready resume view.",
    version: "v1.2",
    license: "Personal & Client License",
  },
  {
    _id: "trend-3",
    title: "Minimal Illustration Bundle",
    price: 25,
    category: "Illustrations",
    fileType: "PDF",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=900&q=80",
    rating: 4.6,
    reviewCount: 6,
    sellerName: "Artify",
    description:
      "Editorial spot illustrations and style guide reference sheets for modern web products.",
    version: "v1.1",
    license: "Standard Commercial License",
  },
];