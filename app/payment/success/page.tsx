"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [status, setStatus] = useState("Verifying payment...");

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_URL;
    if (!base || !sessionId) {
      setStatus("Payment completed.");
      return;
    }
    fetch(`${base}/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`, {
      credentials: "include",
    })
      .then((r) => r.json())
      .then((d) => setStatus(d?.message || "Payment verified successfully."))
      .catch(() => setStatus("Could not verify payment right now."));
  }, [sessionId]);

  return (
    <section className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-emerald-700">Payment Successful</h1>
      <p className="mt-3 text-sm text-slate-700">{status}</p>
      <Link
        href="/dashboard/buyer"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white"
      >
        Go to Dashboard
      </Link>
    </section>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}