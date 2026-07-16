"use client";

import { motion } from "framer-motion";

/**
 * Animated SVG for Q14: a phone scanning a dish with an AI scan line and
 * sparkles — "Soufiane demande à ChatGPT de lui montrer les plats".
 */
export function AiCameraScene() {
  return (
    <div className="mx-auto mb-3 w-full max-w-[260px]">
      <svg viewBox="0 0 260 150" className="h-auto w-full" role="img" aria-label="Un téléphone qui scanne un plat avec de l'IA">
        {/* plate */}
        <ellipse cx="90" cy="118" rx="66" ry="18" fill="#e9e9f5" />
        <ellipse cx="90" cy="114" rx="52" ry="13" fill="#ffffff" stroke="#d3d3ea" strokeWidth="2" />
        <circle cx="78" cy="112" r="7" fill="#FF1721" opacity="0.85" />
        <circle cx="98" cy="110" r="5" fill="#00008F" opacity="0.75" />
        <circle cx="90" cy="117" r="4" fill="#f6b73c" />

        {/* phone */}
        <g transform="translate(150,20)">
          <rect x="0" y="0" width="70" height="120" rx="12" fill="#10102e" />
          <rect x="6" y="10" width="58" height="100" rx="6" fill="#0b0b22" />
          <rect x="26" y="4" width="18" height="4" rx="2" fill="#2a2a4a" />

          {/* viewfinder framing the dish */}
          <g stroke="#22d3ee" strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M14 30 v-8 h8" />
            <path d="M56 30 v-8 h-8" />
            <path d="M14 90 v8 h8" />
            <path d="M56 90 v8 h-8" />
          </g>

          {/* moving scan line */}
          <motion.rect
            x="12" width="46" height="3" rx="1.5" fill="#22d3ee"
            animate={{ y: [26, 92, 26] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>

        {/* AI sparkles */}
        {[
          { x: 132, y: 24, d: 0 },
          { x: 236, y: 40, d: 0.5 },
          { x: 128, y: 70, d: 1 },
        ].map((s, i) => (
          <motion.path
            key={i}
            d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z"
            transform={`translate(${s.x},${s.y})`}
            fill="#00008F"
            animate={{ scale: [0, 1, 0], rotate: [0, 90] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: s.d, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
