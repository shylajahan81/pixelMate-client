import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold">
              P
            </span>
            <span className="text-lg font-bold">PixelMart</span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            Multi-vendor digital product marketplace for UI kits, templates, source code,
            and creative assets.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Marketplace
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/explore" className="hover:text-white">Explore Products</Link></li>
            <li><Link href="/become-a-seller" className="hover:text-white">Become a Seller</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Legal &amp; Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Connect
          </h3>
          <p className="text-sm text-slate-400">support@pixelmart.io</p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PixelMart on X"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-white hover:bg-indigo-600"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
        © 2026 PixelMart. All rights reserved.
      </div>
    </footer>
  );
}