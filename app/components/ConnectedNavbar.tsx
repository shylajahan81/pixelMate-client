"use client";

import Navbar from "./Navbar";
import { useAuth } from "@/lib/auth-context";

export default function ConnectedNavbar() {
  const { user, logout } = useAuth();
  return <Navbar user={user as any} onLogout={logout} />;
}