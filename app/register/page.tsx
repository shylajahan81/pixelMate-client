"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";

function validatePassword(pw: string): string | null {
    if (pw.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(pw)) return "Password must contain at least one uppercase letter.";
    if (!/[a-z]/.test(pw)) return "Password must contain at least one lowercase letter.";
    return null;
}

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");
    const [password, setPassword] = useState("");
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleImgbb = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
        if (!key) {
            setError("imgbb API key missing. Paste a direct image link instead.");
            return;
        }
        setUploading(true);
        setError("");
        try {
            const fd = new FormData();
            fd.append("image", file);
            const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
                method: "POST",
                body: fd,
            });
            const data = await res.json();
            if (data?.success && data?.data?.display_url) {
                setImage(data.data.display_url);
            } else {
                setError("Image upload failed.");
            }
        } catch {
            setError("Could not upload image.");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const pwErr = validatePassword(password);
        if (pwErr) {
            setError(pwErr);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim().toLowerCase(),
                    password,
                    image: image.trim() || undefined,
                    role: "buyer",
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data?.message || "Registration failed.");
                return;
            }
            setSuccess("Account created with Buyer role! Redirecting to login...");
            setTimeout(() => router.push("/login"), 1200);
        } catch {
            setError("Network error while registering.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h1 className="text-2xl font-bold text-slate-900">Register on PixelMart</h1>
                {error && (
                    <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
                        {success}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <input
                        type="url"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="Profile Photo URL (optional)"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImgbb}
                        className="block w-full text-xs text-slate-600"
                    />
                    {uploading && <p className="text-xs text-indigo-600">Uploading...</p>}
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password (6+ chars, 1 uppercase, 1 lowercase)"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <button
                        type="submit"
                        disabled={loading || uploading}
                        className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {loading ? "Registering..." : "Create Buyer Account"}
                    </button>
                </form>
                <p className="mt-5 text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-indigo-600 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </section>
    );
}