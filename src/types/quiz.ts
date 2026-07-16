/**
 * Core types for "Le Quiz de Soufiane".
 *
 * Non-developers editing src/data/questions.ts do not need to touch this file.
 * It only describes the *shape* that questions.ts must follow.
 */

export type QuestionType =
  | "multiple-choice"
  | "multiple-correct"
  | "timed-text"
  | "image-choice"
  | "dynamic-stock"
  | "open-text";

/** A single selectable answer (text and/or image based). */
export interface QuizAnswer {
  id: string;
  text?: string;
  image?: string;
  correct: boolean;
  /**
   * Only used by "dynamic-stock" questions: the price range (in euros, inclusive
   * lower bound / exclusive upper bound) this option represents. When present,
   * `correct` is ignored and recomputed at runtime from stockConfig.currentPrice.
   * Leave `range` undefined for a catch-all option such as "Aucune de ces réponses".
   */
  range?: [number, number];
}

/** Manually configurable data backing the "dynamic-stock" question type. */
export interface StockQuestionConfig {
  ticker: string;
  currentPrice: number;
  /** Human readable date/time string shown to players, e.g. "15/07/2026 09:00". */
  lastUpdated: string;
}

export interface QuizQuestion {
  id: number;
  /** Set to false to hide a draft question from the game without deleting it. Defaults to true. */
  enabled?: boolean;
  type: QuestionType;
  /** Small kicker shown above the question, e.g. "RÉFLÉCHIS VITE !". */
  title?: string;
  question: string;
  /** Optional image shown above the question text (not one image per answer). */
  image?: string;
  /** Optional named animated SVG illustration shown above the question (see illustrations registry). */
  illustration?: string;
  answers?: QuizAnswer[];
  /** For "open-text" and "timed-text": list of accepted answers (normalized before comparison). */
  correctTextAnswers?: string[];
  /** Seconds allowed for "timed-text" questions. */
  timeLimit?: number;
  explanation?: string;
  correctMessage?: string;
  incorrectMessage?: string;
  /** Shown only for timed questions when the clock runs out before validation. */
  timeoutMessage?: string;
  /** Image revealed together with the answer, used as visual "proof". */
  proofImage?: string;
  /** Show the full proof image without cropping (object-contain). Use for portrait/tall photos. */
  proofImageContain?: boolean;
  /** Extra message revealed only after validation (e.g. the Q5 peace message). */
  hiddenReveal?: string;
  /** Config for "dynamic-stock" questions. */
  stockConfig?: StockQuestionConfig;
  /** Optional small celebratory animation keyed by name, rendered in AnswerReveal. */
  funAnimation?: "peace" | "ai-camera" | "none";
}

/** What the player actually did on a given question, kept for scoring + review. */
export interface PlayerAnswer {
  questionId: number;
  selectedAnswerIds: string[];
  textAnswer?: string;
  isCorrect: boolean;
  timedOut?: boolean;
  timeTakenMs?: number;
}

export interface QuizResultSummary {
  playerName: string;
  score: number;
  total: number;
  percentage: number;
  durationMs: number;
  savedAt: string;
}
