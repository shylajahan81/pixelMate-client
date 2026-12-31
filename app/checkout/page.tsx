"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import { Product } from "@/lib/types";

function CheckoutContent() {
  const params = useSearchParams();
  const productId = params.get("productId");
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productId || !process.env.NEXT_PUBLIC_API_URL) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`)
      .then((r) => r.json())
      .then((d) => setProduct(d.product || null))
      .catch(() => {});
  }, [productId]);

  const subtotal = product?.price ?? 0;
  const finalAmount = product?.discountPrice ?? subtotal;
  const discount = Math.max(0, subtotal - finalAmount);

  const startPayment = async () => {
    if (!product) return;
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/create-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ productId: product._id }),
      });
      const data = await res.json();
      if (data?.url) window.location.href = data.url;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["buyer", "seller", "admin"]}>
      <section className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-2xl font-bold text-slate-900">Order Summary</h1>
        <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-emerald-700">
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t pt-3 text-base font-bold">
            <span>Final Amount</span>
            <span>${finalAmount.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={!product || loading}
            onClick={startPayment}
            className="mt-4 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Redirecting..." : "Proceed to Payment"}
          </button>
        </div>
      </section>
    </ProtectedRoute>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}