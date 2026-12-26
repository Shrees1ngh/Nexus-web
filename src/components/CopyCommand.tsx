import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyCommandProps {
  command: string;
  label?: string;
}

export function CopyCommand({ command, label }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored silently if clipboard API is unavailable
    }
  };

  return (
    <div className="group relative mt-3 overflow-hidden rounded-xl border border-white/8 bg-[#0B0D0E]">
      <div className="flex items-center justify-between border-b border-white/6 px-3.5 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#707979]">
          {label ?? 'Command'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#A5AEAE] transition hover:border-[#D5DA95]/40 hover:text-[#D5DA95]"
          aria-label="Copy command"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#67D196]" />
              <span className="text-[#67D196]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-3.5 py-3 font-mono text-[12px] leading-relaxed text-[#E3E6DC]">
        <code>{command}</code>
      </pre>
    </div>
  );
}
