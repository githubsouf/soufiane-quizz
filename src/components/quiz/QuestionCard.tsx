"use client";

import type { ReactNode } from "react";
import { QuizProgress } from "./QuizProgress";
import { QuizImage } from "./QuizImage";
import { QuestionIllustration } from "../illustrations";

interface QuestionCardProps {
  index: number;
  total: number;
  score: number;
  title?: string;
  question: string;
  image?: string;
  illustration?: string;
  children: ReactNode;
}

/** Frame shared by every question: progress bar, kicker, question text, optional visual, answers. */
export function QuestionCard({
  index,
  total,
  score,
  title,
  question,
  image,
  illustration,
  children,
}: QuestionCardProps) {
  return (
    <div className="axa-bar relative w-full overflow-hidden border-2 border-axa-line bg-axa-panel/95 p-6 pl-7 shadow-card backdrop-blur sm:p-10 sm:pl-12">
      <QuizProgress current={index + 1} total={total} score={score} />

      {title && (
        <p className="mb-2 text-sm font-black uppercase tracking-widest text-axa-red">{title}</p>
      )}
      <h2 className="mb-6 font-serif text-2xl font-bold leading-snug text-white sm:text-[2rem]">
        {question}
      </h2>

      {illustration && (
        <div className="mb-6">
          <QuestionIllustration name={illustration} />
        </div>
      )}

      {image && (
        <QuizImage src={image} alt="Illustration de la question" className="mb-6 h-56 w-full sm:h-72" />
      )}

      <div>{children}</div>
    </div>
  );
}
