"use client";

import { CheckCircle2, XCircle, Clock3 } from "lucide-react";
import type { PlayerAnswer, QuizQuestion } from "@/types/quiz";
import { getCorrectAnswerIds } from "@/lib/quiz-utils";

interface ReviewAnswersProps {
  questions: QuizQuestion[];
  answers: PlayerAnswer[];
}

function labelForIds(question: QuizQuestion, ids: string[]): string {
  if (!question.answers || ids.length === 0) return "—";
  return ids
    .map((id) => {
      const answer = question.answers?.find((a) => a.id === id);
      if (!answer) return "—";
      return answer.text ?? (answer.image ? "Image sélectionnée" : "—");
    })
    .join(" + ");
}

export function ReviewAnswers({ questions, answers }: ReviewAnswersProps) {
  return (
    <div className="w-full space-y-3 text-left">
      {questions.map((question) => {
        const playerAnswer = answers.find((a) => a.questionId === question.id);
        if (!playerAnswer) return null;

        const isTextType = question.type === "open-text" || question.type === "timed-text";
        const yourAnswer = isTextType
          ? playerAnswer.textAnswer?.trim() || "(pas de réponse)"
          : labelForIds(question, playerAnswer.selectedAnswerIds);
        const correctAnswer = isTextType
          ? question.correctTextAnswers?.[0] ?? "—"
          : labelForIds(question, getCorrectAnswerIds(question));

        return (
          <div
            key={question.id}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-bold text-slate-700">
                Q{question.id}. {question.question}
              </p>
              {playerAnswer.timedOut ? (
                <Clock3 className="h-5 w-5 shrink-0 text-amber-500" aria-label="Temps écoulé" />
              ) : playerAnswer.isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-label="Correct" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-axa-red" aria-label="Incorrect" />
              )}
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Ta réponse : <span className="font-semibold text-slate-700">{yourAnswer}</span>
            </p>
            {!playerAnswer.isCorrect && (
              <p className="mt-1 text-sm text-slate-500">
                Bonne réponse : <span className="font-semibold text-emerald-600">{correctAnswer}</span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
