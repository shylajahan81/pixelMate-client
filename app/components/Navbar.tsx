"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarUser {
  _id?: string;
  name?: string;
  email?: string;
  role?: "buyer" | "seller" | "admin" | string;
}

interface NavbarProps {
  user?: NavbarUser | null;
  onLogout?: () => void;
}

function getDashboardPath(role?: string): string {
  if (role === "admin") return "/admin";
  if (role === "seller") return "/seller/dashboard";
  return "/dashboard/buyer";
}

export default function Navbar({ user = null, onLogout }: NavbarProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resolvedUser, setResolvedUser] = useState<NavbarUser | null>(user);

  useEffect(() => {
    setMounted(true);

    if (user) {
      setResolvedUser(user);
      return;
    }

    try {
      const rawUser =
        localStorage.getItem("user") ||
        localStorage.getItem("pixelmart_user") ||
        "";
      if (rawUser) {
        setResolvedUser(JSON.parse(rawUser));
      } else {
        setResolvedUser(null);
      }
    } catch {
      setResolvedUser(null);
    }
  }, [user, pathname]);

  const effectiveUser = user || resolvedUser;
  const isLoggedIn = mounted && Boolean(effectiveUser);
  const dashboardHref = mounted
    ? getDashboardPath(effectiveUser?.role)
    : "/dashboard/buyer";

  const handleLogoutClick = () => {
    setMobileOpen(false);
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("pixelmart_token");
      localStorage.removeItem("user");
      localStorage.removeItem("pixelmart_user");
      setResolvedUser(null);
      window.location.href = "/login";
    } catch {
      // Ignore storage errors
    }
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/seller/dashboard", label: "Become a Seller" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              P
            </span>
            <span>PixelMart</span>
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex" suppressHydrationWarning>
          {!mounted ? (
            <div className="h-9 w-36 rounded-lg bg-slate-200/70 dark:bg-slate-800/70" />
          ) : isLoggedIn ? (
            <>
              <Link
                href={dashboardHref}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogoutClick}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-2" suppressHydrationWarning>
              {!mounted ? (
                <div className="h-9 w-full rounded-lg bg-slate-200/70 dark:bg-slate-800/70" />
              ) : isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <Link
                    href={dashboardHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}