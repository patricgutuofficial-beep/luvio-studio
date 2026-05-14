"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-[52px] bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1">
            <span className="text-white font-semibold tracking-widest text-lg">LUVIO</span>
            <span className="w-[7px] h-[7px] rounded-full bg-[#8B5CF6]" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#71717A] hover:text-white tracking-wide transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="border border-white/10 text-[#FAFAFA] text-sm px-4 py-1.5 rounded-md hover:border-white/30 transition-colors"
            >
              Book a Call
            </a>
            <a
              href="#contact"
              className="bg-[#8B5CF6] text-white text-sm px-4 py-1.5 rounded-md hover:bg-[#7C3AED] transition-colors"
            >
              Start Project →
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white p-2"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#050505] md:hidden">
          <div className="flex items-center justify-between px-6 h-[52px] border-b border-white/5">
            <a href="#" className="flex items-center gap-1">
              <span className="text-white font-semibold tracking-widest text-lg">LUVIO</span>
              <span className="w-[7px] h-[7px] rounded-full bg-[#8B5CF6]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl text-white font-medium tracking-wide"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-4 mt-8">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="border border-white/10 text-[#FAFAFA] text-sm px-8 py-3 rounded-md text-center"
              >
                Book a Call
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#8B5CF6] text-white text-sm px-8 py-3 rounded-md text-center"
              >
                Start Project →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
