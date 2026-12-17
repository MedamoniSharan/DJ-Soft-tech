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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050914]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-4 focus:outline-none">
          <div className="rounded-xl bg-white/95 p-1.5 shadow-md shadow-blue-950/40 ring-1 ring-white/20">
            <img
              src="/images/logo-badge.jpg"
              alt="DJ Soft Tech Private Limited"
              className="h-14 w-auto rounded-lg object-contain sm:h-15"
            />
          </div>
          <div className="hidden sm:block">
            <span className="block text-lg font-bold tracking-tight text-white">
              DJ SOFT TECH
            </span>
            <span className="block text-xs font-semibold tracking-widest text-orange-400 uppercase">
              Private Limited
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 pr-2.5 pl-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-indigo-500 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-blue-700 transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-200 hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#070D1D] md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white"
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
