"use client";

import { useState } from "react";
import { ArrowRight, User } from "lucide-react";

interface PlayerNameFormProps {
  onStart: (name: string) => void;
}

export function PlayerNameForm({ onStart }: PlayerNameFormProps) {
  const [name, setName] = useState("");
  const trimmed = name.trim();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmed) return;
    onStart(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <label htmlFor="player-name" className="block text-sm font-bold text-axa-mute">
        Ton prénom
      </label>
      <div className="relative">
        <User
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-axa-blue"
          aria-hidden="true"
        />
        <input
          id="player-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex : Messi"
          maxLength={40}
          className="w-full rounded-2xl border-2 border-white/20 bg-white py-4 pl-12 pr-4 text-lg font-semibold text-axa-ink outline-none transition-colors focus:border-axa-red"
        />
      </div>
      <button
        type="submit"
        disabled={!trimmed}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-axa-red px-6 py-4 text-lg font-black text-white shadow-card transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
      >
        Commencer le quiz
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>
      {!trimmed && (
        <p className="text-center text-xs text-axa-mute/60">
          Entre ton prénom pour débloquer le bouton.
        </p>
      )}
    </form>
  );
}
