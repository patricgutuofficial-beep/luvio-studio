export function Marquee() {
  const items = [
    "Web Design",
    "Next.js",
    "Tailwind CSS",
    "CMS",
    "SEO",
    "10-Day Delivery",
    "Fixed Pricing",
    "Mobile First",
  ]

  return (
    <section className="w-full bg-[#8B5CF6] py-3 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item, j) => (
              <span key={`${i}-${j}`} className="text-white text-sm font-medium tracking-widest mx-6 flex items-center gap-6">
                {item}
                <span className="text-white/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
