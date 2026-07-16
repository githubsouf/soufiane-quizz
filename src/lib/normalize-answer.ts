/**
 * Normalizes free-text answers so comparisons are forgiving of the ways
 * people actually type ("Ferdinand Ries", "ferdinand ries", " Ries ", "ries").
 *
 * Strips accents, case, apostrophes/hyphens/punctuation, and collapses whitespace.
 */
export function normalizeAnswer(input: string): string {
  return input
    .normalize("NFD")
    .replace(new RegExp("[\\u0300-\\u036f]", "g"), "") // strip accents (combining diacritical marks)
    .toLowerCase()
    .replace(new RegExp("[\\u0027\\u2018\\u2019\\u02BC\\-_.]", "g"), " ") // apostrophes/hyphens/dots -> space
    .replace(/[^a-z0-9\s]/g, "") // drop any other punctuation
    .replace(/\s+/g, " ")
    .trim();
}

/** True if `input` matches any of `accepted` once both sides are normalized. */
export function matchesAnyAnswer(input: string, accepted: string[]): boolean {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) return false;
  return accepted.some((candidate) => normalizeAnswer(candidate) === normalizedInput);
}
