"use client";

import { Loader2, Shield } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/dashboard";

  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!supabaseConfigured) {
      setError("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_ANON_KEY to .env and restart the server.");
      setLoading(false);
      return;
    }
    const supabase = createClient();

    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) throw signUpError;
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-brand">
          <Shield className="h-5 w-5 text-white" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-brand-900">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="text-sm text-slate-500">Manage your family SafeBands</p>
        </div>
      </div>

      <div className="mb-6 flex rounded-lg bg-brand-50 p-1">
        <button type="button" onClick={() => setMode("login")} className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${mode === "login" ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-brand-600"}`}>Log In</button>
        <button type="button" onClick={() => setMode("signup")} className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${mode === "signup" ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-brand-600"}`}>Sign Up</button>
      </div>


      {!supabaseConfigured && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
          Add <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your <code className="rounded bg-amber-100 px-1">.env</code> file (Supabase Dashboard → Settings → API) then restart the dev server.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
          <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" placeholder="********" />
        </div>
        {error && <p className="rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-600" role="alert">{error}</p>}
        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full gradient-brand py-3 text-sm font-semibold text-white disabled:opacity-60">
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {mode === "login" ? "Log In" : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        <Link href="/" className="font-medium text-brand-600 hover:text-brand-700">Back to home</Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="gradient-hero flex min-h-screen items-center justify-center px-4 py-12">
      <Suspense fallback={<div className="text-brand-700">Loading...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}