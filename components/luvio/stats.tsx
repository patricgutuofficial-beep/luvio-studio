const stats = [
  { value: "10 Days", label: "Average Delivery" },
  { value: "€1,000", label: "Starting Price" },
  { value: "100%", label: "Mobile Optimised" },
  { value: "24h", label: "Response Time" },
]

export function Stats() {
  return (
    <section className="bg-[#0A0A0A] border-y border-white/5 py-16 mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center ${
                index < stats.length - 1 ? "lg:border-r lg:border-white/5" : ""
              }`}
            >
              <div className="text-4xl font-black text-white">{stat.value}</div>
              <div className="text-sm text-[#71717A] tracking-widest uppercase mt-1 font-black">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
