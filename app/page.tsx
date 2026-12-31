import Link from "next/link";
import HeroSearch from "./components/HeroSearch";

interface DemoProduct {
  _id: string;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
  sellerName: string;
}

interface DemoCreator {
  _id: string;
  name: string;
  storeName: string;
  publishedCount: number;
}

interface DemoReview {
  _id: string;
  rating: number;
  comment: string;
  reviewerName: string;
  productName: string;
}

const assetPreviews = [
  {
    label: "UI Kits",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
  },
  {
    label: "Website Templates",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    label: "Source Code",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  },
  {
    label: "Illustrations",
    img: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
  },
];

const demoFeatured: DemoProduct[] = [
  {
    _id: "demo-1",
    title: "SaaS Dashboard UI Kit",
    price: 29,
    category: "UI Kits",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    rating: 4.9,
    sellerName: "StudioNova",
  },
  {
    _id: "demo-2",
    title: "Next.js E-Commerce Template",
    price: 45,
    category: "Website Templates",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    rating: 4.8,
    sellerName: "CodeCraft",
  },
  {
    _id: "demo-3",
    title: "3D Abstract Icon Pack",
    price: 19,
    category: "Illustrations",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
    rating: 4.7,
    sellerName: "PixelForge",
  },
  {
    _id: "demo-4",
    title: "Mobile Banking App UI",
    price: 34,
    category: "UI Kits",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    rating: 4.9,
    sellerName: "StudioNova",
  },
  {
    _id: "demo-5",
    title: "Agency Landing Page Kit",
    price: 24,
    category: "Website Templates",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    rating: 4.8,
    sellerName: "CodeCraft",
  },
  {
    _id: "demo-6",
    title: "Vector Illustration Bundle",
    price: 21,
    category: "Illustrations",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
    rating: 4.7,
    sellerName: "Artify",
  },
];

const demoTrending: DemoProduct[] = [
  {
    _id: "trend-1",
    title: "MERN Stack Starter Boilerplate",
    price: 39,
    category: "Source Code",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    rating: 5.0,
    sellerName: "DevLab",
  },
  {
    _id: "trend-2",
    title: "Portfolio & Resume Template",
    price: 22,
    category: "Website Templates",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    rating: 4.8,
    sellerName: "StudioNova",
  },
  {
    _id: "trend-3",
    title: "Minimal Illustration Bundle",
    price: 25,
    category: "Illustrations",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
    rating: 4.6,
    sellerName: "Artify",
  },
  {
    _id: "trend-4",
    title: "Node.js Auth Microservice",
    price: 29,
    category: "Source Code",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    rating: 4.9,
    sellerName: "DevLab",
  },
  {
    _id: "trend-5",
    title: "Modern CRM UI Components",
    price: 35,
    category: "UI Kits",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    rating: 4.8,
    sellerName: "PixelForge",
  },
  {
    _id: "trend-6",
    title: "Dark Mode SaaS Template",
    price: 42,
    category: "Website Templates",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    rating: 4.9,
    sellerName: "CodeCraft",
  },
];

const demoCreators: DemoCreator[] = [
  { _id: "c1", name: "Arif", storeName: "StudioNova", publishedCount: 24 },
  { _id: "c2", name: "Nadia", storeName: "CodeCraft", publishedCount: 18 },
  { _id: "c3", name: "Tanvir", storeName: "PixelForge", publishedCount: 31 },
  { _id: "c4", name: "Sara", storeName: "DevLab", publishedCount: 12 },
];

const demoReviews: DemoReview[] = [
  {
    _id: "r1",
    rating: 5,
    comment: "Awesome UI Kit! Saved me a ton of development time on my project.",
    reviewerName: "Rakib Hasan",
    productName: "SaaS Dashboard UI Kit",
  },
  {
    _id: "r2",
    rating: 5,
    comment: "Very clean code quality and super easy documentation to follow.",
    reviewerName: "Farhana Akter",
    productName: "MERN Stack Starter Boilerplate",
  },
  {
    _id: "r3",
    rating: 4,
    comment: "Great modern design and responsiveness works perfectly everywhere.",
    reviewerName: "Mehedi Islam",
    productName: "Next.js E-Commerce Template",
  },
  {
    _id: "r4",
    rating: 5,
    comment: "These icon packs look amazing on our new landing page!",
    reviewerName: "Sadia Afrin",
    productName: "3D Abstract Icon Pack",
  },
];

async function getHomeData() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return {
      featured: demoFeatured,
      trending: demoTrending,
      creators: demoCreators,
      reviews: demoReviews,
    };
  }

  try {
    const res = await fetch(`${baseUrl}/api/home`, { cache: "no-store" });
    if (!res.ok) {
      return {
        featured: demoFeatured,
        trending: demoTrending,
        creators: demoCreators,
        reviews: demoReviews,
      };
    }

    const data = await res.json();
    return {
      featured: Array.isArray(data.featured) && data.featured.length ? data.featured : demoFeatured,
      trending: Array.isArray(data.trending) && data.trending.length ? data.trending : demoTrending,
      creators: Array.isArray(data.creators) && data.creators.length ? data.creators : demoCreators,
      reviews: Array.isArray(data.reviews) && data.reviews.length ? data.reviews : demoReviews,
    };
  } catch {
    return {
      featured: demoFeatured,
      trending: demoTrending,
      creators: demoCreators,
      reviews: demoReviews,
    };
  }
}

export default async function HomePage() {
  const { featured, trending, creators, reviews } = await getHomeData();

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              Multi-Vendor Digital Marketplace
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Discover &amp; Sell Ready-to-Ship Digital Assets
            </h1>
            <p className="text-base text-slate-600">
              UI kits, Next.js templates, source code packages, illustrations,
              and e-books from independent creators.
            </p>
            <HeroSearch />
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/explore"
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
              >
                Explore Products
              </Link>
              <Link
                href="/become-a-seller"
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Become a Seller
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {assetPreviews.map((item) => (
              <div
                key={item.label}
                className="group relative h-36 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent p-3.5">
                  <span className="text-sm font-semibold text-white">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
          <Link href="/explore" className="text-sm font-semibold text-indigo-600 hover:underline">
            View All →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((p: DemoProduct) => (
            <div
              key={p._id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                className="h-44 w-full object-cover"
              />
              <div className="p-4">
                <span className="text-xs font-medium text-indigo-600">{p.category}</span>
                <h3 className="mt-1 font-bold text-slate-900">{p.title}</h3>
                <p className="text-xs text-slate-500">by {p.sellerName}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-extrabold text-slate-900">${p.price}</span>
                  <span className="text-xs font-semibold text-amber-600">★ {p.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Trending Now</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trending.slice(0, 6).map((p: DemoProduct) => (
              <div
                key={p._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition hover:shadow-md"
              >
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-4">
                  <span className="text-xs font-medium text-indigo-600">{p.category}</span>
                  <h3 className="mt-1 font-bold text-slate-900">{p.title}</h3>
                  <p className="text-xs text-slate-500">by {p.sellerName}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-extrabold text-slate-900">${p.price}</span>
                    <span className="text-xs font-semibold text-amber-600">★ {p.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Featured Creators</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {creators.map((c: DemoCreator) => (
            <div key={c._id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="font-bold text-slate-900">{c.storeName || c.name}</p>
              <p className="text-xs text-slate-500">{c.publishedCount} published assets</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Why Choose PixelMart</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Secure Purchases", "Backend-verified Stripe/SSLCommerz payments."],
              ["Instant Downloads", "Private file storage with purchase checks."],
              ["Creator Tools", "90% net earnings with transparent 10% fee."],
              ["AI Discovery", "Smart recommendations tailored to your stack."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Customer Reviews</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((r: DemoReview) => (
            <div key={r._id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-amber-600">★ {r.rating}/5</p>
              <p className="mt-2 text-sm text-slate-700">&ldquo;{r.comment}&rdquo;</p>
              <p className="mt-3 text-xs font-semibold text-slate-900">{r.reviewerName}</p>
              {r.productName && <p className="text-xs text-slate-500">{r.productName}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}