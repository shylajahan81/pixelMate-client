"use client";

import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Contact PixelMart</h1>
      {sent && (
        <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          Message received. Our team will respond shortly.
        </p>
      )}
      <form
        onSubmit={onSubmit}
        className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <input
          required
          placeholder="Your Name"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
        />
        <input
          required
          type="email"
          placeholder="Your Email"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
        />
        <textarea
          required
          rows={4}
          placeholder="Message"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
        />
        <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
          Send Message
        </button>
      </form>
    </section>
  );
}