export const NEXUS_META = {
  name: 'NEXUS',
  version: '0.7.0',
  repoUrl: 'https://github.com/Shrees1ngh/Nexus',
  cloneUrl: 'https://github.com/Shrees1ngh/Nexus.git',
  releasesUrl: 'https://github.com/Shrees1ngh/Nexus/releases',
  issuesUrl: 'https://github.com/Shrees1ngh/Nexus/issues',
  docs: {
    readme: 'https://github.com/Shrees1ngh/Nexus#readme',
    architecture: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/ARCHITECTURE.md',
    protocol: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/PROTOCOL.md',
    threatModel: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/THREAT_MODEL.md',
    securityReview: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/SECURITY-REVIEW.md',
    webcam: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/features/wireless-webcam.md',
    crossControl: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/features/cross-control.md',
    smartClipboard: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/SMART_CLIPBOARD.md',
    roadmap: 'https://github.com/Shrees1ngh/Nexus/blob/main/docs/ROADMAP.md',
  },
  artifacts: {
    windowsInstaller: 'Nexus-Windows-v0.7.0-x64-Setup.exe',
    androidApk: 'Nexus-Android-v0.7.0-debug.apk',
    checksumFile: 'SHA256SUMS.txt',
  },
} as const;

export const PROTOCOL_SPECS = [
  'TLS 1.2 / 1.3 PINNED',
  'ECDSA P-256 IDENTITY',
  'mDNS _nexus._tcp.local.',
  'LOCAL WI-FI · ZERO CLOUD',
  'RAM-ONLY NOTIFICATIONS',
  'SHA-256 VERIFIED TRANSFERS',
  'ANDROID KEYSTORE AES-256-GCM',
  'WINDOWS DPAPI PROTECTED',
];

export interface WebcamPreset {
  id: '480p' | '720p' | '1080p';
  label: string;
  resolution: string;
  bitrate: string;
  fps: string;
  frameBytes: string;
  measured: string;
}

export const WEBCAM_PRESETS: WebcamPreset[] = [
  {
    id: '480p',
    label: '480p',
    resolution: '640 × 480',
    bitrate: '2 Mbps',
    fps: '30 FPS',
    frameBytes: '460,800 B NV12',
    measured: '~29.90 FPS verified',
  },
  {
    id: '720p',
    label: '720p',
    resolution: '1280 × 720',
    bitrate: '5 Mbps',
    fps: '30 FPS',
    frameBytes: '1,382,400 B NV12',
    measured: '~29.90 FPS verified',
  },
  {
    id: '1080p',
    label: '1080p',
    resolution: '1920 × 1080',
    bitrate: '8 Mbps',
    fps: '30 FPS',
    frameBytes: '3,110,400 B NV12',
    measured: '~29.90 FPS verified',
  },
];

export const ROADMAP_ITEMS = [
  {
    title: 'Two-way carrier SMS composer',
    note: 'Feature 13 · Incoming SMS & OTP mirror live today',
  },
  {
    title: 'Simultaneous multi-device sessions',
    note: 'Connect multiple phones to one PC concurrently',
  },
  {
    title: 'Hardware virtual monitor (IddCx)',
    note: 'True extended blank display beyond monitor cast',
  },
  {
    title: 'Optional future transports',
    note: 'Direct USB, encrypted internet relay & mobile desktop',
  },
];

export interface SetupTab {
  id: string;
  label: string;
  summary: string;
  steps: {
    title: string;
    detail: string;
    command?: string;
    commandLabel?: string;
  }[];
}

export const SETUP_TABS: SetupTab[] = [
  {
    id: 'windows',
    label: 'Windows Setup',
    summary: 'Requires Windows 10/11 (x64). Building from source requires .NET 11 SDK.',
    steps: [
      {
        title: 'Clone the repository',
        detail: 'Fetch the official Nexus source tree from GitHub.',
        command: 'git clone https://github.com/Shrees1ngh/Nexus.git\ncd Nexus',
        commandLabel: 'PowerShell',
      },
      {
        title: 'Run the desktop app or build the installer',
        detail: 'Launch Nexus.Desktop directly or package a self-contained win-x64 Inno Setup installer into dist/windows/.',
        command: 'dotnet run --project .\\windows\\src\\Nexus.Desktop\\Nexus.Desktop.csproj',
        commandLabel: 'Run from source',
      },
      {
        title: 'Package with SHA-256 verification',
        detail: 'Generates Nexus-Windows-v0.7.0-x64-Setup.exe (requires Inno Setup 6) and dist/SHA256SUMS.txt.',
        command: '.\\scripts\\package.ps1 -Platform Windows',
        commandLabel: 'Package installer',
      },
    ],
  },
  {
    id: 'android',
    label: 'Android Setup',
    summary: 'Requires Android 8.0+ (API 26+). Building from source requires JDK 17+ and Android Studio / SDK.',
    steps: [
      {
        title: 'Build the debug APK',
        detail: 'Open android/ in Android Studio and click Run, or compile via Gradle using the bundled script.',
        command: '.\\scripts\\build.ps1 -Platform Android',
        commandLabel: 'PowerShell',
      },
      {
        title: 'Package & install via ADB',
        detail: 'Copies Nexus-Android-v0.7.0-debug.apk to dist/android/ and installs directly onto your connected phone.',
        command: '.\\scripts\\package.ps1 -Platform Android\nadb -d install -r .\\dist\\android\\Nexus-Android-v0.7.0-debug.apk\nadb -d shell am start -n com.nexus.android/.MainActivity',
        commandLabel: 'ADB install',
      },
      {
        title: 'Pair with your Windows PC',
        detail: 'Connect both devices to the same trusted Wi-Fi network, tap Pair phone on Windows, scan the QR code, and approve.',
      },
    ],
  },
  {
    id: 'webcam',
    label: 'Virtual Camera',
    summary: 'Registers the system-wide Nexus Virtual Camera (Windows 11 x64) for Meet, Zoom, Teams, Discord, and OBS.',
    steps: [
      {
        title: 'Build native camera & H.264 decoder (developers)',
        detail: 'Requires Visual Studio 2022 Build Tools (MSVC C++ x64), Windows 11 SDK 10.0.22000.0+, and CMake 3.22+.',
        command: '.\\scripts\\build-virtual-camera.ps1 -Configuration Release -RunTests',
        commandLabel: 'PowerShell',
      },
      {
        title: 'Register Nexus Virtual Camera (Admin)',
        detail: 'Registers Nexus.VirtualCamera.dll cleanly with Windows Camera Frame Server.',
        command: '.\\scripts\\register-virtual-camera.ps1 -Action Register',
        commandLabel: 'Administrator PowerShell',
      },
      {
        title: 'Use inside any video app',
        detail: 'Start Wireless webcam on phone or PC, approve if locked, and select "Nexus Virtual Camera" in your meeting app.',
      },
    ],
  },
  {
    id: 'firewall',
    label: 'Firewall Ports',
    summary: 'Nexus stays strictly on your local subnet — inbound rules block edge traversal from the internet.',
    steps: [
      {
        title: 'Add scoped Private network rules',
        detail: 'Allows TCP 5443 (HTTPS / WSS) and UDP 5353 (mDNS discovery) strictly for LocalSubnet.',
        command: '.\\windows\\installer\\Configure-NexusFirewall.ps1',
        commandLabel: 'Administrator PowerShell',
      },
      {
        title: 'Mobile hotspot or USB tethering',
        detail: 'Windows marks hotspots as Public networks. Add LocalSubnet-scoped Public rules only when needed.',
        command: '.\\windows\\installer\\Configure-NexusFirewall.ps1 -IncludePublic',
        commandLabel: 'Administrator PowerShell',
      },
      {
        title: 'Remove firewall rules cleanly',
        detail: 'Deletes all Project Nexus firewall entries at any time.',
        command: '.\\windows\\installer\\Configure-NexusFirewall.ps1 -Remove',
        commandLabel: 'Administrator PowerShell',
      },
    ],
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Does Nexus require an account or send data through the cloud?',
    a: 'No. Nexus is strictly local-first and brand-independent. All pairing, messaging, file transfers, clipboard sync, screen mirroring, and webcam streams travel directly between your Android phone and Windows PC over encrypted HTTPS and wss:// on your local Wi-Fi network.',
  },
  {
    q: 'Are prebuilt .exe and .apk downloads available right now?',
    a: 'Version 0.7.0 source code is live on GitHub, and prebuilt installers are not yet published on the GitHub Releases page. You can check the Releases tab for future tagged binaries or build Nexus-Windows-v0.7.0-x64-Setup.exe and Nexus-Android-v0.7.0-debug.apk locally with scripts/package.ps1 (which also writes SHA256SUMS.txt).',
  },
  {
    q: 'Why isn’t my Android phone discovering my Windows PC automatically?',
    a: 'Confirm both devices are on the same Wi-Fi subnet and that Windows Firewall allows TCP 5443 and UDP 5353 for LocalSubnet. If you are using a mobile hotspot or USB tethering, run Configure-NexusFirewall.ps1 -IncludePublic so mDNS and HTTPS work on Public network profiles.',
  },
  {
    q: 'How does Nexus protect my notifications, clipboard, and webcam?',
    a: 'Notifications and album artwork stay strictly in RAM — never written to disk. Smart Clipboard and PC Remote are opt-in per device. Wireless webcam uses short-lived header-only session tokens, requires explicit unlock to accept requests when locked, and keeps "Keep streaming when locked" off by default.',
  },
  {
    q: 'How do I stop Cross Control if my cursor moves onto my phone?',
    a: 'Slide the cursor back across the entry edge to return seamlessly to Windows at the exact same spot. For an instant emergency stop at any time, press Ctrl + Alt + Esc on Windows, tap Cross Control · STOP on Android, or lock your phone.',
  },
  {
    q: 'Does Second Screen extend my desktop or mirror a monitor?',
    a: 'Today Second Screen casts an existing Windows monitor live to your phone over /ws/display with optional touch-to-click input (gated by your PC Remote permission). A blank hardware extended monitor requiring an IddCx kernel driver is transparently planned on the roadmap.',
  },
  {
    q: 'Does Nexus need root, Shizuku, or workarounds on Android?',
    a: 'No. Nexus uses standard public Android APIs (CameraX/Camera2, MediaProjection, NsdManager, Android Keystore, NotificationListenerService, and optional AccessibilityService strictly for Cross Control).',
  },
];
