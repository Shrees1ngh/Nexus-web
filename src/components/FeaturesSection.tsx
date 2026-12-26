import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  BellRing,
  Camera,
  Clipboard,
  FolderSync,
  Keyboard,
  Layers,
  MonitorUp,
  MousePointer2,
  PhoneCall,
  Search,
  Sparkles,
} from 'lucide-react';
import { ROADMAP_ITEMS, WEBCAM_PRESETS } from '../data/nexusData';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export function FeaturesSection() {
  const [webcamPreset, setWebcamPreset] = useState<'480p' | '720p' | '1080p'>('720p');
  const [cursorPos, setCursorPos] = useState({ x: 64, y: 50 });

  const activePreset =
    WEBCAM_PRESETS.find((p) => p.id === webcamPreset) ?? WEBCAM_PRESETS[1];

  const handleCrossMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(96, Math.max(4, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(90, Math.max(10, ((e.clientY - rect.top) / rect.height) * 100));
    setCursorPos({ x, y });
  };

  const onPhone = cursorPos.x > 64;

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5DA95]">
            Capabilities · v0.7.0
          </span>
          <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F0F1E9]">
            Everything your phone and PC were meant to do together.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#9EA8A8]">
            Built natively with .NET 11 WPF on Windows and Kotlin + Jetpack Compose on Android.
            Every feature listed below is implemented and verified in the repository today.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-4 md:grid-cols-6">
          {/* 1. Cross Control — Interactive Large Tile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover group relative overflow-hidden rounded-3xl p-6 md:col-span-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D5DA95]/25 bg-[#2B3025]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D5DA95]">
                  <MousePointer2 className="h-3 w-3" />
                  Cross Control · Interactive
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
                  One mouse. One keyboard. Two screens.
                </h3>
                <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-[#9EA8A8]">
                  Slide your Windows cursor past your monitor edge onto your unlocked Android phone.
                  Click, drag, 2-finger scroll, navigate gestures, and type seamlessly — press{' '}
                  <kbd className="rounded border border-white/12 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-[#F0F1E9]">
                    Ctrl+Alt+Esc
                  </kbd>{' '}
                  to stop anytime.
                </p>
              </div>
            </div>

            {/* Live cursor-crossing playground */}
            <div
              onMouseMove={handleCrossMove}
              className="relative mt-6 grid h-44 cursor-crosshair grid-cols-[1.8fr_1fr] gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0E1011] p-2.5 select-none"
            >
              <div className="relative flex flex-col justify-between rounded-xl border border-white/6 bg-[#171A1C] p-3.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#707979]">
                  Windows Display
                </span>
                <span className="text-[11px] text-[#6C7575]">
                  {onPhone ? 'Cursor crossed edge →' : 'Move cursor across the right edge →'}
                </span>
              </div>
              <div
                className={`relative flex flex-col justify-between rounded-xl border p-3.5 transition-colors duration-200 ${
                  onPhone
                    ? 'border-[#D5DA95]/50 bg-[#1F241D]'
                    : 'border-white/6 bg-[#151819]'
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#D5DA95]">
                  Android Phone
                </span>
                <span className="text-[11px] text-[#A5AEAE]">
                  {onPhone ? 'Active pointer!' : 'Waiting at edge'}
                </span>
              </div>

              {/* Crossing glowing pointer */}
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
                style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
              >
                <div
                  className={`h-4 w-4 rounded-full border transition-all duration-150 ${
                    onPhone
                      ? 'scale-125 border-[#D5DA95] bg-[#D5DA95] shadow-[0_0_24px_#D5DA95]'
                      : 'border-white/70 bg-[#F0F1E9] shadow-[0_0_16px_rgba(240,241,233,0.45)]'
                  }`}
                />
              </div>
            </div>
          </motion.div>

          {/* 2. Wireless Webcam — Macro Visual + Live Spec Switcher */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover relative flex flex-col overflow-hidden rounded-3xl md:col-span-2"
          >
            <div className="relative h-40 overflow-hidden">
              <img
                src="/assets/webcam-macro.jpg"
                alt="Android smartphone camera module"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16191A] via-[#16191A]/20 to-transparent" />
              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-[#D5DA95] backdrop-blur-md">
                <Camera className="h-3 w-3" />
                Virtual Camera
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
                  Wireless Webcam
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#9EA8A8]">
                  Stream Camera2 H.264 over pinned WSS straight into Zoom, Meet, Teams, Discord, and OBS.
                </p>
              </div>
              <div className="mt-4">
                <div className="inline-flex w-full rounded-xl border border-white/8 bg-[#101213] p-1">
                  {WEBCAM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setWebcamPreset(preset.id)}
                      className={`flex-1 cursor-pointer rounded-lg py-1 font-mono text-[11px] font-medium transition ${
                        webcamPreset === preset.id
                          ? 'bg-[#D5DA95] text-[#141617]'
                          : 'text-[#8C9595] hover:text-[#F0F1E9]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10.5px]">
                  <div className="rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[#D2D8D8]">
                    {activePreset.resolution}
                  </div>
                  <div className="rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[#D5DA95]">
                    {activePreset.bitrate} · {activePreset.fps}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Files, Storage, Gallery & Folder Sync */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#232729] text-[#D5DA95]">
              <FolderSync className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
              Files, Gallery &amp; Sync
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
              Resumable SHA-256 transfers, Explorer <strong className="font-medium text-[#D8DDD8]">Send with Nexus</strong>,
              Phone &amp; PC storage browsers, MediaStore Gallery, and bidirectional folder sync.
            </p>
          </motion.div>

          {/* 4. Messages & Calls */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#232729] text-[#67D196]">
              <BellRing className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
              Messages &amp; Calls
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
              RAM-only SMS, WhatsApp &amp; Telegram mirroring with inline reply, plus recent calls,
              contacts search, and Windows call answering &amp; dialing.
            </p>
          </motion.div>

          {/* 5. Smart Clipboard */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#232729] text-[#7EB6E8]">
              <Clipboard className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
              Smart Clipboard
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
              Opt-in bidirectional text &amp; HTML sync, automatic Windows screenshot sync to Android,
              <span className="font-mono text-[12px] text-[#C8CECE]"> CF_HDROP</span> file staging, and encrypted history.
            </p>
          </motion.div>

          {/* 6. Screen Mirroring & Second Screen */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#232729] text-[#D5DA95]">
                <MonitorUp className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7E8787]">
                /ws/screen · /ws/display
              </span>
            </div>
            <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
              Screen Mirror &amp; Second Screen
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
              Stream your Android screen live to Windows in H.264 with playback audio and fullscreen mode.
              Or cast any Windows monitor back to your phone with optional touch-to-click control.
            </p>
          </motion.div>

          {/* 7. PC Remote, Media & Phone Controls */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#232729] text-[#D5DA95]">
                <Keyboard className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7E8787]">
                Opt-in · Per-device
              </span>
            </div>
            <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
              Remote Controls &amp; Find My Device
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
              Wireless trackpad, Unicode keyboard, presentation remote, volume &amp; brightness sliders,
              DND, torch, media playback controls, and alarm-volume Find My Phone even on silent.
            </p>
          </motion.div>

          {/* 8. Workspace, Search & Automation */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="nexus-card nexus-card-hover rounded-3xl p-6 md:col-span-6"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D5DA95]">
                  <Layers className="h-3.5 w-3.5" />
                  Workspace &amp; Continuity
                </div>
                <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
                  Shared notes, cross-device search &amp; smart automation.
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#9EA8A8]">
                  Hand off snippets instantly, search across loaded phone files, gallery items, messages,
                  and clipboard history, monitor battery health &amp; thermals, and trigger local rules on connect or low battery.
                </p>
              </div>
              <div className="grid shrink-0 grid-cols-3 gap-2.5 sm:gap-3">
                {[
                  { icon: Search, label: 'Search' },
                  { icon: PhoneCall, label: 'Calls' },
                  { icon: Sparkles, label: 'Rules' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/8 bg-[#181B1D] px-5 py-3.5"
                  >
                    <Icon className="h-4 w-4 text-[#D5DA95]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A5AEAE]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Honest Roadmap Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-8 rounded-2xl border border-white/[0.07] bg-[#131617]/75 p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E9797]">
              Honestly Scoped · On the Roadmap
            </span>
            <span className="text-[12px] text-[#707979]">
              Planned next — not yet shipped in v0.7.0
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-3.5"
              >
                <div className="text-[13px] font-medium text-[#D2D8D8]">{item.title}</div>
                <div className="mt-1 text-[11.5px] leading-snug text-[#747E7E]">{item.note}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
