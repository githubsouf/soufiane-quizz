"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PlayerAnswer, QuizQuestion } from "@/types/quiz";
import { questions } from "@/data/questions";
import {
  calculateScore,
  evaluateAnswer,
  getActiveQuestions,
  getAnswerVariant,
} from "@/lib/quiz-utils";
import { Background } from "./Background";
import { WelcomeScreen } from "./WelcomeScreen";
import { QuestionCard } from "./QuestionCard";
import { AnswerButton } from "./AnswerButton";
import { ImageChoiceQuestion } from "./ImageChoiceQuestion";
import { CountdownTimer } from "./CountdownTimer";
import { AnswerReveal } from "./AnswerReveal";
import { ScoreScreen } from "./ScoreScreen";
import { ConfettiEffect } from "./ConfettiEffect";

const activeQuestions: QuizQuestion[] = getActiveQuestions(questions);
const BEST_SCORE_KEY = "quiz-soufiane-best-score";

type View = "welcome" | "playing" | "score";

export function QuizGame() {
  const [view, setView] = useState<View>("welcome");
  const [playerName, setPlayerName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [textInput, setTextInput] = useState("");
  const [locked, setLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [lastIsCorrect, setLastIsCorrect] = useState(false);
  const [playerAnswers, setPlayerAnswers] = useState<PlayerAnswer[]>([]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);

  const currentQuestion = activeQuestions[currentIndex];
  const isLastQuestion = currentIndex === activeQuestions.length - 1;
  const score = calculateScore(playerAnswers);

  const canValidate =
    currentQuestion.type === "open-text" || currentQuestion.type === "timed-text"
      ? textInput.trim().length > 0
      : selectedIds.length > 0;

  function handleStart(name: string) {
    setPlayerName(name);
    setView("playing");
    setStartedAt(Date.now());
  }

  function handleToggleSelect(id: string) {
    if (locked) return;
    if (currentQuestion.type === "multiple-correct") {
      setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    } else {
      setSelectedIds([id]);
    }
  }

  function commitAnswer(forcedTimedOut = false) {
    const isCorrect = evaluateAnswer({
      question: currentQuestion,
      selectedAnswerIds: selectedIds,
      textAnswer: textInput,
      timedOut: forcedTimedOut,
    });
    const answer: PlayerAnswer = {
      questionId: currentQuestion.id,
      selectedAnswerIds: selectedIds,
      textAnswer: textInput || undefined,
      isCorrect,
      timedOut: forcedTimedOut,
    };
    setPlayerAnswers((prev) => [...prev, answer]);
    setLocked(true);
    setLastIsCorrect(isCorrect);
    if (isCorrect) setConfettiTrigger((t) => t + 1);
  }

  function handleValidate() {
    if (locked || !canValidate) return;
    commitAnswer(false);
  }

  function handleTimeExpire() {
    if (locked) return;
    setTimedOut(true);
    commitAnswer(true);
  }

  function handleNext() {
    if (isLastQuestion) {
      finalize();
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIds([]);
    setTextInput("");
    setLocked(false);
    setTimedOut(false);
  }

  function finalize() {
    const finishTime = Date.now();
    setFinishedAt(finishTime);
    const finalScore = calculateScore(playerAnswers);
    const total = activeQuestions.length;
    const percentage = total > 0 ? Math.round((finalScore / total) * 100) : 0;

    let newBest = false;
    try {
      const prevRaw = window.localStorage.getItem(BEST_SCORE_KEY);
      const prev = prevRaw ? (JSON.parse(prevRaw) as { percentage: number }) : null;
      if (!prev || percentage > prev.percentage) {
        newBest = true;
        window.localStorage.setItem(
          BEST_SCORE_KEY,
          JSON.stringify({
            playerName,
            score: finalScore,
            total,
            percentage,
            savedAt: new Date().toISOString(),
          })
        );
      }
    } catch {
      // localStorage unavailable (private browsing, etc.) — safe to ignore.
    }

    setIsNewBest(newBest);
    setView("score");
  }

  function handleReplay() {
    setView("welcome");
    setPlayerName("");
    setCurrentIndex(0);
    setSelectedIds([]);
    setTextInput("");
    setLocked(false);
    setTimedOut(false);
    setPlayerAnswers([]);
    setStartedAt(null);
    setFinishedAt(null);
    setConfettiTrigger(0);
    setIsNewBest(false);
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleValidate();
  }

  if (view === "welcome") {
    return (
      <>
        <Background />
        <div className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4 py-10">
          <WelcomeScreen onStart={handleStart} totalQuestions={activeQuestions.length} />
        </div>
      </>
    );
  }

  if (view === "score") {
    return (
      <>
        <Background />
        <div className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4 py-10">
        <ScoreScreen
          playerName={playerName}
          score={score}
          total={activeQuestions.length}
          durationMs={(finishedAt ?? Date.now()) - (startedAt ?? Date.now())}
          questions={activeQuestions}
          answers={playerAnswers}
          isNewBest={isNewBest}
          onReplay={handleReplay}
        />
        </div>
      </>
    );
  }

  return (
    <>
      <Background />
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-4 py-10">
      <ConfettiEffect trigger={confettiTrigger} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <QuestionCard
            index={currentIndex}
            total={activeQuestions.length}
            score={score}
            title={currentQuestion.title}
            question={currentQuestion.question}
            image={currentQuestion.image}
            illustration={currentQuestion.illustration}
          >
            <form onSubmit={handleFormSubmit}>
              {renderAnswerArea({
                question: currentQuestion,
                selectedIds,
                locked,
                timedOut,
                textInput,
                onSelect: handleToggleSelect,
                onTextChange: setTextInput,
                onTimeExpire: handleTimeExpire,
              })}

              {!locked && (
                <button
                  type="submit"
                  disabled={!canValidate}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-axa-red px-6 py-4 text-lg font-black text-white shadow-card transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                >
                  Valider ma réponse
                </button>
              )}
            </form>

            {locked && (
              <AnswerReveal
                isCorrect={lastIsCorrect}
                timedOut={timedOut}
                correctMessage={currentQuestion.correctMessage}
                incorrectMessage={currentQuestion.incorrectMessage}
                timeoutMessage={currentQuestion.timeoutMessage}
                explanation={currentQuestion.explanation}
                proofImage={currentQuestion.proofImage}
                proofImageContain={currentQuestion.proofImageContain}
                hiddenReveal={currentQuestion.hiddenReveal}
                funAnimation={currentQuestion.funAnimation}
                isLastQuestion={isLastQuestion}
                onNext={handleNext}
              />
            )}
          </QuestionCard>
        </motion.div>
      </AnimatePresence>
      </div>
    </>
  );
}

interface AnswerAreaProps {
  question: QuizQuestion;
  selectedIds: string[];
  locked: boolean;
  timedOut: boolean;
  textInput: string;
  onSelect: (id: string) => void;
  onTextChange: (value: string) => void;
  onTimeExpire: () => void;
}

function renderAnswerArea({
  question,
  selectedIds,
  locked,
  timedOut,
  textInput,
  onSelect,
  onTextChange,
  onTimeExpire,
}: AnswerAreaProps) {
  switch (question.type) {
    case "multiple-choice":
    case "dynamic-stock":
      return (
        <div className="space-y-3">
          {question.type === "dynamic-stock" && question.stockConfig && (
            <p className="mb-1 text-xs font-semibold text-axa-mute">
              {question.stockConfig.ticker} — cours configuré le {question.stockConfig.lastUpdated}
            </p>
          )}
          {question.answers?.map((a) => (
            <AnswerButton
              key={a.id}
              label={a.text}
              thumb={a.image}
              variant={getAnswerVariant(question, a, selectedIds, locked)}
              onClick={() => onSelect(a.id)}
              disabled={locked}
            />
          ))}
        </div>
      );

    case "multiple-correct":
      return (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-axa-mute">
            Plusieurs réponses possibles
          </p>
          {question.answers?.map((a) => (
            <AnswerButton
              key={a.id}
              label={a.text}
              multiSelect
              variant={getAnswerVariant(question, a, selectedIds, locked)}
              onClick={() => onSelect(a.id)}
              disabled={locked}
            />
          ))}
        </div>
      );

    case "image-choice":
      return (
        <ImageChoiceQuestion
          question={question}
          selectedIds={selectedIds}
          locked={locked}
          onSelect={onSelect}
        />
      );

    case "open-text":
      return (
        <div>
          <label htmlFor="quiz-text-answer" className="sr-only">
            Ta réponse
          </label>
          <input
            id="quiz-text-answer"
            type="text"
            value={textInput}
            onChange={(e) => onTextChange(e.target.value)}
            disabled={locked}
            placeholder="Ta réponse…"
            autoComplete="off"
            className="w-full rounded-2xl border-2 border-slate-200 px-5 py-4 text-lg font-semibold text-slate-900 outline-none transition-colors focus:border-axa-blue disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>
      );

    case "timed-text":
      return (
        <div className="space-y-4">
          <CountdownTimer
            seconds={question.timeLimit ?? 10}
            running={!locked}
            onExpire={onTimeExpire}
          />
          <label htmlFor="quiz-timed-answer" className="sr-only">
            Ta réponse
          </label>
          <input
            id="quiz-timed-answer"
            type="text"
            inputMode="numeric"
            value={textInput}
            onChange={(e) => onTextChange(e.target.value)}
            disabled={locked || timedOut}
            placeholder="Ta réponse…"
            autoComplete="off"
            className="w-full rounded-2xl border-2 border-slate-200 px-5 py-4 text-lg font-semibold text-slate-900 outline-none transition-colors focus:border-axa-blue disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>
      );

    default:
      return null;
  }
}
