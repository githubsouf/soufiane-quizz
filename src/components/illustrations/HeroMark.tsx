"use client";

import { motion } from "framer-motion";

/**
 * Animated hero mark for the welcome screen: an AXA-style navy tile with the
 * signature red diagonal cut and an "S" (Soufiane) monogram + trophy spark.
 * Custom SVG — intentionally not a generic icon.
 */
export function HeroMark() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -12 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 14 }}
      className="relative"
    >
      <svg viewBox="0 0 120 120" className="h-24 w-24 drop-shadow-[0_16px_30px_rgba(0,0,143,0.35)]" role="img" aria-label="Logo du Quiz de Soufiane">
        <defs>
          <clipPath id="hero-clip">
            <rect x="6" y="6" width="108" height="108" rx="26" />
          </clipPath>
        </defs>

        <rect x="6" y="6" width="108" height="108" rx="26" fill="#00008F" />

        {/* AXA-style red diagonal cut */}
        <g clipPath="url(#hero-clip)">
          <motion.polygon
            points="70,6 114,6 114,50"
            fill="#FF1721"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          />
        </g>

        {/* "S" monogram */}
        <motion.path
          d="M74 40 C74 32 62 30 54 33 C44 37 44 50 55 53 C67 56 70 62 66 68 C61 75 48 74 44 68"
          fill="none"
          stroke="#ffffff"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: "easeInOut" }}
        />

        {/* trophy spark */}
        <motion.path
          d="M60 84 l3 7 7.5 1 -5.5 5.2 1.4 7.4 -6.4 -3.6 -6.4 3.6 1.4 -7.4 -5.5 -5.2 7.5 -1 z"
          fill="#FFC83D"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ transformOrigin: "60px 92px" }}
        />
      </svg>
    </motion.div>
  );
}
