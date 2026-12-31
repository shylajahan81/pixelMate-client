"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";

interface OrderRow {
    _id: string;
    productName?: string;
    totalAmount: number;
    paymentStatus: string;
    orderStatus: string;
    createdAt?: string;
}

export default function BuyerDashboardPage() {
    const [orders, setOrders] = useState<OrderRow[]>([]);
    const [reviewsCount, setReviewsCount] = useState(0);

    useEffect(() => {
        const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (!token) return;

        fetch(`${base}/api/orders/my`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => {
                if (!d) return;
                setOrders(d.orders || []);
            })
            .catch(() => { });
    }, []);

    const totalSpent = orders
        .filter((o) => o.paymentStatus === "paid")
        .reduce((acc, o) => acc + (o.totalAmount || 0), 0);

    return (
        <ProtectedRoute allowedRoles={["buyer"]}>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-slate-900">Buyer Dashboard</h1>
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs text-slate-500">Total Purchases</p>
                        <p className="mt-1 text-2xl font-bold">{orders.length}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs text-slate-500">Total Spent</p>
                        <p className="mt-1 text-2xl font-bold">${totalSpent.toFixed(2)}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs text-slate-500">My Reviews</p>
                        <p className="mt-1 text-2xl font-bold">{reviewsCount}</p>
                    </div>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                            <tr>
                                <th className="px-4 py-3">Order ID</th>
                                <th className="px-4 py-3">Amount</th>
                                <th className="px-4 py-3">Payment</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((o) => (
                                <tr key={o._id}>
                                    <td className="px-4 py-3 font-mono text-xs">{o._id}</td>
                                    <td className="px-4 py-3">${o.totalAmount}</td>
                                    <td className="px-4 py-3">{o.paymentStatus}</td>
                                    <td className="px-4 py-3">{o.orderStatus}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ProtectedRoute>
    );
}