"use client";

import { motion } from "framer-motion";

interface StockChartProps {
  ticker?: string;
  /** Purely decorative — the label shown, NOT a hint to the correct range. */
  caption?: string;
}

/**
 * Generated, animated "AXA stock" chart used as the visual for Q6.
 *
 * Deliberately decorative: it shows an upward trend with a live-pulsing dot but
 * NO axis values, so it sets the scene without revealing which price range is
 * correct (that is computed from stockConfig.currentPrice).
 */
export function StockChart({ ticker = "CS.PA", caption }: StockChartProps) {
  // A pleasant upward-drifting line (viewBox 0..320 x, 0..140 y).
  const line = "M8 110 L44 96 L80 104 L116 78 L152 86 L188 58 L224 66 L260 40 L300 30";
  const area = `${line} L300 132 L8 132 Z`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-axa-blue/10 bg-white p-4 shadow-soft">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-axa-blue text-[11px] font-black text-white">
            AXA
          </span>
          <span className="text-sm font-bold text-axa-ink">{ticker}</span>
        </div>
        <motion.span
          className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-600"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Euronext Paris
        </motion.span>
      </div>

      <svg viewBox="0 0 320 140" className="h-32 w-full" role="img" aria-label="Graphique boursier stylisé de l'action AXA">
        <defs>
          <linearGradient id="stock-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00008F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00008F" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* gridlines */}
        {[34, 68, 102].map((y) => (
          <line key={y} x1="8" y1={y} x2="312" y2={y} stroke="#eef0f6" strokeWidth="1" />
        ))}

        <motion.path
          d={area}
          fill="url(#stock-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#00008F"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        {/* live dot */}
        <motion.circle
          cx="300" cy="30" r="5" fill="#FF1721"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <circle cx="300" cy="30" r="3" fill="#FF1721" />
      </svg>

      {caption && <p className="mt-1 text-center text-xs font-medium text-slate-400">{caption}</p>}
    </div>
  );
}
