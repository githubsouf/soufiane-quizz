"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ListChecks, Award, Clock3 } from "lucide-react";
import type { PlayerAnswer, QuizQuestion } from "@/types/quiz";
import { getScoreCategory, formatDuration } from "@/lib/quiz-utils";
import { ConfettiEffect } from "./ConfettiEffect";
import { ReviewAnswers } from "./ReviewAnswers";

interface ScoreScreenProps {
  playerName: string;
  score: number;
  total: number;
  durationMs: number;
  questions: QuizQuestion[];
  answers: PlayerAnswer[];
  isNewBest: boolean;
  onReplay: () => void;
}

export function ScoreScreen({
  playerName,
  score,
  total,
  durationMs,
  questions,
  answers,
  isNewBest,
  onReplay,
}: ScoreScreenProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const category = getScoreCategory(percentage);
  const [confettiTrigger] = useState(() => (percentage >= 70 ? 1 : 0));

  return (
    <div className="w-full rounded-3xl border-2 border-axa-line bg-axa-panel/95 p-8 text-center shadow-card backdrop-blur sm:p-12">
      <ConfettiEffect trigger={confettiTrigger} intensity="big" />

      {isNewBest && (
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-amber-700"
        >
          <Award className="h-4 w-4" aria-hidden="true" />
          Nouveau record personnel !
        </motion.p>
      )}

      <p className="text-sm font-bold uppercase tracking-widest text-axa-mute">
        Résultat final
      </p>
      <h1 className="mt-1 font-serif text-3xl font-bold text-white sm:text-4xl">{playerName}</h1>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="my-8 flex flex-col items-center"
      >
        <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-white/15 bg-axa-red text-white shadow-card">
          <div>
            <p className="text-5xl font-black leading-none">{percentage}%</p>
            <p className="mt-1 text-sm font-semibold opacity-90">
              {score} / {total}
            </p>
          </div>
        </div>
      </motion.div>

      <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">{category.title}</h2>
      <p className="mx-auto mt-2 max-w-md font-medium text-axa-mute">{category.message}</p>

      {durationMs > 0 && (
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-axa-mute/70">
          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          Temps total : {formatDuration(durationMs)}
        </p>
      )}

      <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onReplay}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-axa-red px-6 py-4 font-black text-white shadow-card transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          Rejouer
        </button>
        <button
          type="button"
          onClick={() => setReviewOpen((v) => !v)}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-white/25 bg-transparent px-6 py-4 font-black text-white transition-colors hover:bg-white/10 focus-visible:outline-none"
        >
          <ListChecks className="h-5 w-5" aria-hidden="true" />
          {reviewOpen ? "Masquer mes réponses" : "Revoir mes réponses"}
        </button>
      </div>

      <AnimatePresence>
        {reviewOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 overflow-hidden"
          >
            <ReviewAnswers questions={questions} answers={answers} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
