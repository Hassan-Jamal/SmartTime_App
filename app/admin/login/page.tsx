"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Watch, Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Store token
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_user", JSON.stringify(data.admin));

      toast.success("Login successful!");
      router.push("/admin");
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error instanceof Error ? error.message : "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#12121a] to-[#1a365d]/30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d69e2e]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#1a365d]/20 rounded-full blur-[150px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="p-8 rounded-3xl bg-[#1a1a24]/80 backdrop-blur-xl border border-[#2d3748] shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#d69e2e] to-[#b7791f] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#d69e2e]/20">
              <Watch className="w-10 h-10 text-[#0a0a0f]" />
            </div>
            <h1 className="text-2xl font-bold text-white font-serif">SmartTime Admin</h1>
            <p className="text-[#718096] mt-2">Sign in to manage your store</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smartwatch.store"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#12121a] border border-[#2d3748] text-white placeholder-[#718096] focus:outline-none focus:border-[#d69e2e] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#a0aec0] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-[#12121a] border border-[#2d3748] text-white placeholder-[#718096] focus:outline-none focus:border-[#d69e2e] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#718096] hover:text-[#a0aec0]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d69e2e] to-[#b7791f] text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#d69e2e]/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-8 pt-6 border-t border-[#2d3748]">
            <p className="text-center text-[#718096] text-sm">
              Default credentials:
            </p>
            <div className="mt-2 p-3 rounded-lg bg-[#12121a] border border-[#2d3748]">
              <p className="text-xs text-[#a0aec0]">
                <span className="text-[#718096]">Email:</span> admin@smartwatch.store
              </p>
              <p className="text-xs text-[#a0aec0] mt-1">
                <span className="text-[#718096]">Password:</span> admin123
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
