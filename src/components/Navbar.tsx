"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Shield, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#geo-fencing", label: "Geo-Fencing" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => setIsLoggedIn(!!user));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100/80 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand shadow-md shadow-brand-500/20">
            <Shield className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-brand-800">SafeBand</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#pricing" className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700">Order Now</a>
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">Dashboard</Link>
              <button type="button" onClick={handleLogout} className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">Log Out</button>
            </>
          ) : (
            <Link href="/login" className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">Login / Sign Up</Link>
          )}
        </div>

        <button type="button" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-brand-100 bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block text-sm font-medium text-slate-600" onClick={() => setMobileOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a href="#pricing" className="rounded-full bg-brand-600 px-5 py-2.5 text-center text-sm font-semibold text-white" onClick={() => setMobileOpen(false)}>Order Now</a>
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="rounded-full border border-brand-200 px-5 py-2.5 text-center text-sm font-semibold text-brand-700" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <button type="button" onClick={() => { handleLogout(); setMobileOpen(false); }} className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700">Log Out</button>
              </>
            ) : (
              <Link href="/login" className="rounded-full border border-brand-200 px-5 py-2.5 text-center text-sm font-semibold text-brand-700" onClick={() => setMobileOpen(false)}>Login / Sign Up</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}