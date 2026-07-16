"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import type { AnswerVariant } from "@/lib/quiz-utils";
import { QuizImage } from "./QuizImage";

interface AnswerButtonProps {
  label?: string;
  /** Full image for image-choice tiles. */
  image?: string;
  /** Small leading image (e.g. a club crest) shown next to a text label. */
  thumb?: string;
  /** Caption under an image tile (image-choice). */
  caption?: string;
  variant: AnswerVariant;
  onClick: () => void;
  disabled?: boolean;
  /** Renders a square checkbox indicator instead of a round radio one. */
  multiSelect?: boolean;
  ariaLabel?: string;
}

const TEXT_STYLES: Record<AnswerVariant, string> = {
  idle: "border-white/20 bg-white text-axa-ink hover:border-axa-red hover:-translate-y-0.5",
  selected: "border-axa-red bg-white text-axa-ink shadow-card ring-2 ring-axa-red/30",
  correct: "border-emerald-500 bg-emerald-50 text-emerald-700",
  incorrect: "border-axa-red bg-red-50 text-axa-red animate-shake",
  neutral: "border-transparent bg-white/45 text-slate-500",
};

const IMAGE_RING: Record<AnswerVariant, string> = {
  idle: "border-transparent hover:border-axa-blue/50",
  selected: "border-axa-blue",
  correct: "border-emerald-500",
  incorrect: "border-axa-red animate-shake",
  neutral: "border-transparent opacity-40",
};

const CAPTION_STYLES: Record<AnswerVariant, string> = {
  idle: "bg-white/90 text-axa-ink",
  selected: "bg-axa-blue text-white",
  correct: "bg-emerald-500 text-white",
  incorrect: "bg-axa-red text-white",
  neutral: "bg-white/80 text-slate-400",
};

/** A single selectable option — used for text answers, crest thumbnails and image tiles. */
export function AnswerButton({
  label,
  image,
  thumb,
  caption,
  variant,
  onClick,
  disabled,
  multiSelect,
  ariaLabel,
}: AnswerButtonProps) {
  const showCorrectIcon = variant === "correct";
  const showIncorrectIcon = variant === "incorrect";

  if (image) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-pressed={variant === "selected"}
        aria-label={ariaLabel ?? caption ?? label ?? "Réponse image"}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-4 transition-all duration-200 focus-visible:outline-none disabled:cursor-not-allowed ${IMAGE_RING[variant]}`}
      >
        <QuizImage src={image} alt={ariaLabel ?? caption ?? label ?? "Option de réponse"} className="h-full" />
        {caption && (
          <span
            className={`absolute inset-x-0 bottom-0 px-3 py-2 text-left text-sm font-bold backdrop-blur-sm ${CAPTION_STYLES[variant]}`}
          >
            {caption}
          </span>
        )}
        {(showCorrectIcon || showIncorrectIcon) && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="absolute right-3 top-3 rounded-full bg-white p-1.5 shadow-lg"
          >
            {showCorrectIcon ? (
              <CheckCircle2 className="h-6 w-6 text-emerald-500" aria-label="Bonne réponse" />
            ) : (
              <XCircle className="h-6 w-6 text-axa-red" aria-label="Mauvaise réponse" />
            )}
          </motion.span>
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={variant === "selected"}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      animate={variant === "correct" ? { scale: [1, 1.04, 1] } : { scale: 1 }}
      transition={variant === "correct" ? { duration: 0.4 } : undefined}
      className={`group relative flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-base font-semibold transition-colors duration-200 focus-visible:outline-none disabled:cursor-not-allowed sm:px-5 sm:py-4 sm:text-lg ${TEXT_STYLES[variant]}`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 ${
          multiSelect ? "rounded-md" : "rounded-full"
        } ${variant === "selected" || variant === "correct" ? "border-current" : "border-slate-300"}`}
      >
        {showCorrectIcon && <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
        {showIncorrectIcon && <XCircle className="h-5 w-5" aria-hidden="true" />}
        {!showCorrectIcon && !showIncorrectIcon && variant === "selected" && (
          <span className="h-2.5 w-2.5 rounded-full bg-current" />
        )}
      </span>

      {thumb && (
        <QuizImage
          src={thumb}
          alt=""
          contain
          className="h-14 w-14 shrink-0 rounded-lg bg-white"
        />
      )}

      <span className="flex-1">{label}</span>
    </motion.button>
  );
}
