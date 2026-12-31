"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: "buyer" | "seller" | "admin";
    storeName?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const refreshUser = useCallback(async () => {
        try {
            const savedToken =
                typeof window !== "undefined" ? localStorage.getItem("token") : null;
            const savedUser =
                typeof window !== "undefined" ? localStorage.getItem("user") : null;

            if (!savedToken) {
                setUser(null);
                setToken(null);
                setLoading(false);
                return;
            }

            setToken(savedToken);

            if (savedUser) {
                try {
                    setUser(JSON.parse(savedUser));
                } catch {
                    // ignore
                }
            }

            const res = await fetch(`${apiUrl}/api/auth/me`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${savedToken}`,
                },
            });

            if (res.ok) {
                const data = await res.json();
                const freshUser = data.user || data;
                setUser(freshUser);
                localStorage.setItem("user", JSON.stringify(freshUser));
            } else if (res.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setToken(null);
                setUser(null);
            }
        } catch (error) {
            console.error("Auth check error:", error);
        } finally {
            setLoading(false);
        }
    }, [apiUrl]);

    useEffect(() => {
        refreshUser();
    }, [refreshUser]);

    const login = (newToken: string, newUser: User) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
        setLoading(false);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside an AuthProvider");
    }
    return ctx;
}