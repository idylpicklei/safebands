import { Bell, MapPin, Shield } from "lucide-react";

export function GeoFencing() {
  return (
    <section id="geo-fencing" className="bg-gradient-to-b from-brand-50 to-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Safe Zones</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Draw boundaries. Get instant alerts.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Create virtual geo-fences around places that matter — home, school, the park, grandma&apos;s house. SafeBand sends push notifications the moment your child enters or leaves a Safe Zone.
            </p>
            <ul className="mt-8 space-y-4">
              {["Custom radius zones on an interactive map", "Instant enter/leave push notifications", "Unlimited Safe Zones on every plan", "Share access with co-parents and caregivers"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100">
                    <Shield className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 to-brand-100 p-1 shadow-2xl shadow-brand-900/10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-[#e8f4f8]">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#b8d4e3 1px, transparent 1px), linear-gradient(90deg, #b8d4e3 1px, transparent 1px)", backgroundSize: "40px 40px" }} aria-hidden="true" />
                <div className="absolute left-[15%] top-[20%] h-16 w-24 rounded-lg bg-white/80 shadow-sm" aria-hidden="true" />
                <div className="absolute right-[20%] top-[35%] h-20 w-28 rounded-lg bg-white/80 shadow-sm" aria-hidden="true" />
                <div className="absolute bottom-[25%] left-[30%] h-14 w-20 rounded-lg bg-white/80 shadow-sm" aria-hidden="true" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="h-48 w-48 rounded-full border-4 border-dashed border-teal-400/80 bg-teal-400/15" aria-hidden="true" />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 shadow-lg shadow-teal-500/40">
                          <MapPin className="h-5 w-5 text-white" aria-hidden="true" />
                        </div>
                        <span className="mt-1 rounded-full bg-white px-3 py-0.5 text-xs font-bold text-teal-700 shadow">School Safe Zone</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-3 py-2 text-xs font-medium text-slate-600 shadow">Lincoln Elementary</div>
              </div>
            </div>
            <div className="absolute -right-2 top-8 z-10 w-64 sm:-right-6 sm:w-72">
              <div className="rounded-2xl bg-white p-4 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-100">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100">
                    <Bell className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">SafeBand</p>
                    <p className="text-xs text-slate-500">Just now</p>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold text-brand-900">Notification: Lily arrived safely at School</p>
                <p className="mt-1 text-xs text-slate-500">Entered Safe Zone - Lincoln Elementary</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}