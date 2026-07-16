import type { PlayerAnswer, QuizAnswer, QuizQuestion } from "@/types/quiz";
import { matchesAnyAnswer } from "./normalize-answer";

/** Only questions that are enabled (or don't set the flag at all) are played. */
export function getActiveQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.filter((q) => q.enabled !== false);
}

/**
 * For "dynamic-stock" questions, the correct option is never hardcoded: it is
 * derived here from `stockConfig.currentPrice` against each answer's `range`.
 * Update the quiz outcome by only changing `currentPrice` in src/data/questions.ts.
 */
export function getStockCorrectAnswerId(question: QuizQuestion): string | null {
  if (question.type !== "dynamic-stock" || !question.stockConfig || !question.answers) {
    return null;
  }
  const { currentPrice } = question.stockConfig;
  const inRange = question.answers.find(
    (a) => a.range && currentPrice >= a.range[0] && currentPrice < a.range[1]
  );
  if (inRange) return inRange.id;
  // Fall back to the catch-all option (no range defined), e.g. "Aucune de ces réponses".
  const catchAll = question.answers.find((a) => !a.range);
  return catchAll ? catchAll.id : null;
}

/** Resolves the effective "correct" flag for an answer, accounting for dynamic-stock questions. */
export function isAnswerMarkedCorrect(question: QuizQuestion, answer: QuizAnswer): boolean {
  if (question.type === "dynamic-stock") {
    return getStockCorrectAnswerId(question) === answer.id;
  }
  return answer.correct;
}

export function getCorrectAnswerIds(question: QuizQuestion): string[] {
  if (!question.answers) return [];
  return question.answers.filter((a) => isAnswerMarkedCorrect(question, a)).map((a) => a.id);
}

interface EvaluationInput {
  question: QuizQuestion;
  selectedAnswerIds: string[];
  textAnswer?: string;
  timedOut?: boolean;
}

/** Central scoring rule for every question type. Keep this as the single source of truth. */
export function evaluateAnswer({
  question,
  selectedAnswerIds,
  textAnswer,
  timedOut,
}: EvaluationInput): boolean {
  switch (question.type) {
    case "multiple-choice":
    case "image-choice":
    case "dynamic-stock": {
      const correctIds = getCorrectAnswerIds(question);
      return selectedAnswerIds.length === 1 && correctIds.includes(selectedAnswerIds[0]);
    }
    case "multiple-correct": {
      const correctIds = getCorrectAnswerIds(question).slice().sort();
      const chosen = selectedAnswerIds.slice().sort();
      return (
        correctIds.length > 0 &&
        chosen.length === correctIds.length &&
        chosen.every((id, i) => id === correctIds[i])
      );
    }
    case "open-text": {
      if (!textAnswer || !question.correctTextAnswers) return false;
      return matchesAnyAnswer(textAnswer, question.correctTextAnswers);
    }
    case "timed-text": {
      if (timedOut) return false;
      if (!textAnswer || !question.correctTextAnswers) return false;
      return matchesAnyAnswer(textAnswer, question.correctTextAnswers);
    }
    default:
      return false;
  }
}

export type AnswerVariant = "idle" | "selected" | "correct" | "incorrect" | "neutral";

/**
 * Single source of truth for how an answer option should look, before and
 * after validation. Used by both AnswerButton (text options) and
 * ImageChoiceQuestion so the two never drift out of sync.
 */
export function getAnswerVariant(
  question: QuizQuestion,
  answer: QuizAnswer,
  selectedIds: string[],
  locked: boolean
): AnswerVariant {
  const isSelected = selectedIds.includes(answer.id);
  if (!locked) return isSelected ? "selected" : "idle";
  const isCorrect = isAnswerMarkedCorrect(question, answer);
  if (isCorrect) return "correct";
  if (isSelected) return "incorrect";
  return "neutral";
}

export function calculateScore(answers: PlayerAnswer[]): number {
  return answers.filter((a) => a.isCorrect).length;
}

export interface ScoreCategory {
  title: string;
  message: string;
  minPercentage: number;
}

/** Ordered from best to worst; the first match (percentage >= minPercentage) wins. */
export const SCORE_CATEGORIES: ScoreCategory[] = [
  {
    minPercentage: 90,
    title: "Expert officiel de Soufiane",
    message: "Un dossier RH pourrait s'appuyer sur ton témoignage.",
  },
  {
    minPercentage: 70,
    title: "Collègue très attentif",
    message: "Tu observes plus que tu ne le laisses paraître en réunion.",
  },
  {
    minPercentage: 50,
    title: "Tu connais Soufiane… un peu",
    message: "Encore quelques pauses café ensemble et ce sera parfait.",
  },
  {
    minPercentage: 30,
    title: "Tu étais vraiment au bureau ?",
    message: "On a des doutes sérieux sur ta présence les mardis.",
  },
  {
    minPercentage: 0,
    title: "Soufiane demande immédiatement une enquête RH",
    message: "Il va falloir revoir toutes les bandes de vidéosurveillance.",
  },
];

export function getScoreCategory(percentage: number): ScoreCategory {
  return (
    SCORE_CATEGORIES.find((c) => percentage >= c.minPercentage) ??
    SCORE_CATEGORIES[SCORE_CATEGORIES.length - 1]
  );
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}min ${seconds.toString().padStart(2, "0")}s`;
}
