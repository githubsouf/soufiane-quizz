"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface QuizProgressProps {
  /** 1-indexed question number currently shown. */
  current: number;
  total: number;
  score: number;
}

export function QuizProgress({ current, total, score }: QuizProgressProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="mb-6 w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-axa-mute">
        <span>
          Question {current} / {total}
        </span>
        <span className="flex items-center gap-1 text-white">
          <Sparkles className="h-4 w-4 text-axa-red" aria-hidden="true" />
          Score : {score}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
        <motion.div
          className="h-full rounded-full bg-axa-red"
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
