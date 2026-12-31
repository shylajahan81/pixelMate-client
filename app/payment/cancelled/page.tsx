import Link from "next/link";

export default function PaymentCancelledPage() {
  return (
    <section className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-amber-600">Payment Cancelled</h1>
      <p className="mt-2 text-sm text-slate-600">
        You cancelled the checkout process. You can try again anytime.
      </p>
      <Link
        href="/explore"
        className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-600"
      >
        Browse Products
      </Link>
    </section>
  );
}