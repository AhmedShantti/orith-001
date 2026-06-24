"use client";
import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Emblem from "@/components/Emblem";
import { useLang } from "@/context/LanguageContext";

const copy = {
  en: {
    eyebrow: "Administration",
    heading: "Admin Sign In",
    sub: "Enter your credentials to access the ORITH dashboard.",
    username: "Username",
    password: "Password",
    submit: "Sign In",
    submitting: "Signing in…",
    error: "Invalid username or password.",
  },
  ar: {
    eyebrow: "الإدارة",
    heading: "تسجيل دخول المسؤول",
    sub: "أدخل بياناتك للوصول إلى لوحة تحكم أوريث.",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    submit: "تسجيل الدخول",
    submitting: "جارٍ تسجيل الدخول…",
    error: "اسم المستخدم أو كلمة المرور غير صحيحة.",
  },
};

const inputCls =
  "w-full bg-transparent border border-obsidian/15 rounded-lg px-4 py-3 text-sm font-body text-obsidian placeholder-obsidian/30 focus:outline-none focus:border-crimson transition-colors";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <AdminLoginInner />
    </Suspense>
  );
}

function AdminLoginInner() {
  const { lang, dir } = useLang();
  const c = copy[lang];
  const router = useRouter();
  const params = useSearchParams();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        setError(c.error);
        return;
      }
      const from = params.get("from") || "/dashboard";
      router.replace(from);
      router.refresh();
    } catch {
      setError(c.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-ivory flex items-center justify-center px-4"
      dir={dir}
    >
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-10">
          <Emblem size={40} className="text-crimson mb-6" />
          <p className="eyebrow text-crimson mb-3">{c.eyebrow}</p>
          <h1
            className="display text-3xl sm:text-4xl text-obsidian mb-3"
            style={{ fontWeight: 600 }}
          >
            {c.heading}
          </h1>
          <p className="font-body text-sm text-obsidian/50 leading-relaxed">
            {c.sub}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <label className="block">
            <span className="eyebrow text-[10px] text-obsidian/50 mb-2 block">
              {c.username}
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className="eyebrow text-[10px] text-obsidian/50 mb-2 block">
              {c.password}
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className={inputCls}
            />
          </label>

          {error && (
            <p className="eyebrow text-[10px] text-crimson tracking-widest">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-crimson w-full text-[10px] mt-2 rounded-full hover:shadow-luxury transition-shadow disabled:opacity-50"
          >
            {submitting ? c.submitting : c.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
