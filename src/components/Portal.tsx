import { LayoutDashboard, LogIn } from "lucide-react";
import Link from "next/link";

export function Portal() {
  return (
    <section id="portal" className="bg-gradient-to-b from-white to-brand-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Parent Portal</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Your family command center</h2>
          <p className="mt-4 text-lg text-slate-600">Log in to track locations, manage Safe Zones, and monitor every SafeBand in your household.</p>
        </div>
        <div className="mt-12">
          <div className="mx-auto max-w-lg rounded-2xl border border-brand-100 bg-white p-10 text-center shadow-lg shadow-brand-900/5">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100">
              <LayoutDashboard className="h-8 w-8 text-brand-600" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-bold text-brand-900">Sign in to your dashboard</h3>
            <p className="mt-2 text-slate-600">Access real-time maps, manage bands, and configure Safe Zones for your family.</p>
            <Link href="/login" className="mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95">
              <LogIn className="h-4 w-4" aria-hidden="true" />Login / Sign Up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}