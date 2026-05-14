import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "€1,000",
    description: "For businesses needing a professional web presence fast.",
    features: [
      "5 custom pages",
      "Mobile responsive",
      "Contact form + email",
      "Basic CMS",
      "Vercel deployment",
      "2 weeks support",
    ],
    buttonText: "Get Started",
    buttonStyle: "primary",
    popular: false,
  },
  {
    name: "Growth",
    price: "€1,500",
    description: "For businesses ready to stand out.",
    features: [
      "Up to 10 custom pages",
      "Advanced animations",
      "Bilingual EN/ES",
      "Full CMS dashboard",
      "SEO optimised",
      "3 months support",
    ],
    buttonText: "Get Started",
    buttonStyle: "primary",
    popular: true,
  },
  {
    name: "Retainer",
    price: "€150/mo",
    description: "Keep your site sharp month after month.",
    features: [
      "Monthly updates",
      "CMS support",
      "Performance monitoring",
      "Priority 4h response",
      "Monthly analytics",
    ],
    buttonText: "Let's Talk",
    buttonStyle: "ghost",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-32 max-w-5xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs text-[#8B5CF6] tracking-widest">PRICING</span>
        <h2 className="font-black text-5xl lg:text-6xl text-white tracking-tight mt-4">
          Transparent Pricing.
          <br />
          No Surprises. Ever.
        </h2>
        <p className="text-[#71717A] mt-4 max-w-md mx-auto">
          Fixed project fees. You know exactly what you pay before we start.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`bg-[#0F0F0F] rounded-xl p-8 ${
              plan.popular
                ? "border border-purple-500/40 lg:scale-105"
                : "border border-white/5"
            }`}
            style={
              plan.popular
                ? { boxShadow: "0 0 60px rgba(139,92,246,0.2), 0 0 0 1px rgba(139,92,246,0.3)" }
                : undefined
            }
          >
            {plan.popular && (
              <span className="inline-block bg-purple-500/15 text-purple-400 border border-purple-500/25 rounded-full px-3 py-1 text-xs mb-4">
                Most Popular
              </span>
            )}

            <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
            <div className="mt-4">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
            </div>
            <p className="text-sm text-[#71717A] mt-3">{plan.description}</p>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-[#71717A]">
                  <Check className="w-4 h-4 text-[#8B5CF6] flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`block w-full text-center py-3 rounded-lg font-medium text-sm mt-8 transition-colors ${
                plan.buttonStyle === "primary"
                  ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white"
                  : "border border-white/15 hover:border-white/30 text-white"
              }`}
            >
              {plan.buttonText}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
