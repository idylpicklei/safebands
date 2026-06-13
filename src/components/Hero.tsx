import { Play, ShieldCheck, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="gradient-hero overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="order-2 lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm ring-1 ring-brand-200/60">
            <Sparkles className="h-4 w-4 text-teal-500" aria-hidden="true" />
            Trusted by 10,000+ families
          </div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
            Peace of mind, <span className="bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">wrapped around their wrist</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            SafeBand hides powerful GPS tracking inside a fun, durable bracelet kids actually want to wear — so you always know they are safe, without the worry.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:opacity-95">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              Protect Your Child Today
            </a>
            <button type="button" className="inline-flex items-center justify-center gap-3 rounded-full border border-brand-200 bg-white/80 px-6 py-4 text-base font-semibold text-brand-700 shadow-sm transition hover:bg-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100">
                <Play className="h-4 w-4 fill-brand-600 text-brand-600" aria-hidden="true" />
              </span>
              Watch Demo
            </button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-teal-500" />No monthly fees for 1 year</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brand-500" />Free app for iOS and Android</li>
            <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-pastel-coral" />30-day money-back guarantee</li>
          </ul>
        </div>
        <div className="relative order-1 flex justify-center lg:order-2">
          <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-pastel-sky/60 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-pastel-mint/50 blur-3xl" aria-hidden="true" />
          <div className="relative w-full max-w-md">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-100 via-white to-pastel-lavender p-8 shadow-2xl shadow-brand-900/10 ring-1 ring-white/80">
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200/80 bg-white/50">
                <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-teal-400 shadow-inner">
                  <div className="h-24 w-24 rounded-full border-8 border-white/90 bg-gradient-to-br from-brand-300 to-teal-300" />
                </div>
                <p className="text-sm font-medium text-brand-600">Product Image</p>
                <p className="mt-1 text-xs text-slate-400">SafeBand wearable preview</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl glass-card px-4 py-3 shadow-lg">
              <p className="text-xs font-medium text-slate-500">Live location</p>
              <p className="text-sm font-bold text-brand-700">Max - At school</p>
            </div>
            <div className="absolute -right-4 top-8 rounded-2xl bg-pastel-peach/90 px-4 py-3 shadow-lg">
              <p className="text-xs font-medium text-amber-800">Battery</p>
              <p className="text-sm font-bold text-amber-900">7 days remaining</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}