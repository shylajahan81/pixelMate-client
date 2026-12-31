"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DemoProduct, demoProducts } from "@/lib/demoProducts";

export default function BuyerDashboardPage() {
    const [purchasedItems, setPurchasedItems] = useState<DemoProduct[]>([]);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("purchasedItems");
            if (saved) {
                setPurchasedItems(JSON.parse(saved));
            } else {
                setPurchasedItems(demoProducts.slice(0, 1));
            }
        } catch {
            setPurchasedItems(demoProducts.slice(0, 1));
        }
    }, []);

    return (
        <div className="min-h-screen bg-[#07080c] py-10 text-slate-100">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white">Buyer Dashboard</h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage your purchased digital assets and instant downloads.
                        </p>
                    </div>
                    <Link
                        href="/explore"
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                    >
                        Explore More →
                    </Link>
                </div>

                {/* Summary Cards */}
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-800 bg-[#11131a] p-5">
                        <p className="text-xs font-semibold uppercase text-slate-400">
                            Purchased Assets
                        </p>
                        <p className="mt-2 text-3xl font-extrabold text-white">
                            {purchasedItems.length}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-[#11131a] p-5">
                        <p className="text-xs font-semibold uppercase text-slate-400">
                            Total Spent
                        </p>
                        <p className="mt-2 text-3xl font-extrabold text-white">
                            {`$${purchasedItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}`}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-[#11131a] p-5">
                        <p className="text-xs font-semibold uppercase text-slate-400">
                            Account Status
                        </p>
                        <p className="mt-2 text-xl font-bold text-emerald-400">
                            Active Buyer
                        </p>
                    </div>
                </div>

                {/* Purchased List */}
                <h2 className="mt-10 text-xl font-bold text-white">Your Downloads</h2>
                <div className="mt-4 space-y-4">
                    {purchasedItems.map((item) => (
                        <div
                            key={item._id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#11131a] p-4"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="h-16 w-24 rounded-xl object-cover"
                                />
                                <div>
                                    <span className="text-xs font-semibold text-indigo-400">
                                        {item.category}
                                    </span>
                                    <h3 className="font-bold text-white">{item.title}</h3>
                                    <p className="text-xs text-slate-400">
                                        {`Format: ${item.fileType} • Version: ${item.version} • $${item.price}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Link
                                    href={`/products/${item._id}`}
                                    className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                                >
                                    Details
                                </Link>
                                <button
                                    type="button"
                                    onClick={() =>
                                        alert(`Downloading ${item.title} (${item.fileType})...`)
                                    }
                                    className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                                >
                                    Download ↓
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}