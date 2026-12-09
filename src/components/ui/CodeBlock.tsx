"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * CODE BLOCK — crisp dark syntax window with copy button and adaptive outer border.
 * Consumed by: interview Q&A answers, stage resources.
 */
export function CodeBlock({
  code,
  language,
  caption,
}: {
  code: string;
  language: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-line bg-[#0c1018]">
      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="flex size-7 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
        </button>
      </div>
      <pre dir="ltr" className="max-w-full overflow-x-auto px-3.5 py-3 text-start sm:px-4 sm:py-3.5">
        <code className="font-mono text-[12px] leading-relaxed text-slate-200 sm:text-[13px]">
          {code}
        </code>
      </pre>
      {caption && (
        <p className="border-t border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-slate-400 sm:px-4">
          {caption}
        </p>
      )}
    </div>
  );
}
