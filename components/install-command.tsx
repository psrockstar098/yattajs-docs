"use client";

// Install command box with copy — hero proof + one-command start,
// per website-design-master (Supabase/LiveKit/n8n pattern).

import { useState } from "react";

const COMMAND = "bunx yatta.js new my-app";

export default function InstallCommand() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in restricted contexts; command stays selectable.
    }
  };

  return (
    <div className="flex max-w-full items-center gap-2 rounded-full border border-[#f3eed7]/15 bg-black/50 py-1.5 pl-5 pr-1.5 backdrop-blur-xl">
      <code className="truncate font-mono text-[13px] text-[#f3eed7]/85 sm:text-sm">
        <span aria-hidden className="mr-2 text-[#f3eed7]/40">
          $
        </span>
        {COMMAND}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy install command"
        className="min-h-9 shrink-0 rounded-full bg-[#f3eed7] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#050505] transition-opacity hover:opacity-85"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
