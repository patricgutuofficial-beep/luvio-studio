import { Plus } from "lucide-react"

export function Work() {
  return (
    <section id="work" className="py-32 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <span className="text-xs text-[#8B5CF6] tracking-widest">SELECTED WORK</span>
        <h2 className="font-black text-5xl lg:text-6xl text-white tracking-tight mt-4">
          Built for Businesses
          <br />
          That Mean It.
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Card 1 - Lexara Law */}
        <div className="bg-[#0F0F0F] rounded-xl overflow-hidden border border-white/5 card-hover">
          {/* Top Section */}
          <div className="bg-[#141414] p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["Law Firm", "Next.js", "Bilingual EN/ES"].map((tag) => (
                <span
                  key={tag}
                  className="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Browser Mockup */}
            <div className="bg-[#0A0A0A] rounded-lg overflow-hidden border border-white/5">
              {/* Browser Top Bar */}
              <div className="bg-[#111111] px-3 py-2 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
                </div>
                <div className="flex-1 mx-2">
                  <div className="bg-[#1A1A1A] rounded px-3 py-1 text-xs text-[#71717A] font-mono">
                    lexara-law.vercel.app
                  </div>
                </div>
              </div>
              {/* Site Preview */}
              <div className="h-48 bg-gradient-to-br from-[#0A0A0A] to-[#111111] flex items-center justify-center">
                <div className="text-center">
                  <span className="text-[#C9A962] font-serif text-2xl tracking-wider">LEXARA</span>
                  <span className="text-[#71717A] font-serif text-2xl ml-2">| LAW</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="p-6">
            <h3 className="font-semibold text-white">Lexara Law</h3>
            <p className="text-sm text-[#71717A] mt-1">Madrid, Spain · 2025</p>
            <p className="text-sm text-[#71717A] mt-3 leading-relaxed">
              A premium bilingual law firm website. Dark luxury aesthetic, full CMS, working contact form, 4 custom pages.
            </p>
            <a
              href="https://lexara-law.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#A78BFA] text-sm hover:text-white mt-4 transition-colors"
         
            >
              View Live Site →
            </a>
          </div>
        </div>

        {/* Card 2 - Your Project */}
        <div className="bg-[#0A0A0A] rounded-xl border border-dashed border-white/10 hover:border-purple-500/30 min-h-[400px] flex items-center justify-center transition-all duration-300">
          <div className="text-center p-6">
            <div className="bg-purple-500/10 border border-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Plus className="w-8 h-8 text-[#8B5CF6]" />
            </div>
            <h3 className="font-bold text-white text-2xl mt-6">Your Business</h3>
            <p className="text-[#A78BFA] text-xl">Could Be Next.</p>
            <p className="text-[#71717A] text-sm mt-3">
              We&apos;re currently taking on new projects.
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-medium px-6 py-2.5 rounded-md text-sm mt-6 transition-colors"
            >
              Start a Project →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
