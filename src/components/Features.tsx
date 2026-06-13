import { BatteryFull, MapPin, Shield, Siren } from "lucide-react";

const features = [
  { icon: MapPin, title: "Real-Time Tracking", description: "High-accuracy GPS with zero lag. See your child's location updated live on your phone, anywhere in the world.", accent: "from-brand-500 to-brand-600", bg: "bg-pastel-sky/40" },
  { icon: Shield, title: "Kid-Proof Durability", description: "Waterproof, shockproof, and made from hypoallergenic materials. Built to survive playgrounds, pools, and adventures.", accent: "from-teal-500 to-teal-600", bg: "bg-pastel-mint/40" },
  { icon: BatteryFull, title: "Long Battery Life", description: "Up to 7 days on a single charge. Spend less time charging and more time protecting what matters most.", accent: "from-brand-400 to-teal-500", bg: "bg-pastel-lavender/40" },
  { icon: Siren, title: "SOS Panic Button", description: "A hidden button kids can press to instantly alert parents. Help is always one touch away when they need it.", accent: "from-rose-400 to-rose-500", bg: "bg-pastel-coral/40" },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Core Features</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Everything parents need. Nothing kids will notice.</h2>
          <p className="mt-4 text-lg text-slate-600">Powerful safety technology disguised as a bracelet they will love to wear every day.</p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => (
            <article key={feature.title} className={`group rounded-2xl ${feature.bg} p-6 transition hover:shadow-lg hover:shadow-brand-900/5`}>
              <div className={`inline-flex rounded-xl bg-gradient-to-br ${feature.accent} p-3 shadow-md`}>
                <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}