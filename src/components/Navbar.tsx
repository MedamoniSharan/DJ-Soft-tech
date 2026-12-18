import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Solutions', href: '#platform' },
  { label: 'Tech Stack', href: '#architecture' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Financials', href: '#financials' },
  { label: 'Company', href: '#company' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center rounded-full border border-[#E2E8F0] bg-white/90 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:px-6">
        {/* Left: Navigation Links */}
        <div className="flex items-center justify-start">
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[#334155] transition-all hover:bg-[#F8FAFC] hover:text-[#0369A1]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center: Dead-Center DJ Soft Tech Logo */}
        <a href="#" className="flex items-center justify-center gap-3 focus:outline-none">
          <img
            src="/images/logo-badge.jpg"
            alt="DJ Soft Tech Private Limited"
            className="h-13 w-auto rounded-lg object-contain sm:h-14"
          />
          <div className="hidden sm:block">
            <span className="block text-base font-bold tracking-tight text-[#0F172A]">
              DJ SOFT TECH
            </span>
            <span className="block text-[11px] font-semibold tracking-widest text-[#0369A1] uppercase">
              Private Limited
            </span>
          </div>
        </a>

        {/* Right: CTA Button + Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-3">
          <a
            href="#contact"
            className="group hidden min-h-[44px] items-center gap-2.5 rounded-full bg-[#0F172A] py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0369A1] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F172A] transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0369A1]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-base font-semibold text-white hover:bg-[#0369A1]"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
