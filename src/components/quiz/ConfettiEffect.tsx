"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface ConfettiEffectProps {
  /** Increment this number to fire a new burst (e.g. once per correct answer). */
  trigger: number;
  intensity?: "normal" | "big";
}

const AXA_COLORS = ["#00008F", "#FF1721", "#2E3EFF", "#FFFFFF"];

/** Invisible helper: fires a canvas-confetti burst whenever `trigger` changes. */
export function ConfettiEffect({ trigger, intensity = "normal" }: ConfettiEffectProps) {
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      if (trigger <= 0) return;
    }
    if (trigger <= 0) return;

    if (intensity === "big") {
      const end = Date.now() + 1200;
      (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors: AXA_COLORS });
        confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors: AXA_COLORS });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
      confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 }, colors: AXA_COLORS });
    } else {
      confetti({
        particleCount: 90,
        spread: 80,
        startVelocity: 40,
        origin: { y: 0.6 },
        colors: AXA_COLORS,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  return null;
}
