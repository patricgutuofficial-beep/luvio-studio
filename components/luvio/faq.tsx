"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How do you deliver in 10 days?",
    answer:
      "We use AI-powered development tools combined with a refined process built specifically for professional businesses. We've eliminated everything that doesn't add value. What remains is fast, focused, and effective.",
  },
  {
    question: "Do I own the website?",
    answer:
      "Yes. You own everything — the code, domain, and content. Complete access handed over on final payment. We don't lock you into proprietary platforms.",
  },
  {
    question: "What if I need changes after launch?",
    answer:
      "All plans include post-launch support. For ongoing updates, our retainer covers you. Ad-hoc changes outside retainer are billed at a fixed rate.",
  },
  {
    question: "Do you work outside Spain?",
    answer:
      "Yes. We work remotely across Europe. All communication in English or Spanish.",
  },
  {
    question: "What do you need to get started?",
    answer:
      "A 30-minute call about your business and goals. We handle the rest.",
  },
  {
    question: "How do I pay?",
    answer:
      "50% upfront before we start, 50% on delivery. Bank transfer or card.",
  },
  {
    question: "Can you redesign my existing site?",
    answer:
      "Yes. We rebuild from scratch on a modern stack. Your old site stays live until the new one launches.",
  },
  {
    question: "What makes you different?",
    answer:
      "Speed, transparency, and no bloated teams. You work directly with the person building your site. AI tools let us deliver agency-quality work at a fraction of the cost.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 max-w-2xl mx-auto px-6 relative overflow-hidden">
      {/* Large decorative question mark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.03]">
        <span className="text-[#8B5CF6] font-black text-[20rem] leading-none">?</span>
      </div>

      <div className="relative z-10">
        <div className="mb-8">
          <span className="text-xs text-[#8B5CF6] tracking-widest">FAQ</span>
          <h2 className="font-black text-4xl lg:text-5xl text-white tracking-tight mt-4">
            Questions Worth Asking.
          </h2>
          <p className="text-sm text-[#71717A] mt-4">
            Everything you need to know before we start. Can&apos;t find your answer? Send us a message.
          </p>
        </div>

        <div className="divide-y divide-white/5">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="py-5 transition-all"
         
         
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between text-left focus:outline-none"
           
              >
                <span className="font-medium text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#71717A] flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-40 mt-3" : "max-h-0"
                }`}
              >
                <p className="text-sm text-[#71717A] leading-relaxed pb-2">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
