import Link from "next/link";
import { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount =
    typeof product.discountPrice === "number" && product.discountPrice < product.price;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
          {product.thumbnail && (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="font-semibold text-indigo-600">{product.category}</span>
          <span className="text-amber-600">★ {(product.averageRating ?? 0).toFixed(1)}</span>
        </div>
        <h3 className="mt-1 line-clamp-1 text-base font-bold text-slate-900">
          {product.name}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">By {product.sellerName || "Creator"}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-slate-900">
            ${hasDiscount ? product.discountPrice : product.price}
          </span>
          {hasDiscount && (
            <span className="text-xs text-slate-400 line-through">${product.price}</span>
          )}
        </div>
        <Link
          href={`/products/${product._id}`}
          className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-600"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}