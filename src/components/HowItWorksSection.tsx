import { motion } from 'framer-motion';
import { Lock, QrCode, Radio, ShieldCheck, Smartphone, Wifi } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: Smartphone,
    title: 'Install on both devices',
    description:
      'Run Nexus on Windows 10/11 and Android 8.0+ on the same trusted Wi-Fi network, hotspot, or USB tether.',
    tag: 'Win x64 · Android API 26+',
  },
  {
    num: '02',
    icon: QrCode,
    title: 'Discover & scan QR',
    description:
      'Windows advertises automatically via mDNS (_nexus._tcp.local.) and UDP discovery. Scan the one-time QR code to exchange keys.',
    tag: '2-min single-use token',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Pinned & automatic',
    description:
      'Both devices verify exact-leaf TLS 1.2/1.3 certificates and ECDSA P-256 signatures — then reconnect seamlessly with zero cloud.',
    tag: 'Zero accounts required',
  },
];

const SECURITY_LAYERS = [
  {
    icon: Radio,
    title: 'Discovery',
    spec: 'mDNS + UDP + BLE wake',
    detail: 'Only advertises version, ID, and display name — never keys or secrets.',
  },
  {
    icon: Wifi,
    title: 'Transport',
    spec: 'HTTPS & WSS only',
    detail: 'Plaintext HTTP/WS connections are rejected at startup. LocalSubnet firewall scoping.',
  },
  {
    icon: Lock,
    title: 'Identity',
    spec: 'ECDSA P-256 + Pinning',
    detail: 'Exact-leaf SHA-256 certificate pinning prevents MITM even when DHCP IPs change.',
  },
  {
    icon: ShieldCheck,
    title: 'Storage',
    spec: 'DPAPI & Keystore',
    detail: 'Windows DPAPI + SQLite and Android Keystore AES-256-GCM. Notifications stay in RAM.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(213,218,149,0.06),transparent_60%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5DA95]">
            How It Works
          </span>
          <h2 className="mt-3 text-balance text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F0F1E9]">
            Paired in seconds. Private by architecture.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#9EA8A8]">
            No sign-ups, no cloud relays, no tracking telemetry. Your phone and PC talk directly
            over encrypted local links you own completely.
          </p>
        </div>

        {/* 3-step Flow */}
        <div className="relative grid gap-5 md:grid-cols-3">
          {/* Connecting hairline on desktop */}
          <div className="pointer-events-none absolute top-14 right-16 left-16 hidden h-px bg-gradient-to-r from-transparent via-[#D5DA95]/30 to-transparent md:block" />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="nexus-card relative flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D5DA95]/25 bg-[#262B23] text-[#D5DA95]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[28px] font-light tracking-[-0.04em] text-white/15">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#F0F1E9]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#9EA8A8]">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#7E8787]">
                  {step.tag}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Security Blueprint Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-8 rounded-3xl border border-white/10 bg-[#121516]/90 p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D5DA95]">
                Local-First Security Stack
              </span>
              <h3 className="mt-1 text-[18px] font-semibold text-[#F0F1E9]">
                Every packet stays between your devices.
              </h3>
            </div>
            <span className="rounded-full border border-[#67D196]/25 bg-[#1A3326]/70 px-3 py-1 font-mono text-[10.5px] text-[#67D196]">
              Verified in docs/PROTOCOL.md
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_LAYERS.map(({ icon: Icon, title, spec, detail }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/[0.06] bg-[#181B1D] p-4"
              >
                <div className="flex items-center gap-2 text-[#D5DA95]">
                  <Icon className="h-4 w-4" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#F0F1E9]">
                    {title}
                  </span>
                </div>
                <div className="mt-2 font-mono text-[11px] text-[#D5DA95]">{spec}</div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#8E9797]">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
