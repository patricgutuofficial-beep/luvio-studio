"use client"

import { useState } from "react"
import { Lock, Zap } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Purple radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(139,92,246,0.25) 0%, transparent 70%)",
        }}
      />

      {/* Decorative blurred purple circles behind form */}
      <div 
        className="absolute right-[10%] top-[30%] w-[300px] h-[300px] rounded-full bg-purple-500/20 blur-3xl pointer-events-none"
      />
      <div 
        className="absolute right-[20%] top-[45%] w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-2xl pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs text-[#8B5CF6] tracking-widest">GET IN TOUCH</span>
          <h2 className="font-black text-5xl lg:text-6xl text-white tracking-tight mt-4">
            Ready to Build
            <br />
            Something Great?
          </h2>
          <p className="text-[#71717A] mt-4">
            Tell us about your project. We respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Reviews */}
          <div className="space-y-4">

            <div className="bg-[#0F0F0F] border border-white/5 rounded-xl p-5">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#F59E0B] text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-[#A1A1AA] italic leading-relaxed">
                "Luvio delivered our law firm website in under 2 weeks. The result was beyond what we expected — modern, professional, and our clients have noticed the difference."
              </p>
              <p className="text-xs text-[#71717A] font-medium mt-3">— Carlos M., Managing Partner</p>
              <p className="text-xs text-[#3F3F46] mt-0.5">Bufete Martínez & Asociados, Madrid</p>
            </div>

            <div className="bg-[#0F0F0F] border border-white/5 rounded-xl p-5">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#F59E0B] text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-[#A1A1AA] italic leading-relaxed">
                "We needed a website fast for our clinic launch. Luvio had us live in 9 days. The bilingual setup was exactly what we needed for our international patients."
              </p>
              <p className="text-xs text-[#71717A] font-medium mt-3">— Dr. Sofia R., Clinic Director</p>
              <p className="text-xs text-[#3F3F46] mt-0.5">Centro Médico Levante, Valencia</p>
            </div>

            <div className="bg-[#0F0F0F] border border-white/5 rounded-xl p-5">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#F59E0B] text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-[#A1A1AA] italic leading-relaxed">
                "Fixed pricing, fast delivery, and they actually listened to what we wanted. Our new site has already brought in three new client enquiries this month."
              </p>
              <p className="text-xs text-[#71717A] font-medium mt-3">— Alejandro V., Founder</p>
              <p className="text-xs text-[#3F3F46] mt-0.5">Arquitectura Vidal, Barcelona</p>
            </div>

          </div>
     

          {/* Right Column - Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="bg-[#0A0A0A] rounded-xl border border-white/5 p-8"
              style={{ boxShadow: '0 0 60px rgba(139,92,246,0.06)' }}
            >
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#141414] border border-white/[0.08] focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 focus:shadow-[0_0_20px_rgba(139,92,246,0.15)] rounded-lg px-4 py-3.5 text-white placeholder:text-[#3F3F46] text-sm outline-none transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#141414] border border-white/[0.08] focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 focus:shadow-[0_0_20px_rgba(139,92,246,0.15)] rounded-lg px-4 py-3.5 text-white placeholder:text-[#3F3F46] text-sm outline-none transition-all"
                  required
                />
                <textarea
                  placeholder="Tell us about your project"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#141414] border border-white/[0.08] focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10 focus:shadow-[0_0_20px_rgba(139,92,246,0.15)] rounded-lg px-4 py-3.5 text-white placeholder:text-[#3F3F46] text-sm outline-none transition-all resize-none"
                  required
                />
              </div>

              {/* Purple gradient line above button */}
              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mt-6 mb-4" />

              <button
                type="submit"
                className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white py-3.5 rounded-lg font-medium text-sm transition-colors"
                style={{ boxShadow: '0 0 20px rgba(139,92,246,0.2)' }}
              >
                Send Message →
              </button>

              {/* Trust badges */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-[#71717A]">
                  <Lock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>Your details are never shared</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#71717A]">
                  <Zap className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>We respond within 24 hours</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
