const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1">
            <span className="text-white font-bold tracking-widest">LUVIO</span>
            <span className="w-[6px] h-[6px] rounded-full bg-[#8B5CF6]" />
          </a>

          {/* Nav Links */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#71717A] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 mt-6">
          <p className="text-xs text-[#3F3F46]">
            © 2025 Luvio Studio. Building the web, one business at a time.
          </p>
          <p className="text-xs text-[#3F3F46]">
            Made in Murcia, Spain 🇪🇸
          </p>
        </div>
      </div>
    </footer>
  )
}
