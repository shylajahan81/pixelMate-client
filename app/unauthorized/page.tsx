import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="text-4xl font-extrabold text-amber-600">403</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Unauthorized</h1>
      <p className="mt-1 text-sm text-slate-600">
        You do not have permission to access this route.
      </p>
      <Link href="/" className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm text-white">
        Go Home
      </Link>
    </section>
  );
}