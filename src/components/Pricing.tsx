import { Check } from "lucide-react";

const plans = [
  { name: "Starter", price: "$9", period: "/month", description: "Perfect for one child", features: ["1 SafeBand device", "Real-time GPS tracking", "3 Safe Zones", "SOS alerts", "7-day location history"], highlighted: false },
  { name: "Family", price: "$19", period: "/month", description: "Our most popular plan", features: ["Up to 3 SafeBand devices", "Unlimited Safe Zones", "30-day location history", "Co-parent sharing", "Priority support", "Geofence scheduling"], highlighted: true },
  { name: "Premium", price: "$29", period: "/month", description: "For larger families", features: ["Up to 5 SafeBand devices", "Everything in Family", "90-day location history", "Dedicated account manager", "Advanced analytics"], highlighted: false },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Simple plans. Serious protection.</h2>
          <p className="mt-4 text-lg text-slate-600">Device included with your first year. Cancel anytime.</p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`relative flex flex-col rounded-2xl p-8 ${plan.highlighted ? "gradient-brand text-white shadow-xl shadow-brand-600/30 ring-2 ring-brand-400" : "border border-brand-100 bg-brand-50/50"}`}>
              {plan.highlighted && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pastel-peach px-4 py-1 text-xs font-bold text-amber-900">Most Popular</span>}
              <h3 className={`text-lg font-bold ${plan.highlighted ? "text-white" : "text-brand-900"}`}>{plan.name}</h3>
              <p className={`mt-1 text-sm ${plan.highlighted ? "text-brand-100" : "text-slate-500"}`}>{plan.description}</p>
              <p className="mt-6"><span className="text-4xl font-extrabold">{plan.price}</span><span className={`text-sm ${plan.highlighted ? "text-brand-100" : "text-slate-500"}`}>{plan.period}</span></p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlighted ? "text-pastel-mint" : "text-teal-500"}`} aria-hidden="true" />
                    <span className={`text-sm ${plan.highlighted ? "text-brand-50" : "text-slate-600"}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="/login" className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${plan.highlighted ? "bg-white text-brand-700 hover:bg-brand-50" : "bg-brand-600 text-white hover:bg-brand-700"}`}>Order Now</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}