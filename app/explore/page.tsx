"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Product {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  price: number;
  category?: string;
  fileType?: string;
  thumbnail?: string;
  sellerName?: string;
  status?: string;
}

const CATEGORIES = [
  "All Categories",
  "UI Kits",
  "Templates",
  "Source Code",
  "Graphics",
  "E-Books",
];

const FALLBACK_THUMB =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80";

function ExploreContent() {
  const searchParams = useSearchParams();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const initialQuery = searchParams.get("q") || searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "All Categories";

  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [fileType, setFileType] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [products, setProducts] = useState<Product[]>([]);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackCatalog: Product[] = [
    {
      _id: "demo-1",
      title: "SaaS Dashboard UI Kit",
      price: 29,
      category: "UI Kits",
      fileType: "FIG",
      thumbnail:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80",
      description:
        "Complete Figma component system with dark/light tokens, tables, charts, and responsive layouts.",
      sellerName: "PixelMart Studio",
      status: "approved",
    },
    {
      _id: "demo-2",
      title: "Next.js E-Commerce Template",
      price: 49,
      category: "Templates",
      fileType: "ZIP",
      thumbnail:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
      description:
        "Production-ready Next.js storefront template with filtering, cart state, and clean Tailwind.",
      sellerName: "PixelMart Studio",
      status: "approved",
    },
    {
      _id: "demo-3",
      title: "React Starter Source Code",
      price: 39,
      category: "Source Code",
      fileType: "ZIP",
      thumbnail:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
      description: "Clean TypeScript & Next.js starter architecture.",
      sellerName: "PixelMart Studio",
      status: "approved",
    },
    {
      _id: "demo-4",
      title: "Minimal Vector Illustrations",
      price: 19,
      category: "Graphics",
      fileType: "PDF",
      thumbnail:
        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=900&q=80",
      description: "Editorial illustration pack for landing pages.",
      sellerName: "PixelMart Studio",
      status: "approved",
    },
  ];

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (category && category !== "All Categories") params.set("category", category);
      if (fileType) params.set("fileType", fileType);
      if (sortBy) params.set("sort", sortBy);
      params.set("page", String(page));

      const res = await fetch(`${baseUrl}/api/products?${params.toString()}`, {
        signal: controller.signal,
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const rawList: Product[] = Array.isArray(data) ? data : data?.products || [];

      const filtered = rawList.filter((item) => {
        const matchesCat =
          !category || category === "All Categories" || item.category === category;
        const matchesType = !fileType || item.fileType === fileType;
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          (item.description || "").toLowerCase().includes(q);
        return matchesCat && matchesType && matchesSearch;
      });

      if (filtered.length > 0) {
        setProducts(filtered);
        setTotalProducts(typeof data?.total === "number" ? data.total : filtered.length);
        setTotalPages(
          typeof data?.totalPages === "number" ? Math.max(1, data.totalPages) : 1
        );
      } else {
        const fallbackFiltered = fallbackCatalog.filter((item) => {
          const matchesCat =
            !category || category === "All Categories" || item.category === category;
          const matchesType = !fileType || item.fileType === fileType;
          const q = search.trim().toLowerCase();
          const matchesSearch =
            !q ||
            item.title.toLowerCase().includes(q) ||
            (item.description || "").toLowerCase().includes(q);
          return matchesCat && matchesType && matchesSearch;
        });
        setProducts(fallbackFiltered);
        setTotalProducts(fallbackFiltered.length);
        setTotalPages(1);
      }
    } catch (err) {
      console.error("Explore fetch error:", err);
      setError("Backend unreachable — showing preview catalog.");
      setProducts(fallbackCatalog);
      setTotalProducts(fallbackCatalog.length);
      setTotalPages(1);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }, [baseUrl, search, category, fileType, sortBy, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    // Use local preview recommendations so missing /api/ai/recommendations never logs 404
    const pool = products.length > 0 ? products : fallbackCatalog;
    setRecommendations(pool.slice(0, 3));
  }, [products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold text-white">Explore Digital Assets</h1>
            <p className="mt-1 text-sm text-slate-400">
              {totalProducts} items available • Server-side search, filter &amp; pagination
            </p>
          </div>
          <Link
            href="/seller/dashboard"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Sell an Asset
          </Link>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 md:grid-cols-[1fr_180px_150px_170px_110px]"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search UI kits, templates, code..."
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={fileType}
            onChange={(e) => {
              setFileType(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
          >
            <option value="">All Formats</option>
            <option value="FIG">FIG</option>
            <option value="ZIP">ZIP</option>
            <option value="PDF">PDF</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Search
          </button>
        </form>

        {error && (
          <div className="mt-6 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">
            <p className="text-base font-medium text-slate-200">No products found</p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
                setFileType("");
                setSortBy("newest");
                setPage(1);
              }}
              className="mt-4 rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const productId = product._id || product.id || String(index);
              return (
                <div
                  key={productId}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:border-indigo-500/50"
                >
                  <Link href={`/products/${productId}`} className="block h-44 overflow-hidden bg-slate-800">
                    <img
                      src={product.thumbnail || FALLBACK_THUMB}
                      alt={product.title}
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.dataset.fallbackApplied) return;
                        target.dataset.fallbackApplied = "1";
                        target.src = FALLBACK_THUMB;
                      }}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-indigo-300">
                        <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-medium">
                          {product.category || "Digital Asset"}
                        </span>
                        <span className="text-slate-400">{product.fileType || "ZIP"}</span>
                      </div>

                      <Link href={`/products/${productId}`}>
                        <h2 className="mt-2.5 line-clamp-1 text-lg font-semibold text-white hover:text-indigo-300">
                          {product.title}
                        </h2>
                      </Link>

                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                        {product.description || "High-quality digital product ready for download."}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
                      <span className="text-lg font-extrabold text-white">
                        ${Number(product.price || 0).toFixed(2)}
                      </span>
                      <Link
                        href={`/products/${productId}`}
                        className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                      >
                        View Details &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-slate-300">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

        {recommendations.length > 0 && (
          <section className="mt-14 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-bold text-white">Recommended for You</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {recommendations.map((item, idx) => {
                const itemId = item._id || item.id || `rec-${idx}`;
                return (
                  <Link
                    key={itemId}
                    href={`/products/${itemId}`}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-indigo-500/50"
                  >
                    <div className="text-xs text-indigo-300">{item.category || "Asset"}</div>
                    <div className="mt-1 font-semibold text-white">{item.title}</div>
                    <div className="mt-2 text-sm font-bold text-emerald-400">
                      ${Number(item.price || 0).toFixed(2)}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-slate-400">
          Loading Explore...
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}