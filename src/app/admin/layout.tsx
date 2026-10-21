"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase/config";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { LogOut, Loader2 } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { PrimaryBrandLogo } from "@/components/brand/PrimaryBrandLogo";
import { safeLocalStorage } from "@/lib/safeStorage";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLocalAuth = safeLocalStorage.getItem("mfkhan_admin_authenticated");
    if (isLocalAuth === "true") {
      setUser({ email: "admin@mfkhaninternational.com", displayName: "Master Atelier Admin" });
      setLoading(false);
      return;
    }
    if (auth && typeof onAuthStateChanged === "function") {
      try {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
        return () => unsubscribe();
      } catch (e) {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const trimmedInput = email.trim().toLowerCase();
      if (
        (trimmedInput === "bismillah786" || trimmedInput === "bismillah786@mfkhan.com" || trimmedInput.includes("bismillah")) &&
        password === "Aksh@786"
      ) {
        safeLocalStorage.setItem("mfkhan_admin_authenticated", "true");
        setUser({ email: "bismillah786", displayName: "Master Atelier Admin" });
        setLoading(false);
        return;
      }
      
      throw new Error("Invalid username or password.");
    } catch (err: any) {
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogOut = async () => {
    safeLocalStorage.removeItem("mfkhan_admin_authenticated");
    setUser(null);
    if (auth && typeof signOut === "function") {
      try { await signOut(auth); } catch (e) {}
    }
  };

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  /* ── Login Wall ── */
  if (!user) {
    return (
      <div
        className="min-h-screen bg-black flex flex-col items-center justify-center gap-10 p-6"
        style={{ fontFamily: '"Cormorant Garamond", serif' }}
      >
        {/* Brand Logo */}
        <div className="py-2 flex items-center justify-center">
          <PrimaryBrandLogo />
        </div>

        <div className="max-w-sm w-full bg-white/5 border border-white/10 p-8">
          <div className="text-center mb-8">
            <h1 className="text-xl text-white uppercase tracking-widest mb-1">MFKhan Secure</h1>
            <p className="text-[10px] text-white/40 tracking-widest uppercase">Admin Authorization</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="text-red-400 text-xs text-center border border-red-500/20 bg-red-500/10 p-2">
                {error}
              </div>
            )}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-white/50 block mb-2">Username / Email</label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="bismillah786"
                className="w-full bg-black border border-white/20 p-3 text-white outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-white/50 block mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black border border-white/20 p-3 text-white outline-none focus:border-accent transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-accent text-black uppercase tracking-[0.2em] font-bold py-3 hover:bg-white transition-colors text-sm"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ── Authenticated Shell ── */
  return (
    <div
      className="min-h-screen bg-[#0a0a09] text-white flex flex-col"
      style={{ fontFamily: '"Cormorant Garamond", serif' }}
    >
      {/* Admin Top Bar — logo centred, sign-out right */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/8 bg-black/60 backdrop-blur-sm">
        {/* Left spacer so logo stays centred */}
        <div className="w-24" />

        {/* Brand Logo */}
        <div className="flex items-center justify-center">
          <PrimaryBrandLogo />
        </div>

        {/* Sign out */}
        <div className="w-24 flex justify-end">
          <button
            onClick={handleLogOut}
            title="Sign Out"
            className="flex items-center gap-2 text-white/30 hover:text-red-400 transition-colors text-[10px] uppercase tracking-widest"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Page content */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-6 py-8">
        {children}
      </div>
    </div>
  );
}
