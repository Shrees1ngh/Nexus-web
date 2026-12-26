import { ArrowUpRight } from 'lucide-react';
import { NEXUS_META } from '../data/nexusData';

const PRODUCT_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Downloads', href: '#downloads' },
  { label: 'Docs & FAQ', href: '#docs' },
];

const DOC_LINKS = [
  { label: 'Architecture', href: NEXUS_META.docs.architecture },
  { label: 'Protocol Spec', href: NEXUS_META.docs.protocol },
  { label: 'Threat Model', href: NEXUS_META.docs.threatModel },
  { label: 'Wireless Webcam', href: NEXUS_META.docs.webcam },
  { label: 'Cross Control', href: NEXUS_META.docs.crossControl },
];

const COMMUNITY_LINKS = [
  { label: 'GitHub Repository', href: NEXUS_META.repoUrl },
  { label: 'Releases', href: NEXUS_META.releasesUrl },
  { label: 'Issues & Support', href: NEXUS_META.issuesUrl },
  { label: 'Roadmap', href: NEXUS_META.docs.roadmap },
  { label: 'Security Review', href: NEXUS_META.docs.securityReview },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0B0D0E]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <img
                src="/assets/nexus_logo.png"
                alt="Nexus Logo"
                className="h-8 w-8 rounded-lg ring-1 ring-white/10"
              />
              <span className="text-[16px] font-semibold tracking-[0.06em] text-[#F0F1E9]">
                NEXUS
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#858E8E]">
              A brand-independent, privacy-first ecosystem uniting Android phones and Windows PCs
              over your local Wi-Fi network.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[10.5px] text-[#9EA8A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#67D196]" />
              Current source: v{NEXUS_META.version}
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#707979]">
              Product
            </h4>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-[#A5AEAE] transition hover:text-[#F0F1E9]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#707979]">
              Documentation
            </h4>
            <ul className="space-y-2.5">
              {DOC_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] text-[#A5AEAE] transition hover:text-[#D5DA95]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#707979]">
              GitHub &amp; Support
            </h4>
            <ul className="space-y-2.5">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] text-[#A5AEAE] transition hover:text-[#D5DA95]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-[12px] text-[#6D7676] sm:flex-row sm:items-center">
          <span>
            NEXUS · Local-first Android &amp; Windows ecosystem.
          </span>
          <span>
            Typography: Figtree under SIL OFL 1.1. Zero tracking, zero cookies.
          </span>
        </div>
      </div>
    </footer>
  );
}
