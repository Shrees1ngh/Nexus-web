import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Laptop,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { NEXUS_META } from '../data/nexusData';
import { CopyCommand } from './CopyCommand';

export function DownloadsSection() {
  const [showWinSource, setShowWinSource] = useState(false);
  const [showAndroidSource, setShowAndroidSource] = useState(false);

  return (
    <section
      id="downloads"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5DA95]">
            Get Nexus · v{NEXUS_META.version}
          </span>
          <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F0F1E9]">
            Two native apps. One effortless link.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#9EA8A8]">
            Install both companions on your Windows PC and Android phone. Source code is open on
            GitHub; prebuilt binaries appear on GitHub Releases as tags are published.
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid items-start gap-5 lg:grid-cols-2">
          {/* Windows Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="nexus-card relative overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#D5DA95]/[0.08] blur-3xl" />

            <div className="relative flex items-start justify-between gap-4">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#D5DA95]/30 bg-[#262B23] text-[#D5DA95]">
                <Laptop className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-[#C2CACA]">
                v{NEXUS_META.version} · win-x64
              </span>
            </div>

            <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.025em] text-[#F0F1E9]">
              Nexus for Windows
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#9EA8A8]">
              Native .NET 11 WPF desktop app with system tray lifecycle, Explorer integration,
              and optional Nexus Virtual Camera support.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 font-mono text-[10.5px] text-[#8D9696]">
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                Windows 10 / 11 (x64)
              </span>
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                .NET 11 WPF
              </span>
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                Per-user install
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#101314] px-3.5 py-2.5 font-mono text-[11px] text-[#9EA8A8]">
              Target package:{' '}
              <span className="text-[#F0F1E9]">{NEXUS_META.artifacts.windowsInstaller}</span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={NEXUS_META.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D5DA95] px-5 py-3 text-[13.5px] font-semibold text-[#141617] transition hover:bg-[#E4E8AE]"
              >
                <span>Check GitHub Releases</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowWinSource((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-[13px] font-medium text-[#E6EAE4] transition hover:border-[#D5DA95]/40 hover:bg-white/[0.07]"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Build from source</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    showWinSource ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showWinSource && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <p className="text-[12.5px] text-[#9EA8A8]">
                      Requires .NET 11 SDK (and Inno Setup 6 to compile the installer).
                    </p>
                    <CopyCommand
                      label="Run directly"
                      command={'git clone https://github.com/Shrees1ngh/Nexus.git\ncd Nexus\ndotnet run --project .\\windows\\src\\Nexus.Desktop\\Nexus.Desktop.csproj'}
                    />
                    <CopyCommand
                      label="Package installer + SHA-256"
                      command=".\\scripts\\package.ps1 -Platform Windows"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Android Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="nexus-card relative overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#7EB6E8]/[0.07] blur-3xl" />

            <div className="relative flex items-start justify-between gap-4">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/14 bg-[#232729] text-[#F0F1E9]">
                <Smartphone className="h-6 w-6 text-[#D5DA95]" />
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-[#C2CACA]">
                v{NEXUS_META.version} · API 26+
              </span>
            </div>

            <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.025em] text-[#F0F1E9]">
              Nexus for Android
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#9EA8A8]">
              Kotlin + Jetpack Compose companion with Material 3 UI, CameraX QR pairing, share-sheet
              integration, and standard public Android APIs.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 font-mono text-[10.5px] text-[#8D9696]">
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                Android 8.0+ (API 26)
              </span>
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                Kotlin + Compose
              </span>
              <span className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1">
                No root required
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#101314] px-3.5 py-2.5 font-mono text-[11px] text-[#9EA8A8]">
              Target package:{' '}
              <span className="text-[#F0F1E9]">{NEXUS_META.artifacts.androidApk}</span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={NEXUS_META.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D5DA95]/50 bg-[#2B3025] px-5 py-3 text-[13.5px] font-semibold text-[#D5DA95] transition hover:bg-[#343A2C]"
              >
                <span>Check GitHub Releases</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowAndroidSource((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-[13px] font-medium text-[#E6EAE4] transition hover:border-[#D5DA95]/40 hover:bg-white/[0.07]"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Build from source</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    showAndroidSource ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showAndroidSource && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <p className="text-[12.5px] text-[#9EA8A8]">
                      Open <span className="font-mono text-[#E0E4DF]">android/</span> in Android Studio or build with JDK 17+.
                    </p>
                    <CopyCommand
                      label="Package APK + Install via ADB"
                      command={'.\\scripts\\package.ps1 -Platform Android\nadb -d install -r .\\dist\\android\\Nexus-Android-v0.7.0-debug.apk'}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Release & Integrity Notice */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#121516]/80 px-5 py-4 text-[13px] text-[#9EA8A8] sm:flex-row sm:items-center">
          <div className="flex items-start gap-3 sm:items-center">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#67D196] sm:mt-0" />
            <span>
              No prebuilt GitHub Release binaries are tagged yet — verify future downloads against{' '}
              <span className="font-mono text-[#D8DDD8]">{NEXUS_META.artifacts.checksumFile}</span>, or
              run <span className="font-mono text-[#D8DDD8]">.\scripts\package.ps1</span> locally.
            </span>
          </div>
          <a
            href={NEXUS_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-medium text-[#D5DA95] hover:underline"
          >
            View repository
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
