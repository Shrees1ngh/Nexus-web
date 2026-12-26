import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowUpRight,
  BatteryCharging,
  Camera,
  CheckCircle2,
  ClipboardCopy,
  FileArchive,
  Laptop,
  MousePointer2,
  Music2,
  ShieldCheck,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { NEXUS_META, PROTOCOL_SPECS } from '../data/nexusData';

type ShowcaseMode = 'overview' | 'crosscontrol' | 'webcam' | 'files';

const MODES: { id: ShowcaseMode; label: string; icon: typeof Laptop }[] = [
  { id: 'overview', label: 'Overview', icon: Wifi },
  { id: 'crosscontrol', label: 'Cross Control', icon: MousePointer2 },
  { id: 'webcam', label: 'Wireless Webcam', icon: Camera },
  { id: 'files', label: 'File Drop', icon: FileArchive },
];

export function HeroStage() {
  const [mode, setMode] = useState<ShowcaseMode>('overview');

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Bespoke studio hero backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/assets/hero-backdrop.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1011]/70 via-[#0E1011]/40 to-[#0E1011]" />
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D5DA95] shadow-[0_0_8px_#D5DA95]" />
            <span className="font-mono text-[11px] tracking-[0.08em] text-[#C8CECE]">
              v{NEXUS_META.version} · LOCAL-FIRST · ZERO CLOUD
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-[clamp(2.6rem,6.4vw,5.1rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
          >
            <span className="text-[#F0F1E9]">Android meets Windows.</span>
            <br />
            <span className="citron-text-gradient">Seamlessly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-[#9EA8A8] sm:text-[18px]"
          >
            A brand-independent, privacy-focused ecosystem connecting your phone and PC
            directly over local Wi-Fi. No accounts. No relay servers. Just instant continuity.
          </motion.p>

          {/* Primary Download CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#downloads"
              className="nexus-pill-glow group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D5DA95] px-7 py-3.5 text-[14px] font-semibold text-[#141617] transition hover:bg-[#E4E8AE] sm:w-auto"
            >
              <Laptop className="h-4 w-4" />
              <span>Download for Windows</span>
              <ArrowDownToLine className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#downloads"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/14 bg-white/[0.05] px-7 py-3.5 text-[14px] font-medium text-[#F0F1E9] backdrop-blur-md transition hover:border-[#D5DA95]/40 hover:bg-white/[0.08] sm:w-auto"
            >
              <Smartphone className="h-4 w-4 text-[#D5DA95]" />
              <span>Download for Android</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-4 flex items-center justify-center gap-4 text-[12px] text-[#7B8484]"
          >
            <span>Windows 10/11 x64</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Android 8.0+</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <a
              href={NEXUS_META.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#A5AEAE] transition hover:text-[#D5DA95]"
            >
              Source on GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </motion.div>
        </div>

        {/* Interactive Dual-Device Product Stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16"
        >
          {/* Mode Switcher */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-[#151819]/80 p-1.5 backdrop-blur-xl">
              {MODES.map((item) => {
                const Icon = item.icon;
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                      active ? 'text-[#141617]' : 'text-[#9EA8A8] hover:text-[#F0F1E9]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#D5DA95]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Shell */}
          <div className="relative mx-auto max-w-5xl rounded-[28px] border border-white/10 bg-[#111415]/80 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-7">
            <div className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#D5DA95]/50 to-transparent" />

            <div className="grid items-center gap-5 lg:grid-cols-[1fr_auto_250px]">
              {/* Windows Desktop Mockup */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141617] shadow-2xl">
                {/* Title bar */}
                <div className="flex items-center justify-between border-b border-white/6 bg-[#191C1E] px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/nexus_logo.png"
                      alt=""
                      className="h-4 w-4 rounded"
                    />
                    <span className="text-[11.5px] font-semibold text-[#F0F1E9]">
                      Nexus
                    </span>
                    <span className="rounded bg-[#2B3025] px-1.5 py-0.5 font-mono text-[9px] text-[#D5DA95]">
                      CONNECTED
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D5DA95]/50" />
                  </div>
                </div>

                {/* Desktop App Body */}
                <div className="grid min-h-[268px] grid-cols-[56px_1fr] sm:grid-cols-[120px_1fr]">
                  {/* Nav Rail */}
                  <div className="border-r border-white/6 bg-[#171A1C] p-2.5">
                    {['Home', 'Messages', 'Calls', 'Files', 'Clipboard', 'Tools', 'Workspace'].map(
                      (tab) => {
                        const isActive =
                          (mode === 'overview' && tab === 'Home') ||
                          (mode === 'crosscontrol' && tab === 'Tools') ||
                          (mode === 'webcam' && tab === 'Tools') ||
                          (mode === 'files' && tab === 'Files');
                        return (
                          <div
                            key={tab}
                            className={`mb-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                              isActive
                                ? 'bg-[#2B3025] text-[#D5DA95]'
                                : 'text-[#707979]'
                            }`}
                          >
                            <span className="hidden sm:inline">{tab}</span>
                            <span className="mx-auto block h-1.5 w-1.5 rounded-full bg-current sm:hidden" />
                          </div>
                        );
                      }
                    )}
                  </div>

                  {/* Interactive Content Area */}
                  <div className="relative p-4 sm:p-5">
                    <AnimatePresence mode="wait">
                      {mode === 'overview' && (
                        <motion.div
                          key="win-overview"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#1E2224] p-3.5">
                            <div>
                              <div className="text-[13px] font-semibold text-[#F0F1E9]">
                                Android Phone
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-[#8E9898]">
                                <ShieldCheck className="h-3 w-3 text-[#67D196]" />
                                TLS 1.3 pinned · Wi-Fi LAN
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 rounded-full bg-[#1A3326] px-2.5 py-1 text-[11px] font-semibold text-[#67D196]">
                              <BatteryCharging className="h-3.5 w-3.5" />
                              84%
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="rounded-xl border border-white/8 bg-[#1C2022] p-3">
                              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em] text-[#707979]">
                                <Music2 className="h-3 w-3 text-[#D5DA95]" />
                                Media Controls
                              </div>
                              <div className="mt-2 text-[12px] font-semibold text-[#F0F1E9]">
                                Synced playback
                              </div>
                              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  className="h-full bg-[#D5DA95]"
                                  initial={{ width: '32%' }}
                                  animate={{ width: ['32%', '68%', '32%'] }}
                                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                                />
                              </div>
                            </div>
                            <div className="rounded-xl border border-white/8 bg-[#1C2022] p-3">
                              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em] text-[#707979]">
                                <ClipboardCopy className="h-3 w-3 text-[#7EB6E8]" />
                                Smart Clipboard
                              </div>
                              <div className="mt-2 text-[12px] font-semibold text-[#F0F1E9]">
                                Ready · Opt-in
                              </div>
                              <div className="mt-1 font-mono text-[10px] text-[#707979]">
                                Text, HTML &amp; screenshots
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {['Find phone', 'Mirror', 'Webcam', 'Remote'].map((tile) => (
                              <div
                                key={tile}
                                className="rounded-lg border border-white/6 bg-[#232729] px-2 py-2.5 text-center text-[10.5px] font-medium text-[#C5CCCC]"
                              >
                                {tile}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {mode === 'crosscontrol' && (
                        <motion.div
                          key="win-cross"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="flex h-[228px] flex-col justify-between rounded-xl border border-[#D5DA95]/20 bg-[#1A1D1F] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#D5DA95]">
                              Edge Sharing · Right of PC
                            </span>
                            <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#9EA8A8]">
                              Ctrl+Alt+Esc stop
                            </span>
                          </div>
                          <div className="relative h-24 overflow-hidden rounded-lg border border-dashed border-white/12 bg-[#121516]">
                            <div className="dot-grid-fine absolute inset-0 opacity-40" />
                            <motion.div
                              animate={{ x: ['12%', '96%', '12%'] }}
                              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                              className="absolute top-1/2 -translate-y-1/2 flex items-center gap-1.5"
                            >
                              <div className="h-3 w-3 rounded-full bg-[#D5DA95] shadow-[0_0_18px_#D5DA95]" />
                              <span className="rounded bg-[#D5DA95] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#141617]">
                                CURSOR
                              </span>
                            </motion.div>
                            <div className="absolute inset-y-2 right-0 w-1 rounded-full bg-[#D5DA95]/60" />
                          </div>
                          <p className="text-[12px] text-[#9EA8A8]">
                            Glide past the monitor edge to control taps, 2-finger scroll, gestures, and typing directly on Android.
                          </p>
                        </motion.div>
                      )}

                      {mode === 'webcam' && (
                        <motion.div
                          key="win-webcam"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="relative h-[228px] overflow-hidden rounded-xl border border-white/10 bg-[#0D0F10]"
                        >
                          <img
                            src="/assets/webcam-macro.jpg"
                            alt="Nexus Virtual Camera feed preview"
                            className="h-full w-full object-cover opacity-80"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
                          <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D5DA95]" />
                            <span className="font-mono text-[10px] text-[#F0F1E9]">
                              Nexus Virtual Camera · 720p 30 FPS
                            </span>
                          </div>
                          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[11px]">
                            <span className="rounded-lg bg-black/60 px-2.5 py-1 font-mono text-[#C5CCCC] backdrop-blur-md">
                              H.264 / WSS → NV12
                            </span>
                            <span className="rounded-lg bg-[#D5DA95] px-2.5 py-1 font-semibold text-[#141617]">
                              Meet · Zoom · OBS
                            </span>
                          </div>
                        </motion.div>
                      )}

                      {mode === 'files' && (
                        <motion.div
                          key="win-files"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-2.5"
                        >
                          {[
                            { name: 'Architecture-Deck.pdf', size: '48.2 MB', status: 'SHA-256 OK', progress: 100 },
                            { name: 'Camera-Exports/', size: '312 MB · Folder sync', status: 'Streaming', progress: 74 },
                            { name: 'Release-Notes.md', size: '18 KB', status: 'Queued', progress: 18 },
                          ].map((file) => (
                            <div
                              key={file.name}
                              className="rounded-xl border border-white/8 bg-[#1B1F21] p-3"
                            >
                              <div className="flex items-center justify-between text-[12px]">
                                <span className="font-medium text-[#F0F1E9]">{file.name}</span>
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#D5DA95]">
                                  {file.progress === 100 && (
                                    <CheckCircle2 className="h-3 w-3 text-[#67D196]" />
                                  )}
                                  {file.status}
                                </span>
                              </div>
                              <div className="mt-1 text-[10.5px] text-[#707979]">{file.size}</div>
                              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                                <motion.div
                                  className={`h-full ${
                                    file.progress === 100 ? 'bg-[#67D196]' : 'bg-[#D5DA95]'
                                  }`}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${file.progress}%` }}
                                  transition={{ duration: 0.7 }}
                                />
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Animated Encrypted Link Bridge */}
              <div className="hidden flex-col items-center justify-center gap-2 lg:flex">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#707979]">
                  WSS
                </span>
                <div className="relative h-px w-16 overflow-hidden bg-white/15">
                  <motion.span
                    className="absolute inset-y-0 w-7 bg-gradient-to-r from-transparent via-[#D5DA95] to-transparent"
                    animate={{ x: ['-100%', '260%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                <span className="rounded-full border border-[#D5DA95]/30 bg-[#2B3025]/80 px-2 py-0.5 font-mono text-[9px] text-[#D5DA95]">
                  P-256
                </span>
                <div className="relative h-px w-16 overflow-hidden bg-white/15">
                  <motion.span
                    className="absolute inset-y-0 w-7 bg-gradient-to-r from-transparent via-[#67D196] to-transparent"
                    animate={{ x: ['260%', '-100%'] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#707979]">
                  LAN
                </span>
              </div>

              {/* Android Phone Mockup */}
              <div className="mx-auto w-full max-w-[260px] rounded-[34px] border border-white/16 bg-[#0B0D0E] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <div className="relative overflow-hidden rounded-[26px] border border-white/6 bg-[#141617] p-4 min-h-[296px] flex flex-col justify-between">
                  <div>
                    {/* Status bar & punch-hole */}
                    <div className="mb-4 flex items-center justify-between text-[10px] font-mono text-[#7C8585]">
                      <span>09:41</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-black ring-1 ring-white/10" />
                      <span>84%</span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`phone-${mode}`}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.24 }}
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src="/assets/nexus_mark.png"
                            alt=""
                            className="h-5 w-5 object-contain"
                          />
                          <span className="text-[12px] font-semibold text-[#F0F1E9]">
                            {mode === 'overview' && 'Paired with PC'}
                            {mode === 'crosscontrol' && 'Cross Control'}
                            {mode === 'webcam' && 'Webcam Active'}
                            {mode === 'files' && 'Receiving Files'}
                          </span>
                        </div>

                        {mode === 'overview' && (
                          <div className="mt-4 space-y-2.5">
                            <div className="rounded-2xl border border-white/8 bg-[#1E2224] p-3">
                              <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#D5DA95]">
                                Active Session
                              </div>
                              <div className="mt-1 text-[13px] font-semibold text-[#F0F1E9]">
                                Windows Desktop
                              </div>
                              <div className="mt-0.5 text-[10.5px] text-[#858F8F]">
                                Local Wi-Fi · Direct TLS
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              {['PC Remote', 'PC Storage', 'Second Screen', 'Send File'].map((label) => (
                                <div
                                  key={label}
                                  className="rounded-xl border border-white/6 bg-[#232729] px-2.5 py-2.5 text-[10.5px] font-medium text-[#D5DADA]"
                                >
                                  {label}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {mode === 'crosscontrol' && (
                          <div className="mt-4 flex h-[176px] flex-col items-center justify-center rounded-2xl border border-[#D5DA95]/30 bg-[#1B1F1A] p-4 text-center">
                            <motion.div
                              animate={{ x: [-28, 22, -10, -28], y: [-12, 18, 8, -12] }}
                              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                              className="h-4 w-4 rounded-full bg-[#D5DA95] shadow-[0_0_20px_#D5DA95]"
                            />
                            <div className="mt-5 text-[12px] font-semibold text-[#F0F1E9]">
                              Pointer connected
                            </div>
                            <div className="mt-1 font-mono text-[9.5px] text-[#9EA8A8]">
                              Tap STOP or lock phone anytime
                            </div>
                          </div>
                        )}

                        {mode === 'webcam' && (
                          <div className="mt-4 space-y-2.5">
                            <div className="relative h-28 overflow-hidden rounded-2xl border border-white/10">
                              <img
                                src="/assets/webcam-macro.jpg"
                                alt=""
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute top-2 right-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[9px] text-[#D5DA95]">
                                LIVE
                              </span>
                            </div>
                            <div className="flex justify-between gap-2 text-[10px] font-mono text-[#A5AEAE]">
                              <span className="flex-1 rounded-lg bg-[#232729] py-1.5 text-center">
                                Rear · 1×
                              </span>
                              <span className="flex-1 rounded-lg bg-[#232729] py-1.5 text-center">
                                PiP Ready
                              </span>
                            </div>
                          </div>
                        )}

                        {mode === 'files' && (
                          <div className="mt-4 space-y-2.5 rounded-2xl border border-white/8 bg-[#1E2224] p-3.5">
                            <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#67D196]">
                              Verified Stream
                            </div>
                            <div className="text-[12.5px] font-semibold text-[#F0F1E9]">
                              3 items queued
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                className="h-full bg-[#D5DA95]"
                                animate={{ width: ['25%', '88%', '25%'] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                              />
                            </div>
                            <div className="text-[10px] text-[#858F8F]">
                              Pause &amp; resume checkpoint active
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Gesture Pill */}
                  <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Nothing-style Spec Ticker */}
      <div className="mt-16 overflow-hidden border-y border-white/[0.06] bg-[#111314]/60 py-3.5">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...PROTOCOL_SPECS, ...PROTOCOL_SPECS].map((spec, idx) => (
            <div key={`${spec}-${idx}`} className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-[#D5DA95]" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#8C9595]">
                {spec}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
