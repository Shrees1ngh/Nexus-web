import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, NEXUS_META, SETUP_TABS } from '../data/nexusData';
import { CopyCommand } from './CopyCommand';

export function DocsFaqSection() {
  const [activeTabId, setActiveTabId] = useState(SETUP_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTab = SETUP_TABS.find((t) => t.id === activeTabId) ?? SETUP_TABS[0];

  return (
    <section
      id="docs"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Documentation & Setup */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5DA95]">
              Documentation &amp; Setup
            </span>
            <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F0F1E9]">
              From zero to connected in minutes.
            </h2>
          </div>
          <a
            href={NEXUS_META.docs.readme}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12.5px] font-medium text-[#C8CECE] transition hover:border-[#D5DA95]/40 hover:text-[#F0F1E9]"
          >
            Full docs on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Segmented Tabs */}
        <div className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#141718] p-1.5 w-fit">
          {SETUP_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative cursor-pointer rounded-xl px-4 py-2 text-[13px] font-medium transition-colors ${
                  active ? 'text-[#141617]' : 'text-[#9EA8A8] hover:text-[#F0F1E9]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="docs-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#D5DA95]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Steps */}
        <div className="nexus-card rounded-3xl p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <p className="mb-6 text-[14px] text-[#9EA8A8]">{activeTab.summary}</p>
              <div className="grid gap-6 md:grid-cols-3">
                {activeTab.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex flex-col rounded-2xl border border-white/[0.06] bg-[#141718] p-5"
                  >
                    <span className="font-mono text-[11px] text-[#D5DA95]">
                      STEP 0{i + 1}
                    </span>
                    <h3 className="mt-2 text-[16px] font-semibold text-[#F0F1E9]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#929B9B]">
                      {step.detail}
                    </p>
                    {step.command && (
                      <div className="mt-auto">
                        <CopyCommand command={step.command} label={step.commandLabel} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.4fr]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5DA95]">
              FAQ &amp; Troubleshooting
            </span>
            <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.025em] text-[#F0F1E9]">
              Quick answers.
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#9EA8A8]">
              Still stuck pairing, configuring firewall ports, or enabling Virtual Camera? Check the
              troubleshooting dialog inside Nexus Desktop or open an issue on GitHub.
            </p>
            <a
              href={NEXUS_META.issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#D5DA95] hover:underline"
            >
              Report an issue on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#D5DA95]/30 bg-[#181C1D]'
                      : 'border-white/[0.07] bg-[#141718]/80 hover:border-white/14'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[14.5px] font-medium text-[#F0F1E9]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9EA8A8] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D5DA95]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/[0.05] px-5 pt-3.5 pb-4 text-[13.5px] leading-relaxed text-[#9EA8A8]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
