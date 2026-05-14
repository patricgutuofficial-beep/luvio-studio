import { Navbar } from "@/components/luvio/navbar"
import { Hero } from "@/components/luvio/hero"
import { Marquee } from "@/components/luvio/marquee"
import { Stats } from "@/components/luvio/stats"
import { Work } from "@/components/luvio/work"
import { Services } from "@/components/luvio/services"
import { Process } from "@/components/luvio/process"
import { Pricing } from "@/components/luvio/pricing"
import { FAQ } from "@/components/luvio/faq"
import { Contact } from "@/components/luvio/contact"
import { Footer } from "@/components/luvio/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />
      <Hero />
      <Marquee />
      <Stats />
      <Work />
      <Services />
      <Process />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
