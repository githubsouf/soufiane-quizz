"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Fixed full-screen quiz backdrop, in the AXA navy vibe — flat colours, no CSS
 * gradients. Floating question marks + confetti drawn as crisp vectors so it
 * never pixelates on a meeting-room projector.
 *
 * If you drop a file at public/images/quiz-bg.jpg it is used (blurred/dimmed)
 * on top of the vector base; otherwise the vector base shows on its own.
 */
export function Background() {
  const [hasImage, setHasImage] = useState(true);

  const marks = [
    { x: 8, y: 18, s: 46, o: 0.06, d: 0 },
    { x: 82, y: 12, s: 30, o: 0.08, d: 1.2 },
    { x: 68, y: 70, s: 60, o: 0.05, d: 0.6 },
    { x: 20, y: 78, s: 34, o: 0.07, d: 1.8 },
    { x: 46, y: 40, s: 24, o: 0.05, d: 2.4 },
    { x: 92, y: 52, s: 40, o: 0.05, d: 0.3 },
  ];
  const confetti = [
    { x: 24, y: 30, c: "#FF1721", r: 8 },
    { x: 74, y: 26, c: "#2B2BC0", r: 22 },
    { x: 60, y: 84, c: "#FF1721", r: 45 },
    { x: 14, y: 58, c: "#3A49B5", r: 12 },
    { x: 88, y: 74, c: "#FF1721", r: 30 },
    { x: 40, y: 16, c: "#3A49B5", r: 18 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-axa-bg">
      {/* Optional user-supplied backdrop image (blurred + dimmed). */}
      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/quiz-bg.jpg"
          alt=""
          aria-hidden="true"
          onError={() => setHasImage(false)}
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-lg"
        />
      )}

      {/* Solid red diagonal AXA swoosh */}
      <div
        className="absolute -right-40 -top-40 h-[520px] w-[520px] rotate-45 bg-axa-red/10"
        style={{ borderRadius: "40%" }}
      />
      <div
        className="absolute -bottom-52 -left-40 h-[560px] w-[560px] -rotate-12 bg-axa-blue/25"
        style={{ borderRadius: "45%" }}
      />

      {/* Floating question marks */}
      {marks.map((m, i) => (
        <motion.div
          key={`q-${i}`}
          className="absolute select-none font-serif font-black text-white"
          style={{ left: `${m.x}%`, top: `${m.y}%`, fontSize: `${m.s}px`, opacity: m.o }}
          animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 7 + i, repeat: Infinity, delay: m.d, ease: "easeInOut" }}
        >
          ?
        </motion.div>
      ))}

      {/* Confetti dots/diamonds */}
      {confetti.map((c, i) => (
        <motion.div
          key={`c-${i}`}
          className="absolute"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
          animate={{ y: [0, -22, 0], rotate: [0, 45, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 6 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            style={{
              width: c.r,
              height: c.r,
              background: c.c,
              borderRadius: i % 2 === 0 ? "3px" : "999px",
              opacity: 0.35,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
