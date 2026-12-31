"use client";

import { FormEvent, useEffect, useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "@/lib/auth-context";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setPhone((user as any).phone || "");
setBio((user as any).bio || "");
setImage((user as any).image || "");
  }, [user]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/profile`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, phone, bio, image }),
    });
    const data = await res.json();
    if (res.ok) {
      await refreshUser();
      setMsg("Profile updated.");
    } else {
      setMsg(data?.message || "Update failed.");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["admin", "seller", "buyer"]}>
      <section className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-1 text-xs text-slate-500">
          Email: {user?.email} • Role: {user?.role} (read-only)
        </p>
        {msg && <p className="mt-3 text-sm text-indigo-600">{msg}</p>}
        <form
          onSubmit={handleSave}
          className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Profile Image URL"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Bio"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
            Save Changes
          </button>
        </form>
      </section>
    </ProtectedRoute>
  );
}