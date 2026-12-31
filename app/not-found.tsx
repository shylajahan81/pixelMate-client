import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl font-extrabold text-indigo-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Page Not Found</h1>
      <Link href="/" className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm text-white">
        Back to Home
      </Link>
    </section>
  );
}