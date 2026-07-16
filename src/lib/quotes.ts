/**
 * Extra one-liners shown under the main feedback message, picked at random.
 * Purely decorative — edit or add your own freely, one string per line.
 */
export const CORRECT_QUOTES = [
  "Un vrai détective de la salle de pause.",
  "Le RH aurait dû t'embaucher comme espion.",
  "Ton dossier de candidature au poste de biographe de Soufiane est accepté.",
  "Niveau observation : agent secret confirmé.",
  "Soufiane hoche la tête, impressionné (en secret).",
  "Ce niveau de détail devrait être sur ton CV.",
  "Même Google Maps n'aurait pas fait mieux.",
  "Tu mérites une médaille en chocolat.",
];

export const INCORRECT_QUOTES = [
  "On note ça dans le dossier RH... pour rire, bien sûr.",
  "Retour obligatoire à la machine à café pour révisions.",
  "Un peu plus d'attention la prochaine fois, collègue.",
  "Soufiane range discrètement une preuve à charge.",
  "Ce n'est pas grave, personne ne regarde le classement (si).",
  "La légende dit que la bonne réponse était juste là.",
  "Un café serré et on retente la question.",
  "Presque... enfin, pas vraiment.",
];

export function pickQuote(pool: string[]): string {
  return pool[Math.floor(Math.random() * pool.length)];
}
