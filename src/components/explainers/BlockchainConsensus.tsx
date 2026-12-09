"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Blockchain Hash-Linked Blocks & Validator Consensus.
 * Visualizes immutable prev-hash linking across blocks and finality verification.
 */
export function BlockchainConsensusExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 5.2, repeat: Infinity, ease: "easeInOut" as const };

  const blocks = [
    { x: 20, num: "#101", prev: "0x00a4", hash: "0x7c2f", color: "#818cf8" },
    { x: 158, num: "#102", prev: "0x7c2f", hash: "0x9b1e", color: "#22d3ee" },
    { x: 296, num: "#103", prev: "0x9b1e", hash: "0x4d8a", color: "#34d399" },
  ];

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("زنجیره بلوک‌های رمزنگاری‌شده و اجماع در بلاکچین", "Cryptographic hash-linked blocks and consensus")}
    >
      {blocks.map((b, i) => (
        <g key={b.num}>
          <motion.rect
            x={b.x}
            y="50"
            width="104"
            height="108"
            rx="10"
            fill="#12141f"
            stroke={b.color}
            strokeWidth="1.5"
            animate={i === 2 ? { opacity: [0.65, 1, 0.65] } : undefined}
            transition={i === 2 ? { duration: 2.6, repeat: Infinity } : undefined}
          />
          <text x={b.x + 52} y="72" textAnchor="middle" fill={b.color} fontSize="10" fontWeight="700" fontFamily="monospace">
            Block {b.num}
          </text>
          <text x={b.x + 52} y="96" textAnchor="middle" fill="#8b93ab" fontSize="8" fontFamily="monospace">
            prev: {b.prev}
          </text>
          <text x={b.x + 52} y="116" textAnchor="middle" fill="#c6cbdd" fontSize="8" fontFamily="monospace">
            Merkle Root
          </text>
          <text x={b.x + 52} y="140" textAnchor="middle" fill="#eceef6" fontSize="8.5" fontFamily="monospace">
            hash: {b.hash}
          </text>
        </g>
      ))}

      {/* Chain hash links */}
      <line x1="124" y1="104" x2="158" y2="104" stroke="#818cf8" strokeWidth="1.8" strokeDasharray="3 3" />
      <line x1="262" y1="104" x2="296" y2="104" stroke="#22d3ee" strokeWidth="1.8" strokeDasharray="3 3" />

      {/* Pulses strictly on links */}
      <motion.circle
        r="4"
        fill="#818cf8"
        animate={{ cx: [124, 158, 158], cy: [104, 104, 104], opacity: [0, 1, 0] }}
        transition={{ ...loop, times: [0, 0.35, 0.42] }}
      />
      <motion.circle
        r="4"
        fill="#34d399"
        animate={{ cx: [262, 262, 296], cy: [104, 104, 104], opacity: [0, 1, 0] }}
        transition={{ ...loop, times: [0.55, 0.62, 1] }}
      />

      <text x="210" y="198" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("هر بلوک هش بلوک قبلی را نگه می‌دارد؛ دست‌کاری یک تراکنش کل زنجیره را باطل می‌کند", "each block embeds the previous hash; tampering with one tx invalidates the chain")}
      </text>
    </svg>
  );
}
