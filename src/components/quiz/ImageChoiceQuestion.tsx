"use client";

import type { QuizQuestion } from "@/types/quiz";
import { getAnswerVariant } from "@/lib/quiz-utils";
import { AnswerButton } from "./AnswerButton";

interface ImageChoiceQuestionProps {
  question: QuizQuestion;
  selectedIds: string[];
  locked: boolean;
  onSelect: (id: string) => void;
}

/** Grid of large clickable images (with optional captions). */
export function ImageChoiceQuestion({
  question,
  selectedIds,
  locked,
  onSelect,
}: ImageChoiceQuestionProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {question.answers?.map((answer, i) => (
        <AnswerButton
          key={answer.id}
          image={answer.image}
          caption={answer.text}
          ariaLabel={answer.text ?? `Option ${i + 1}`}
          variant={getAnswerVariant(question, answer, selectedIds, locked)}
          onClick={() => onSelect(answer.id)}
          disabled={locked}
        />
      ))}
    </div>
  );
}
