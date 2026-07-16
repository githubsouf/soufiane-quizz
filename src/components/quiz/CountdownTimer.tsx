"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TimerIcon } from "lucide-react";

interface CountdownTimerProps {
  seconds: number;
  /** Stop counting down (e.g. once the player has validated an answer). */
  running: boolean;
  onExpire: () => void;
}

/**
 * Visible countdown with a shrinking bar. The final 3 seconds also get a
 * pulsing animation and bold red numerals so the urgency never depends on
 * color alone.
 */
export function CountdownTimer({ seconds, running, onExpire }: CountdownTimerProps) {
  const deadline = useRef(Date.now() + seconds * 1000);
  const [remainingMs, setRemainingMs] = useState(seconds * 1000);
  const expiredRef = useRef(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      const left = Math.max(0, deadline.current - Date.now());
      setRemainingMs(left);
      if (left <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        clearInterval(interval);
        onExpire();
      }
    }, 100);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const percentage = Math.max(0, Math.min(100, (remainingMs / (seconds * 1000)) * 100));
  const urgent = remainingSeconds <= 3 && remainingMs > 0;

  return (
    <div className="w-full" role="timer" aria-live="assertive">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-axa-mute">
          <TimerIcon className="h-4 w-4" aria-hidden="true" />
          Temps restant
        </span>
        <motion.span
          animate={urgent ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          transition={urgent ? { duration: 0.6, repeat: Infinity } : undefined}
          className={`text-2xl font-black tabular-nums ${
            urgent ? "text-axa-red" : "text-white"
          }`}
        >
          {remainingSeconds}s
        </motion.span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/15">
        <motion.div
          className={`h-full rounded-full ${urgent ? "bg-axa-red" : "bg-axa-blue"}`}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.15, ease: "linear" }}
        />
      </div>
    </div>
  );
}
