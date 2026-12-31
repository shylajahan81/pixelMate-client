import Link from "next/link";

export default function BecomeASellerPage() {
  return (
    <div className="min-h-screen bg-[#07080c] py-16 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400">
          Creator Program
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white">
          Sell Your Digital Products on PixelMart
        </h1>
        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Keep 90% of every sale with instant payouts, built-in license protection, and a global buyer audience.
        </p>

        <div className="mt-10 grid gap-5 text-left sm:grid-cols-3">
          {[
            ["90% Revenue Share", "Transparent 10% platform fee with zero hidden charges."],
            ["Upload in Minutes", "Support for FIG, ZIP, PDF, templates, and source code."],
            ["Verified Buyers", "Secure checkout and automatic download delivery."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-[#11131a] p-5">
              <h3 className="font-bold text-white">{title}</h3>
              <p className="mt-2 text-xs text-slate-400">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/seller/dashboard"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Open Seller Dashboard
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}