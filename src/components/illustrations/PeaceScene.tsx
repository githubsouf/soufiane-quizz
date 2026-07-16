"use client";

import { motion } from "framer-motion";

/**
 * Hand-built animated SVG for the Coupe d'Afrique reveal: the Moroccan and
 * Senegalese flags waving on either side of a bouncing football, with hearts
 * drifting up. Replaces the plain emoji version — no external assets.
 */
export function PeaceScene() {
  return (
    <div className="mx-auto mb-3 w-full max-w-[340px]">
      <svg viewBox="0 0 340 150" className="h-auto w-full" role="img" aria-label="Le Maroc et le Sénégal, la paix et le football">
        <defs>
          <linearGradient id="peace-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef0ff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="340" height="150" rx="16" fill="url(#peace-sky)" />

        {/* Morocco flag (left) */}
        <g transform="translate(34,26)">
          <rect x="20" y="0" width="3" height="104" rx="1.5" fill="#7a5230" />
          <motion.g
            style={{ transformOrigin: "23px 6px" }}
            animate={{ skewX: [0, -5, 0, 4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="23" y="6" width="74" height="50" rx="3" fill="#c1272d" />
            {/* green pentagram */}
            <path
              d="M60 18 l4.7 9.5 10.5 1.5 -7.6 7.4 1.8 10.4 -9.4 -4.9 -9.4 4.9 1.8 -10.4 -7.6 -7.4 10.5 -1.5 z"
              fill="none"
              stroke="#006233"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </motion.g>
        </g>

        {/* Senegal flag (right) */}
        <g transform="translate(212,26)">
          <rect x="72" y="0" width="3" height="104" rx="1.5" fill="#7a5230" />
          <motion.g
            style={{ transformOrigin: "72px 6px" }}
            animate={{ skewX: [0, 4, 0, -5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="0" y="6" width="24" height="50" fill="#00853f" />
            <rect x="24" y="6" width="24" height="50" fill="#fdef42" />
            <rect x="48" y="6" width="24" height="50" fill="#e31b23" />
            <path
              d="M36 22 l2.9 6 6.6 0.9 -4.8 4.6 1.1 6.5 -5.8 -3 -5.8 3 1.1 -6.5 -4.8 -4.6 6.6 -0.9 z"
              fill="#00853f"
            />
          </motion.g>
        </g>

        {/* Bouncing football in the middle */}
        <motion.g
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="170" cy="96" r="20" fill="#ffffff" stroke="#10102e" strokeWidth="2" />
          <path
            d="M170 84 l7 5 -3 8 -8 0 -3 -8 z"
            fill="#10102e"
          />
          <path d="M170 84 v-6 M177 89 l6 -3 M174 97 l4 7 M166 97 l-4 7 M163 89 l-6 -3"
            stroke="#10102e" strokeWidth="1.6" fill="none" />
        </motion.g>

        {/* Rising hearts */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d="M0 3 c-2 -3 -7 -2 -7 2 c0 3 4 5 7 8 c3 -3 7 -5 7 -8 c0 -4 -5 -5 -7 -2 z"
            fill="#FF1721"
            transform={`translate(${140 + i * 30},120) scale(1.1)`}
            animate={{ y: [-4, -60], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
