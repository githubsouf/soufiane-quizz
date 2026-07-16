"use client";

import { PeaceScene } from "./PeaceScene";
import { AiCameraScene } from "./AiCameraScene";
import { StockChart } from "./StockChart";

export { PeaceScene } from "./PeaceScene";
export { AiCameraScene } from "./AiCameraScene";
export { StockChart } from "./StockChart";
export { HeroMark } from "./HeroMark";

/**
 * Named illustration keys usable from questions.ts (question.illustration).
 * Add new scenes here to make them available to the config file.
 */
export type IllustrationKey = "stock-chart";

export function QuestionIllustration({ name }: { name: string }) {
  switch (name) {
    case "stock-chart":
      return <StockChart caption="Cours indicatif — la vraie valeur est configurée avant le quiz" />;
    default:
      return null;
  }
}

/** Small celebratory scenes revealed inside AnswerReveal. */
export function RevealAnimation({ name }: { name?: "peace" | "ai-camera" | "none" }) {
  if (name === "peace") return <PeaceScene />;
  if (name === "ai-camera") return <AiCameraScene />;
  return null;
}
