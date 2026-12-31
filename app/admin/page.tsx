"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type TabKey = "overview" | "users" | "sellers" | "products" | "orders" | "reviews";

interface AuthUser {
  _id?: string;
  name?: string;
  email?: string;
  role?: "buyer" | "seller" | "admin";
}

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  storeName?: string;
  sellerStatus?: "none" | "pending" | "approved" | "rejected";
  isBlocked?: boolean;
}

interface AdminProduct {
  _id: string;
  title: string;
  price: number;
  category: string;
  fileType: string;
  sellerName?: string;
  status?: "pending" | "approved" | "rejected";
  rejectionReason?: string;
}

interface AdminOrder {
  _id: string;
  totalAmount: number;
  platformFee: number;
  sellerNet: number;
  status: string;
  createdAt?: string;
  items?: { title: string; price: number }[];
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<TabKey>("products");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [fetching, setFetching] = useState(false);

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  // Read saved token & user from localStorage without ever redirecting to /dashboard/buyer
  useEffect(() => {
    try {
      const savedToken =
        localStorage.getItem("token") ||
        localStorage.getItem("pixelmart_token") ||
        "";
      const rawUser =
        localStorage.getItem("user") ||
        localStorage.getItem("pixelmart_user") ||
        "";
      setToken(savedToken);
      if (rawUser) {
        const parsed = JSON.parse(rawUser);
        setUser(parsed);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("pixelmart_token");
    localStorage.removeItem("user");
    localStorage.removeItem("pixelmart_user");
    setToken("");
    setUser(null);
  }, []);

  const loadAdminData = useCallback(async () => {
    setFetching(true);
    try {
      const headers: HeadersInit = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      const [prodRes, usersRes, ordersRes] = await Promise.all([
        fetch(`${apiUrl}/api/products`, { headers }),
        fetch(`${apiUrl}/api/admin/users`, { headers }),
        fetch(`${apiUrl}/api/admin/orders`, { headers }),
      ]);

      if (prodRes.ok) {
        const pData = await prodRes.json();
        setProducts(Array.isArray(pData) ? pData : pData.products || []);
      }
      if (usersRes.ok) {
        const uData = await usersRes.json();
        setUsers(Array.isArray(uData) ? uData : uData.users || []);
      }
      if (ordersRes.ok) {
        const oData = await ordersRes.json();
        setOrders(Array.isArray(oData) ? oData : oData.orders || []);
      }
    } catch (err) {
      console.error("Admin fetch error:", err);
    } finally {
      setFetching(false);
    }
  }, [apiUrl, token]);

  // Verify user session & load data — NEVER redirect away from /admin
  useEffect(() => {
    if (loading) return;

    let cancelled = false;

    const verifyAndLoad = async () => {
      try {
        if (token) {
          const res = await fetch(`${apiUrl}/api/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          if (res.ok && !cancelled) {
            const data = await res.json();
            const serverUser: AuthUser | null = data?.user || null;
            if (serverUser) {
              setUser(serverUser);
              localStorage.setItem("user", JSON.stringify(serverUser));
            }
          }
        }
      } catch {
        // Ignore network/auth check errors so the dashboard stays open
      } finally {
        if (!cancelled) {
          await loadAdminData();
        }
      }
    };

    verifyAndLoad();

    return () => {
      cancelled = true;
    };
  }, [loading, token, apiUrl, loadAdminData]);

  const handleProductStatus = async (
    productId: string,
    status: "approved" | "rejected",
    reason = ""
  ) => {
    try {
      const res = await fetch(`${apiUrl}/api/admin/products/${productId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status, rejectionReason: reason }),
      });

      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) =>
            p._id === productId
              ? { ...p, status, rejectionReason: reason || "" }
              : p
          )
        );
        setStatusMsg(`Product marked as ${status}.`);
      } else {
        setStatusMsg("Could not update product status on server.");
      }
    } catch {
      setStatusMsg("Network error updating product status.");
    }
  };

  const handleToggleUserBlock = async (userId: string, nextBlocked: boolean) => {
    try {
      const res = await fetch(`${apiUrl}/api/admin/users/${userId}/block`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ isBlocked: nextBlocked }),
      });

      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isBlocked: nextBlocked } : u))
        );
        setStatusMsg(nextBlocked ? "User blocked." : "User unblocked.");
      } else {
        setStatusMsg("Could not update user block status.");
      }
    } catch {
      setStatusMsg("Network error updating user status.");
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      const res = await fetch(`${apiUrl}/api/products/${productId}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== productId));
        setStatusMsg("Product deleted.");
      }
    } catch {
      setStatusMsg("Failed to delete product.");
    }
  };

  const handleSellerDecision = async (
    userId: string,
    decision: "approved" | "rejected"
  ) => {
    try {
      const res = await fetch(`${apiUrl}/api/admin/sellers/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          sellerStatus: decision,
          role: decision === "approved" ? "seller" : "buyer",
        }),
      });
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u._id === userId
              ? {
                  ...u,
                  sellerStatus: decision,
                  role: decision === "approved" ? "seller" : u.role,
                }
              : u
          )
        );
        setStatusMsg(`Seller application ${decision}.`);
      }
    } catch {
      setStatusMsg("Failed to update seller status.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        Loading Admin Dashboard...
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const platformFeeTotal = orders.reduce((sum, o) => sum + (o.platformFee || 0), 0);
  const sellerApplications = users.filter((u) => u.sellerStatus === "pending");

  const menuItems: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "users", label: "Users" },
    { key: "sellers", label: "Seller Applications" },
    { key: "products", label: "Products" },
    { key: "orders", label: "Orders & Payments" },
    { key: "reviews", label: "Reviews" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/"
            className="rounded-lg bg-indigo-600 px-2.5 py-1 font-bold text-white"
          >
            PixelMart
          </Link>
          <span className="text-slate-500">Admin Dashboard</span>
          <span className="text-slate-600">&gt;</span>
          <span className="font-medium capitalize text-slate-200">
            {menuItems.find((m) => m.key === activeTab)?.label}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <div className="text-xs font-semibold text-white">
              {user?.name || "admin"}
            </div>
            <div className="text-[11px] text-slate-400">Admin Account</div>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[260px_1fr]">
        <aside className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-800/70 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
                A
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">
                  {user?.name || "admin"}
                </div>
                <div className="truncate text-xs text-slate-400">
                  {user?.email || "admin@gmail.com"}
                </div>
              </div>
            </div>

            <span className="mt-3 inline-block rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-indigo-300">
              ADMIN ACCOUNT
            </span>

            <p className="mt-6 px-2 text-[11px] font-semibold tracking-wider text-slate-500">
              ADMIN DASHBOARD MENU
            </p>

            <nav className="mt-2 space-y-1">
              {menuItems.map((item) => {
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveTab(item.key)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                      active
                        ? "bg-indigo-600 text-white shadow"
                        : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span>&rsaquo;</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="text-xs font-semibold text-white">Welcome Back!</div>
            <p className="mt-1 text-xs text-slate-400">
              Manage your account and activities from here.
            </p>
          </div>
        </aside>

        <main className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          {statusMsg && (
            <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
              {statusMsg}
            </div>
          )}

          {activeTab === "overview" && (
            <div>
              <h1 className="text-xl font-bold text-white">Admin Overview</h1>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-xs text-slate-400">Total Products</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    {products.length}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-xs text-slate-400">Gross Orders</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    ${totalRevenue.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="text-xs text-slate-400">Platform Fee (10%)</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-400">
                    ${platformFeeTotal.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div>
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold text-white">Product Moderation</h1>
                <button
                  type="button"
                  onClick={loadAdminData}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                >
                  {fetching ? "Refreshing..." : "Refresh"}
                </button>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 text-xs text-slate-400">
                    <tr>
                      <th className="py-3 pr-4">Title</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Price</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td className="py-3 pr-4 font-medium text-white">
                          {p.title}
                        </td>
                        <td className="py-3 pr-4 text-slate-300">{p.category}</td>
                        <td className="py-3 pr-4 text-slate-200">${p.price}</td>
                        <td className="py-3 pr-4">
                          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs capitalize text-indigo-300">
                            {p.status || "approved"}
                          </span>
                        </td>
                        <td className="space-x-2 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleProductStatus(p._id, "approved")}
                            className="rounded-md bg-emerald-600/20 px-2.5 py-1 text-xs text-emerald-300 hover:bg-emerald-600/30"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRejectTargetId(p._id);
                              setRejectionReason(p.rejectionReason || "");
                              setRejectModalOpen(true);
                            }}
                            className="rounded-md bg-amber-600/20 px-2.5 py-1 text-xs text-amber-300 hover:bg-amber-600/30"
                          >
                            Reject
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p._id)}
                            className="rounded-md bg-rose-600/20 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-600/30"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-400">
                          No products found yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div>
              <h1 className="text-xl font-bold text-white">Users</h1>
              <div className="mt-4 space-y-2">
                {users.map((u) => (
                  <div
                    key={u._id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-medium text-white">{u.name}</div>
                      <div className="text-xs text-slate-400">{u.email}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs uppercase text-indigo-300">
                        {u.role}
                      </span>
                      {u.role !== "admin" && (
                        <button
                          type="button"
                          onClick={() => handleToggleUserBlock(u._id, !u.isBlocked)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            u.isBlocked
                              ? "bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30"
                              : "bg-rose-600/20 text-rose-300 hover:bg-rose-600/30"
                          }`}
                        >
                          {u.isBlocked ? "Unblock" : "Block"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {users.length === 0 && (
                  <p className="text-sm text-slate-400">
                    Connect `/api/admin/users` on the server to list users.
                  </p>
                )}
              </div>
            </div>
          )}

          {activeTab === "sellers" && (
            <div>
              <h1 className="text-xl font-bold text-white">Seller Applications</h1>
              <div className="mt-4 space-y-3">
                {sellerApplications.map((u) => (
                  <div
                    key={u._id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4"
                  >
                    <div>
                      <div className="font-semibold text-white">
                        {u.storeName || u.name}
                      </div>
                      <div className="text-xs text-slate-400">{u.email}</div>
                    </div>
                    <div className="space-x-2">
                      <button
                        type="button"
                        onClick={() => handleSellerDecision(u._id, "approved")}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSellerDecision(u._id, "rejected")}
                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
                {sellerApplications.length === 0 && (
                  <p className="text-sm text-slate-400">
                    No pending seller applications.
                  </p>
                )}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              <h1 className="text-xl font-bold text-white">Orders &amp; Payments</h1>
              <div className="mt-4 space-y-2">
                {orders.map((o) => (
                  <div
                    key={o._id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-medium text-white">Order #{o._id.slice(-6)}</div>
                      <div className="text-xs text-slate-400">
                        Fee: ${o.platformFee} • Seller Net: ${o.sellerNet}
                      </div>
                    </div>
                    <div className="font-semibold text-emerald-400">
                      ${o.totalAmount}
                    </div>
                  </div>
                ))}
                {orders.length === 0 && (
                  <p className="text-sm text-slate-400">No orders recorded yet.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <h1 className="text-xl font-bold text-white">Reviews</h1>
              <p className="mt-2 text-sm text-slate-400">
                Moderation queue for buyer ratings and feedback.
              </p>
            </div>
          )}
        </main>
      </div>

      {rejectModalOpen && rejectTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-bold text-white">Rejection Reason</h2>
            <p className="mt-1 text-xs text-slate-400">
              Provide a short reason so the seller knows what to fix.
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g., Missing preview assets or incomplete license info"
              className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white outline-none focus:border-indigo-500"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setRejectModalOpen(false);
                  setRejectTargetId(null);
                  setRejectionReason("");
                }}
                className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await handleProductStatus(rejectTargetId, "rejected", rejectionReason.trim());
                  setRejectModalOpen(false);
                  setRejectTargetId(null);
                  setRejectionReason("");
                }}
                className="rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-500"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}