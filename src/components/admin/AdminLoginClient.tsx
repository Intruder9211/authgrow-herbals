"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, AlertCircle, Loader2, ShieldCheck } from "lucide-react";

export function AdminLoginClient() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError("Please enter your admin email/username and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D2C20] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-[16px] border border-[#245A43] bg-[#FCFDF9] p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3.5 pb-6 border-b border-[#E5EAE4]">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[8px] border border-[#D6DED5] bg-white p-0.5">
            <Image
              src="/images/authgrow-logo.jpg"
              alt="Authgrow Herbals Logo"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#36945D]">
              Restricted Access
            </p>
            <h1 className="font-[family-name:var(--font-manrope)] text-[22px] font-extrabold text-[#123D2B] leading-tight">
              Authgrow Admin Portal
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[8px] border border-[#C94C4C]/40 bg-[#C94C4C]/10 p-3.5 text-[13.5px] font-medium text-[#8F2828]"
            >
              <AlertCircle className="h-4 w-4 text-[#C94C4C] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-identifier"
              className="block text-[13px] font-bold text-[#18231D] mb-1.5"
            >
              Admin Email or Username
            </label>
            <input
              id="admin-identifier"
              type="text"
              autoComplete="username"
              required
              placeholder="admin@authgrowherbals.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full rounded-[7px] border border-[#BAC8BA] bg-white px-3.5 py-2.5 text-[15px] text-[#18231D] placeholder:text-[#879188] focus:border-[#36945D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[13px] font-bold text-[#18231D] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[7px] border border-[#BAC8BA] bg-white pl-3.5 pr-11 py-2.5 text-[15px] text-[#18231D] placeholder:text-[#879188] focus:border-[#36945D] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#54645B] hover:text-[#123D2B]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#123D2B] px-5 py-3 text-[15px] font-bold text-white hover:bg-[#174B35] disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying Session...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#E5EAE4] flex items-center gap-2 text-[12.5px] text-[#54645B]">
          <ShieldCheck className="h-4 w-4 text-[#36945D] shrink-0" />
          <span>
            Protected by HTTP-only session cookies, CSRF validation, and login
            rate limiting.
          </span>
        </div>
      </div>
    </div>
  );
}
