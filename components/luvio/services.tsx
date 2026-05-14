import { Palette, Code2, LayoutDashboard, Globe, Smartphone, RefreshCw } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Custom Web Design",
    description: "Websites that look as good as your business is. No templates. No compromise.",
  },
  {
    icon: Code2,
    title: "Next.js Development",
    description: "Built on the world's best web framework. Fast, scalable, SEO-ready from day one.",
  },
  {
    icon: LayoutDashboard,
    title: "CMS Integration",
    description: "Update content without touching code. Sanity.io powered — built for real people.",
  },
  {
    icon: Globe,
    title: "Bilingual Sites",
    description: "EN/ES bilingual sites built in. Essential for businesses in Spain.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimised",
    description: "70% of clients browse on mobile. Every site is perfect on every device.",
  },
  {
    icon: RefreshCw,
    title: "Monthly Retainers",
    description: "Keep your site sharp and updated. We stay in your corner every month.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-32 bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-xs text-[#8B5CF6] tracking-widest">WHAT WE BUILD</span>
          <h2 className="font-black text-5xl lg:text-6xl text-white tracking-tight mt-4">
            Everything Your Business
            <br />
            Needs to Win Online.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-[#0F0F0F] rounded-xl border border-white/5 p-6 card-hover"
            >
              <service.icon className="w-6 h-6 text-[#8B5CF6]" />
              <h3 className="font-semibold text-white mt-4">{service.title}</h3>
              <p className="text-sm text-[#71717A] mt-2 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
