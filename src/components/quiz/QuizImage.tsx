"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface QuizImageProps {
  src?: string;
  alt: string;
  className?: string;
  /** object-contain instead of cover (good for logos/crests with transparency). */
  contain?: boolean;
  /** Minimal placeholder (icon only) for small thumbnails. */
  compact?: boolean;
  /** Load eagerly (used for proof images that must appear instantly with the result). */
  priority?: boolean;
}

/**
 * Drop-in image with automatic, non-crashing placeholder when `src` is
 * missing or fails to load — so referencing a photo before it exists in
 * public/images/quiz/ never breaks the app.
 */
export function QuizImage({ src, alt, className = "", contain, compact, priority }: QuizImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (compact) {
      return (
        <div
          className={`flex items-center justify-center rounded-lg border border-dashed border-axa-blue/25 bg-axa-blue/5 ${className}`}
          aria-label={alt}
        >
          <ImageOff className="h-4 w-4 text-axa-blue/40" aria-hidden="true" />
        </div>
      );
    }
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-axa-blue/25 bg-axa-blue/5 p-6 text-center ${className}`}
      >
        <ImageOff className="h-8 w-8 text-axa-blue/40" aria-hidden="true" />
        <p className="text-sm font-medium text-axa-blue/50">
          Image à ajouter dans {src ?? "/public/images/quiz/…"}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${contain ? "" : "bg-slate-100"} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className={contain ? "object-contain p-1" : "object-cover"}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
