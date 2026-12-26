import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NEXUS_META } from '../data/nexusData';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Downloads', href: '#downloads' },
  { label: 'Docs & FAQ', href: '#docs' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-white/10 bg-[#121516]/82 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-[#121516]/45 backdrop-blur-md'
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <img
            src="/assets/nexus_logo.png"
            alt="Nexus Logo"
            className="h-8 w-8 rounded-lg ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-[15px] font-semibold tracking-[0.06em] text-[#F0F1E9]">
            NEXUS
          </span>
          <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#A5AEAE] sm:inline-block">
            v{NEXUS_META.version}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-1.5 text-[13px] font-medium text-[#A5AEAE] transition-colors hover:bg-white/[0.05] hover:text-[#F0F1E9]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={NEXUS_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-[12px] font-medium text-[#C2CACA] transition hover:border-white/20 hover:text-[#F0F1E9]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
          <a
            href="#downloads"
            className="inline-flex items-center rounded-full bg-[#D5DA95] px-4 py-1.5 text-[12.5px] font-semibold text-[#141617] transition hover:bg-[#E4E8AE]"
          >
            Get Nexus
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F0F1E9] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#121516]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#D2D7D2] hover:bg-white/[0.05] hover:text-[#F0F1E9]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2 border-t border-white/8 pt-3">
              <a
                href={NEXUS_META.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/10 py-2.5 text-[13px] font-medium text-[#F0F1E9]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#downloads"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#D5DA95] py-2.5 text-[13px] font-semibold text-[#141617]"
              >
                Get Nexus
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
