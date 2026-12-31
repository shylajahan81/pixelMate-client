"use client";

import { useState, FormEvent } from "react";
import { demoProducts, DemoProduct } from "@/lib/demoProducts";

export default function SellerDashboardPage() {
    const [products, setProducts] = useState<DemoProduct[]>(demoProducts.slice(0, 3));
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("UI Kits");
    const [fileType, setFileType] = useState<"ZIP" | "FIG" | "PDF">("FIG");
    const [description, setDescription] = useState("");

    const handleAddProduct = (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !price) return;

        const newItem: DemoProduct = {
            _id: `seller-${Date.now()}`,
            title: title.trim(),
            price: Number(price),
            category,
            fileType,
            thumbnail:
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
            rating: 5.0,
            reviewCount: 0,
            sellerName: "Your Store",
            description: description.trim() || "Digital asset ready for download.",
            version: "v1.0",
            license: "Standard Commercial License",
        };

        setProducts([newItem, ...products]);
        setTitle("");
        setPrice("");
        setDescription("");
    };

    return (
        <div className="min-h-screen bg-[#07080c] py-10 text-slate-100">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="border-b border-slate-800 pb-6">
                    <h1 className="text-3xl font-extrabold text-white">Seller Dashboard</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Upload new digital products and track your earnings (90% net payout).
                    </p>
                </div>

                <form
                    onSubmit={handleAddProduct}
                    className="mt-8 rounded-2xl border border-slate-800 bg-[#11131a] p-6"
                >
                    <h2 className="text-lg font-bold text-white">Add New Product</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Product Title"
                            className="rounded-xl border border-slate-700 bg-[#07080c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                        />
                        <input
                            type="number"
                            required
                            min="1"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Price ($)"
                            className="rounded-xl border border-slate-700 bg-[#07080c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                        />
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="rounded-xl border border-slate-700 bg-[#07080c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                        >
                            <option>UI Kits</option>
                            <option>Website Templates</option>
                            <option>Source Code</option>
                            <option>Illustrations</option>
                        </select>
                        <select
                            value={fileType}
                            onChange={(e) => setFileType(e.target.value as "ZIP" | "FIG" | "PDF")}
                            className="rounded-xl border border-slate-700 bg-[#07080c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                        >
                            <option value="FIG">FIG</option>
                            <option value="ZIP">ZIP</option>
                            <option value="PDF">PDF</option>
                        </select>
                    </div>

                    <textarea
                        rows={2}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Short product description..."
                        className="mt-4 w-full rounded-xl border border-slate-700 bg-[#07080c] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                    />

                    <button
                        type="submit"
                        className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
                    >
                        + Publish Product
                    </button>
                </form>

                <h2 className="mt-10 text-xl font-bold text-white">Your Products ({products.length})</h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((item) => (
                        <div
                            key={item._id}
                            className="overflow-hidden rounded-2xl border border-slate-800 bg-[#11131a]"
                        >
                            <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="h-40 w-full object-cover"
                            />
                            <div className="p-4">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-semibold text-indigo-400">{item.category}</span>
                                    <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                                        {item.fileType}
                                    </span>
                                </div>
                                <h3 className="mt-2 font-bold text-white">{item.title}</h3>
                                <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-3">
                                    <span className="text-lg font-extrabold text-white">${item.price}</span>
                                    <button
                                        type="button"
                                        onClick={() => setProducts(products.filter((p) => p._id !== item._id))}
                                        className="text-xs font-semibold text-rose-400 hover:text-rose-300"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}