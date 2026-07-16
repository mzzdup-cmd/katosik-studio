"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import { signInWithEmail } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/crm");
    }
  }, [loading, user, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await signInWithEmail(email.trim(), password);
      router.replace("/crm");
    } catch {
      setError("Неверный email или пароль");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFFFF] text-sm text-[#505050]">
        Загрузка...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFFFFF] px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-[#E5E5E5] p-6"
      >
        <h1 className="text-lg font-medium text-[#111111]">KATOSIK OS</h1>
        <p className="mt-1 text-sm text-[#505050]">Вход в CRM</p>

        <div className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm text-[#111111]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full border border-[#E5E5E5] px-3 py-2 text-sm text-[#111111]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm text-[#111111]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full border border-[#E5E5E5] px-3 py-2 text-sm text-[#111111]"
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-[#CC0000]">{error}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full border border-[#111111] bg-[#111111] px-3 py-2 text-sm text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Вход..." : "Войти"}
        </button>
      </form>
    </div>
  );
}
