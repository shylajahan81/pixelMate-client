import Link from "next/link";

export default function PaymentFailedPage() {
  return (
    <section className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
      <p className="mt-2 text-sm text-slate-600">
        Your payment could not be completed. No funds were captured.
      </p>
      <Link
        href="/explore"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Back to Explore
      </Link>
    </section>
  );
}