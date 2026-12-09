"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Retrieval-Augmented Generation (RAG) Pipeline.
 * User prompt → Embedding → Vector DB Top-K chunks → Grounded LLM Response.
 */
export function RagPipelineExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 6, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("خط لوله RAG و جست‌وجوی برداری", "RAG retrieval-augmented generation pipeline")}
    >
      {/* Query Box */}
      <rect x="16" y="78" width="74" height="52" rx="10" fill="#12141f" stroke="#818cf8" strokeWidth="1.4" />
      <text x="53" y="102" textAnchor="middle" fill="#eceef6" fontSize="9.5" fontWeight="700">
        {L("پرسش", "Query")}
      </text>
      <text x="53" y="118" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontFamily="monospace">
        embed(q)
      </text>

      {/* Vector DB */}
      <rect x="116" y="34" width="110" height="60" rx="10" fill="#12141f" stroke="#22d3ee" strokeWidth="1.5" />
      <motion.rect
        x="116"
        y="34"
        width="110"
        height="60"
        rx="10"
        fill="#22d3ee"
        animate={{ opacity: [0.04, 0.2, 0.04] }}
        transition={{ ...loop, times: [0, 0.4, 0.7] }}
      />
      <text x="171" y="59" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">
        {L("دیتابیس برداری", "Vector DB")}
      </text>
      <text x="171" y="76" textAnchor="middle" fill="#c6cbdd" fontSize="8.5" fontFamily="monospace">
        Top-K Chunks
      </text>

      {/* Augmented Prompt */}
      <rect x="116" y="120" width="110" height="52" rx="10" fill="#12141f" stroke="#a78bfa" strokeWidth="1.4" />
      <text x="171" y="143" textAnchor="middle" fill="#eceef6" fontSize="9.5" fontWeight="700">
        {L("پرامپت غنی‌شده", "Context Prompt")}
      </text>
      <text x="171" y="159" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">
        Query + Top-K
      </text>

      {/* LLM Output */}
      <rect x="260" y="74" width="142" height="62" rx="12" fill="#12141f" stroke="#34d399" strokeWidth="1.5" />
      <motion.rect
        x="260"
        y="74"
        width="142"
        height="62"
        rx="12"
        fill="#34d399"
        animate={{ opacity: [0.04, 0.04, 0.2, 0.06] }}
        transition={{ ...loop, times: [0, 0.55, 0.8, 1] }}
      />
      <text x="331" y="101" textAnchor="middle" fill="#eceef6" fontSize="10" fontWeight="700">
        {L("پاسخ مستند LLM", "Grounded Answer")}
      </text>
      <text x="331" y="119" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">
        {L("کمترین توهم · با منبع ✓", "low hallucination · cited ✓")}
      </text>

      {/* Paths */}
      <path d="M 90 98 L 116 64" stroke="#3a4056" strokeWidth="1.5" />
      <path d="M 171 94 L 171 120" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="M 226 146 L 260 112" stroke="#a78bfa" strokeWidth="1.5" />

      {/* Moving retrieval dot */}
      <motion.circle
        r="4.5"
        animate={{
          cx: [90, 171, 171, 226, 264],
          cy: [98, 64, 146, 146, 108],
          fill: ["#818cf8", "#22d3ee", "#a78bfa", "#a78bfa", "#34d399"],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ ...loop, times: [0, 0.28, 0.54, 0.78, 1] }}
      />

      <text x="210" y="214" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("جست‌وجوی معنایی در اسناد → تزریق زمینه به پرامپت → تولید پاسخ دقیق", "semantic search over docs → inject context → grounded generation")}
      </text>
    </svg>
  );
}
