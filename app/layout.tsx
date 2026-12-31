import { Suspense } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "../lib/auth-context";
import ConnectedNavbar from "./components/ConnectedNavbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "PixelMart — Digital Product Marketplace",
  description:
    "Discover and purchase website templates, UI kits, source code...",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <AuthProvider>
          <Suspense fallback={null}>
            <ConnectedNavbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}