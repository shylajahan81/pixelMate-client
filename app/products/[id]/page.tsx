"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

interface Product {
    _id?: string;
    id?: string;
    title: string;
    price: number;
    category?: string;
    fileType?: string;
    thumbnail?: string;
    description?: string;
    version?: string;
    license?: string;
    sellerName?: string;
    status?: string;
}

export default function ProductDetailsPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const id = params?.id || "";
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [buying, setBuying] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!id) return;
        let cancelled = false;

        const loadProduct = async () => {
            setLoading(true);
            setNotFound(false);
            setMessage("");

            const demoProducts: Record<string, Product> = {
                "demo-1": {
                    _id: "demo-1",
                    title: "SaaS Dashboard UI Kit",
                    price: 29,
                    category: "UI Kits",
                    fileType: "FIG",
                    thumbnail:
                        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80",
                    description:
                        "Complete Figma component system with dark/light tokens, tables, charts, and responsive layouts.",
                    version: "v1.0",
                    license: "Standard Commercial License",
                    sellerName: "PixelMart Studio",
                },
                "demo-2": {
                    _id: "demo-2",
                    title: "Next.js E-Commerce Template",
                    price: 45,
                    category: "Website Templates",
                    fileType: "ZIP",
                    thumbnail:
                        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
                    description:
                        "Production-ready Next.js storefront template with filtering, cart state, and clean Tailwind.",
                    version: "v1.0",
                    license: "Standard Commercial License",
                    sellerName: "PixelMart Studio",
                },
                "demo-3": {
                    _id: "demo-3",
                    title: "React Starter Source Code",
                    price: 39,
                    category: "Source Code",
                    fileType: "ZIP",
                    thumbnail:
                        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
                    description:
                        "Clean TypeScript & Next.js starter architecture.",
                    version: "v1.0",
                    license: "Standard Commercial License",
                    sellerName: "PixelMart Studio",
                },
                "demo-4": {
                    _id: "demo-4",
                    title: "Minimal Vector Illustrations",
                    price: 19,
                    category: "Graphics",
                    fileType: "PDF",
                    thumbnail:
                        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=900&q=80",
                    description:
                        "Editorial illustration pack for landing pages.",
                    version: "v1.0",
                    license: "Standard Commercial License",
                    sellerName: "PixelMart Studio",
                },
            };

            if (id.startsWith("demo-")) {
                const fallback =
                    demoProducts[id] || {
                        _id: id,
                        title: "Digital Product Preview",
                        price: 29,
                        category: "Digital Assets",
                        fileType: "ZIP",
                        thumbnail:
                            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
                        description:
                            "Preview item loaded while syncing with MongoDB catalog.",
                        version: "v1.0",
                        license: "Standard Commercial License",
                        sellerName: "PixelMart Studio",
                    };
                if (!cancelled) {
                    setProduct(fallback);
                    setLoading(false);
                }
                return;
            }

            try {
                const res = await fetch(`${apiUrl}/api/products/${id}`, {
                    cache: "no-store",
                });

                if (!res.ok) {
                    if (id.startsWith("demo-")) {
                        const demoProducts: Record<string, Product> = {
                            "demo-1": {
                                _id: "demo-1",
                                title: "SaaS Dashboard UI Kit",
                                price: 29,
                                category: "UI Kits",
                                fileType: "FIG",
                                thumbnail:
                                    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80",
                                description:
                                    "Complete Figma component system with dark/light tokens, tables, charts, and responsive layouts.",
                                version: "v1.0",
                                license: "Standard Commercial License",
                                sellerName: "PixelMart Studio",
                            },
                            "demo-2": {
                                _id: "demo-2",
                                title: "Next.js E-Commerce Template",
                                price: 45,
                                category: "Website Templates",
                                fileType: "ZIP",
                                thumbnail:
                                    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
                                description:
                                    "Production-ready Next.js storefront template with filtering, cart state, and clean Tailwind.",
                                version: "v1.0",
                                license: "Standard Commercial License",
                                sellerName: "PixelMart Studio",
                            },
                            "demo-3": {
                                _id: "demo-3",
                                title: "React Starter Source Code",
                                price: 39,
                                category: "Source Code",
                                fileType: "ZIP",
                                thumbnail:
                                    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
                                description:
                                    "Clean TypeScript & Next.js starter architecture.",
                                version: "v1.0",
                                license: "Standard Commercial License",
                                sellerName: "PixelMart Studio",
                            },
                            "demo-4": {
                                _id: "demo-4",
                                title: "Minimal Vector Illustrations",
                                price: 19,
                                category: "Graphics",
                                fileType: "PDF",
                                thumbnail:
                                    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=900&q=80",
                                description:
                                    "Editorial illustration pack for landing pages.",
                                version: "v1.0",
                                license: "Standard Commercial License",
                                sellerName: "PixelMart Studio",
                            },
                        };
                        const fallback =
                            demoProducts[id] || {
                                _id: id,
                                title: "Digital Product Preview",
                                price: 29,
                                category: "Digital Assets",
                                fileType: "ZIP",
                                thumbnail:
                                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
                                description:
                                    "Preview item loaded while syncing with MongoDB catalog.",
                                version: "v1.0",
                                license: "Standard Commercial License",
                                sellerName: "PixelMart Studio",
                            };
                        if (!cancelled) {
                            setProduct(fallback);
                            return;
                        }
                    }
                    if (!cancelled) setNotFound(true);
                    return;
                }

                const data = await res.json();
                const item = data?.product || data?.data || (data?._id ? data : null);

                if (!cancelled) {
                    if (item) {
                        setProduct(item);
                    } else {
                        setNotFound(true);
                    }
                }
            } catch {
                if (!cancelled) setNotFound(true);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadProduct();
        return () => {
            cancelled = true;
        };
    }, [id, apiUrl]);

    const handleBuyNow = async () => {
        if (!product) return;
        setBuying(true);
        setMessage("");

        try {
            const token =
                localStorage.getItem("token") ||
                localStorage.getItem("pixelmart_token") ||
                "";

            if (!token) {
                router.push("/login");
                return;
            }

            const res = await fetch(`${apiUrl}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    items: [
                        {
                            productId: product._id || product.id || id,
                            title: product.title,
                            price: Number(product.price || 0),
                            fileType: product.fileType || "ZIP",
                            thumbnail: product.thumbnail || "",
                        },
                    ],
                }),
            });

            if (res.ok) {
                setMessage("Order placed! Redirecting to your Buyer Dashboard...");
                setTimeout(() => {
                    router.push("/dashboard/buyer");
                }, 900);
            } else {
                const errData = await res.json().catch(() => ({}));
                setMessage(errData?.message || "Could not complete order.");
            }
        } catch {
            setMessage("Network error while placing order.");
        } finally {
            setBuying(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-slate-300">
                Loading product details...
            </div>
        );
    }

    if (notFound || !product) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center text-slate-100">
                <h1 className="text-2xl font-bold text-white">Product Not Found</h1>
                <p className="mt-2 text-sm text-slate-400">
                    We couldn&apos;t find the product you&apos;re looking for.
                </p>
                <Link
                    href="/explore"
                    className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                    &larr; Back to Explore
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/explore"
                    className="inline-flex items-center text-sm text-indigo-400 hover:text-indigo-300"
                >
                    &larr; Back to Explore
                </Link>

                <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-2">
                    <div className="overflow-hidden rounded-xl bg-slate-800">
                        <img
                            src={
                                product.thumbnail ||
                                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80"
                            }
                            alt={product.title}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-xs">
                                <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 font-medium text-indigo-300">
                                    {product.category || "Digital Asset"}
                                </span>
                                <span className="rounded-md bg-slate-800 px-2.5 py-1 text-slate-300">
                                    {product.fileType || "ZIP"}
                                </span>
                            </div>

                            <h1 className="mt-4 text-2xl font-bold text-white">{product.title}</h1>
                            <p className="mt-2 text-sm text-slate-400">
                                by {product.sellerName || "PixelMart Creator"}
                            </p>

                            <div className="mt-5 text-3xl font-extrabold text-emerald-400">
                                ${Number(product.price || 0).toFixed(2)}
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-slate-300">
                                {product.description || "High-quality digital product ready for download."}
                            </p>

                            <div className="mt-6 space-y-1.5 border-t border-slate-800 pt-4 text-xs text-slate-400">
                                <div>Version: {product.version || "v1.0"}</div>
                                <div>License: {product.license || "Standard Commercial License"}</div>
                            </div>
                        </div>

                        {message && (
                            <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-200">
                                {message}
                            </div>
                        )}

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                disabled={buying}
                                onClick={handleBuyNow}
                                className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
                            >
                                {buying ? "Processing..." : "Buy Now"}
                            </button>
                            <Link
                                href="/explore"
                                className="rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 hover:bg-slate-800"
                            >
                                Explore More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}