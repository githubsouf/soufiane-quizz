"use client";

import { PartyPopper } from "lucide-react";
import { PlayerNameForm } from "./PlayerNameForm";
import { HeroMark } from "../illustrations";

interface WelcomeScreenProps {
  onStart: (name: string) => void;
  totalQuestions: number;
}

export function WelcomeScreen({ onStart, totalQuestions }: WelcomeScreenProps) {
  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden rounded-3xl border-2 border-axa-line bg-axa-panel/95 p-8 text-center shadow-card backdrop-blur sm:p-12">
      <div className="relative mb-5">
        <HeroMark />
      </div>

      <p className="relative mb-1 text-sm font-black uppercase tracking-[0.2em] text-axa-red">
        AXA Edition
      </p>
      <h1 className="relative mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">
        Le Quiz de Soufiane
      </h1>

      <p className="relative mb-2 max-w-md text-lg font-medium text-axa-mute">
        Prêt à prouver que tu connais vraiment Soufiane ?
      </p>
      <p className="relative mb-8 flex max-w-md items-center justify-center gap-1.5 text-sm text-axa-mute/70">
        <PartyPopper className="h-4 w-4 shrink-0" aria-hidden="true" />
        Attention, certaines questions sont très sérieuses. Enfin… presque.
      </p>

      <div className="relative w-full max-w-sm">
        <PlayerNameForm onStart={onStart} />
      </div>

      <p className="relative mt-6 text-xs font-medium text-axa-mute/60">
        {totalQuestions} questions · zéro triche possible · beaucoup de mauvaise foi tolérée
      </p>
    </div>
  );
}
