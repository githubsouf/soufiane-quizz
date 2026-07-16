"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PartyPopper, Frown, Clock3, Sparkles, ArrowRight, Trophy } from "lucide-react";
import { QuizImage } from "./QuizImage";
import { RevealAnimation } from "../illustrations";
import { CORRECT_QUOTES, INCORRECT_QUOTES, pickQuote } from "@/lib/quotes";

interface AnswerRevealProps {
  isCorrect: boolean;
  timedOut?: boolean;
  correctMessage?: string;
  incorrectMessage?: string;
  timeoutMessage?: string;
  explanation?: string;
  proofImage?: string;
  proofImageContain?: boolean;
  hiddenReveal?: string;
  funAnimation?: "peace" | "ai-camera" | "none";
  isLastQuestion: boolean;
  onNext: () => void;
}

export function AnswerReveal({
  isCorrect,
  timedOut,
  correctMessage,
  incorrectMessage,
  timeoutMessage,
  explanation,
  proofImage,
  proofImageContain,
  hiddenReveal,
  funAnimation,
  isLastQuestion,
  onNext,
}: AnswerRevealProps) {
  const [quote] = useState(() =>
    isCorrect ? pickQuote(CORRECT_QUOTES) : pickQuote(INCORRECT_QUOTES)
  );
  const rootRef = useRef<HTMLDivElement>(null);

  // Bring the result (and its proof image) into view automatically — no scrolling needed.
  useEffect(() => {
    const t = setTimeout(() => {
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => clearTimeout(t);
  }, []);

  const headline = timedOut ? "Trop lent !" : isCorrect ? "Bonne réponse !" : "Mauvaise réponse !";
  const message = timedOut ? timeoutMessage : isCorrect ? correctMessage : incorrectMessage;

  const Icon = timedOut ? Clock3 : isCorrect ? PartyPopper : Frown;
  const tone = timedOut
    ? "border-amber-300 bg-amber-50 text-amber-700"
    : isCorrect
      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
      : "border-axa-red/30 bg-red-50 text-axa-red";

  return (
    <motion.div
      ref={rootRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mt-6 space-y-4"
    >
      <div className={`flex items-start gap-3 rounded-2xl border-2 p-5 ${tone}`}>
        <Icon className="mt-0.5 h-7 w-7 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-lg font-black">{headline}</p>
          {message && <p className="mt-1 font-medium">{message}</p>}
          <p className="mt-2 text-sm italic opacity-80">{quote}</p>
        </div>
      </div>

      {explanation && <p className="text-sm text-slate-600">{explanation}</p>}

      {proofImage && (
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-400">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Preuve à l&apos;appui
          </p>
          <QuizImage
            src={proofImage}
            alt="Photo preuve"
            priority
            contain={proofImageContain}
            className={
              proofImageContain
                ? "h-80 w-full bg-axa-bg sm:h-[28rem]"
                : "h-56 w-full sm:h-72"
            }
          />
        </div>
      )}

      <AnimatePresence>
        {(hiddenReveal || (funAnimation && funAnimation !== "none")) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl border-2 border-axa-blue/20 bg-gradient-to-r from-axa-blue/5 to-axa-red/5 p-5 text-center"
          >
            <RevealAnimation name={funAnimation} />
            {hiddenReveal && <p className="relative font-bold text-axa-ink">{hiddenReveal}</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onNext}
        autoFocus
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-axa-red px-6 py-4 text-lg font-black text-white shadow-card transition-transform hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none"
      >
        {isLastQuestion ? "Voir le résultat final" : "Question suivante"}
        {isLastQuestion ? (
          <Trophy className="h-5 w-5" aria-hidden="true" />
        ) : (
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </motion.div>
  );
}
