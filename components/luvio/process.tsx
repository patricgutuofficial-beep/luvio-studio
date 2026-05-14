const steps = [
  {
    number: "01",
    label: "BRIEF",
    timing: "Day 1",
    title: "Discovery Call",
    description: "You tell us about your business and goals. We ask the right questions. No jargon, no fluff.",
  },
  {
    number: "02",
    label: "BUILD",
    timing: "Days 2-7",
    title: "Design & Develop",
    description: "We design and develop using AI-powered tools with expert refinement. Speed without compromise.",
  },
  {
    number: "03",
    label: "REVIEW",
    timing: "Days 8-9",
    title: "Refine Together",
    description: "You review, we refine. Two revision rounds included. We don't stop until it's exactly right.",
  },
  {
    number: "04",
    label: "LAUNCH",
    timing: "Day 10",
    title: "Go Live",
    description: "We deploy, configure your domain, set up analytics, and hand you the keys. You're live.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-32 max-w-6xl mx-auto px-6">
      <div className="mb-16">
        <span className="text-xs text-[#8B5CF6] tracking-widest">THE PROCESS</span>
        <h2 className="font-black text-5xl lg:text-6xl text-white tracking-tight mt-4">
          From Brief to Live
          <br />
          in 10 Days.
        </h2>
      </div>

      <div className="relative">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Decorative large number */}
              <span className="absolute -top-4 -left-2 font-black text-8xl text-white/[0.08] select-none pointer-events-none">
                {step.number}
              </span>

              {/* Purple dot indicator */}
              <div className="relative z-10 flex items-center mt-4 mb-6">
                <div className="w-4 h-4 rounded-full bg-[#8B5CF6] ring-4 ring-[#050505]" />
                {/* Connecting dashed line - only between adjacent stages */}
                {index < steps.length - 1 && (
                  <div 
                    className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 w-[calc(100%-24px)] h-px border-t border-dashed border-purple-500/30"
                    style={{ left: '24px', width: 'calc(100% + 8px)' }}
                  />
                )}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <span className="text-xs text-[#8B5CF6] tracking-widest">
                  {step.label} <span className="text-white/40">({step.timing})</span>
                </span>
                <h3 className="font-semibold text-white text-lg mt-2">{step.title}</h3>
                <p className="text-sm text-[#71717A] leading-relaxed mt-2 max-w-xs">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
