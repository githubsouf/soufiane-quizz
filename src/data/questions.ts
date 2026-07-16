import type { QuizQuestion } from "@/types/quiz";

/**
 * ============================================================================
 *  LE QUIZ DE SOUFIANE — question configuration
 * ============================================================================
 *
 *  This is the ONLY file you should need to touch to change the game.
 *  No coding knowledge required — just follow the patterns below.
 *
 *  HOW TO EDIT A QUESTION
 *  -----------------------
 *  - `question`   : the text shown to players.
 *  - `answers`    : the list of options. Set `correct: true` on the right one(s).
 *  - `correctMessage` / `incorrectMessage` : the funny feedback shown after validation.
 *  - `proofImage` : path to an image shown after validation (put files in
 *                   public/images/quiz/ and reference them as "/images/quiz/xxx.jpg").
 *                   If the file doesn't exist yet, the app shows a clean placeholder
 *                   instead of crashing — so it's safe to reference images you
 *                   haven't added yet.
 *  - `enabled`    : set to `false` to remove a question from the game without
 *                   deleting it (see Question 17 at the bottom).
 *
 *  Everything marked "// TODO" below is a value Soufiane should confirm/replace
 *  before the real game night.
 * ============================================================================
 */

export const questions: QuizQuestion[] = [
  // ---------------------------------------------------------------------------
  // Question 1
  // ---------------------------------------------------------------------------
  // Image-choice: four real photos with captions. The correct tile is the
  // mountain. To swap a photo, replace the file in public/images/quiz/.
  {
    id: 1,
    type: "image-choice",
    question: "Je préfère :",
    answers: [
      { id: "q1-a", text: "La plage", image: "/images/quiz/q1-beach.jpg", correct: false },
      { id: "q1-b", text: "La forêt", image: "/images/quiz/q1-forest.jpg", correct: false },
      { id: "q1-c", text: "La montagne", image: "/images/quiz/q1-mountain.jpg", correct: true },
      { id: "q1-d", text: "La ville", image: "/images/quiz/q1-city.jpg", correct: false },
    ],
    correctMessage: "Bien joué ! Soufiane choisit la montagne.",
    incorrectMessage: "Non ! La montagne gagne toujours.",
  },

  // ---------------------------------------------------------------------------
  // Question 2
  // ---------------------------------------------------------------------------
  {
    id: 2,
    type: "multiple-choice",
    question: "Quel pays Soufiane n'a-t-il jamais visité ?",
    answers: [
      { id: "q2-a", text: "Le Togo", correct: false },
      { id: "q2-b", text: "L'Italie", correct: false },
      { id: "q2-c", text: "La Côte d'Ivoire", correct: false },
      { id: "q2-d", text: "Le Danemark", correct: true },
    ],
    correctMessage: "Exact ! Le Danemark est toujours sur la liste.",
    incorrectMessage: "Perdu ! Celui-là, Soufiane l'a déjà coché sur sa liste.",
  },

  // ---------------------------------------------------------------------------
  // Question 3
  // ---------------------------------------------------------------------------
  {
    id: 3,
    type: "multiple-choice",
    question: "Quel est le club de football préféré de Soufiane ?",
    // Each answer shows the club crest as a small thumbnail next to its name.
    answers: [
      { id: "q3-a", text: "FC Barcelona", image: "/images/quiz/clubs/barca.png", correct: true },
      { id: "q3-b", text: "PSG", image: "/images/quiz/clubs/psg.png", correct: false },
      { id: "q3-c", text: "Real Madrid", image: "/images/quiz/clubs/real.png", correct: false },
      { id: "q3-d", text: "Liverpool", image: "/images/quiz/clubs/liverpool.png", correct: false },
    ],
    correctMessage: "Visca Barça !",
    incorrectMessage: "Carton rouge. Il fallait répondre Barça.",
  },

  // ---------------------------------------------------------------------------
  // Question 4
  // ---------------------------------------------------------------------------
  {
    id: 4,
    type: "multiple-choice",
    question: "Quel était le score final du match entre le Japon et les Pays-Bas ?",
    answers: [
      { id: "q4-a", text: "0–0", correct: false },
      { id: "q4-b", text: "2–1", correct: false },
      { id: "q4-c", text: "2–2", correct: true },
      { id: "q4-d", text: "4–0", correct: false },
    ],
    correctMessage: "Mémoire de foot parfaite !",
    incorrectMessage: "Mauvais score — il va falloir revoir les résumés.",
  },

  // ---------------------------------------------------------------------------
  // Question 5 — multiple-correct. Both Maroc AND Sénégal must be selected.
  // The hiddenReveal message only appears after the player validates, so it
  // never gives away that two answers are correct in advance.
  // ---------------------------------------------------------------------------
  {
    id: 5,
    type: "multiple-correct",
    question: "Qui a gagné la Coupe d'Afrique 2025 ?",
    answers: [
      { id: "q5-a", text: "Maroc", correct: true },
      { id: "q5-b", text: "Sénégal", correct: true },
      { id: "q5-c", text: "Italie", correct: false },
    ],
    correctMessage: "Diplomatie parfaite : les deux vainqueurs sont là.",
    incorrectMessage: "Il manque au moins un vainqueur (ou tu en as trop coché).",
    hiddenReveal:
      "Le Maroc et le Sénégal sont tous les deux corrects. On veut la paix, du beau football et beaucoup d'amour. ❤️⚽",
    funAnimation: "peace",
  },

  // ---------------------------------------------------------------------------
  // Question 6 — dynamic-stock. The correct range is NEVER hardcoded in the
  // component: it's computed from `stockConfig.currentPrice` (see
  // src/lib/quiz-utils.ts -> getStockCorrectAnswerId).
  //
  // TO UPDATE BEFORE THE QUIZ: change `currentPrice` and `lastUpdated` below
  // to the real AXA share price just before the game starts. Everything else
  // (which range lights up as correct) updates itself automatically.
  //
  // Later, `currentPrice` could be wired to a free stock API (e.g. a scheduled
  // fetch to a service like stooq.com or Yahoo Finance) — swap the hardcoded
  // number for that fetched value, the scoring logic doesn't need to change.
  // ---------------------------------------------------------------------------
  {
    id: 6,
    type: "dynamic-stock",
    question: "Dans quelle fourchette se situe l'action AXA aujourd'hui ?",
    // Decorative animated AXA chart (no exact price shown, so it doesn't give
    // away the correct range).
    illustration: "stock-chart",
    stockConfig: {
      ticker: "CS.PA",
      currentPrice: 44.2, // TODO: update with the real price just before the quiz
      lastUpdated: "À mettre à jour avant le quiz",
    },
    answers: [
      { id: "q6-a", text: "41 – 43 €", correct: false, range: [41, 43] },
      { id: "q6-b", text: "43 – 45 €", correct: false, range: [43, 45] },
      { id: "q6-c", text: "45 – 46 €", correct: false, range: [45, 46] },
      { id: "q6-d", text: "Aucune de ces réponses", correct: false },
    ],
    correctMessage: "Bien vu, l'action est bien dans cette fourchette.",
    incorrectMessage: "Raté ! Regarde encore une fois avant d'investir tes économies.",
  },

  // ---------------------------------------------------------------------------
  // Question 7
  // ---------------------------------------------------------------------------
  {
    id: 7,
    type: "multiple-choice",
    question: "If AI took all jobs, what would Soufiane become?",
    answers: [
      { id: "q7-a", text: "Kings League footballer", correct: true },
      { id: "q7-b", text: "Homme de ménage des serveurs de l'IA", correct: false },
      { id: "q7-d", text: "Chef de restaurant", correct: false },
      { id: "q7-e", text: "AI Research Specialist", correct: false },
    ],
    correctMessage: "Kings League contract incoming…",
    incorrectMessage: "Soufiane refuse de laisser l'IA prendre sa carrière de footballeur.",
  },

  // ---------------------------------------------------------------------------
  // Question 8 — multiple choice built from the real room names on the AXA
  // directory sign (Antonin Rejcha, Ferdinand Ries, Domenico Scarlatti, ...).
  // The sign photo is revealed as proof AFTER answering.
  // TODO: Soufiane to confirm "Ferdinand Ries" is the room physically to the
  // right of "Rejcha" (it is the next one listed on the sign).
  // ---------------------------------------------------------------------------
  {
    id: 8,
    type: "multiple-choice",
    question: "Quel est le nom de la salle de réunion située à gauche de Rejcha ?",
    answers: [
      { id: "q8-a", text: "Ferdinand Ries", correct: true }, // TODO: confirm with Soufiane
      { id: "q8-b", text: "Domenico Scarlatti", correct: false },
      { id: "q8-c", text: "Camille Saint-Saëns", correct: false },
      { id: "q8-d", text: "Josef Suk", correct: false },
    ],
    proofImage: "/images/quiz/q8-proof.jpg",
    correctMessage: "Exact, c'est bien la salle Ferdinand Ries.",
    incorrectMessage: "Raté, regarde la plaque des salles à côté de l'ascenseur.",
  },

  // ---------------------------------------------------------------------------
  // Question 9
  // ---------------------------------------------------------------------------
  {
    id: 9,
    type: "multiple-choice",
    question:
      "Dans le couloir, près de l'ascenseur que nous utilisons pour descendre à la cantine, quel super-héros est dessiné sur le mur à côté de Notre-Dame de Paris ?",
    answers: [
      { id: "q9-a", text: "Spider-Man", correct: true },
      { id: "q9-b", text: "Iron Man", correct: false },
      { id: "q9-c", text: "Hulk", correct: false },
      { id: "q9-d", text: "Il n'y a aucun super-héros dessiné", correct: false },
    ],
    proofImage: "/images/quiz/q9-proof.jpg",
    proofImageContain: true, // portrait photo — show the whole Spider-Man mural
    correctMessage: "Bien vu ! Tu observes vraiment les murs d'AXA.",
    incorrectMessage: "Il va falloir regarder autour de toi la prochaine fois que tu vas à la cantine.",
  },

  // ---------------------------------------------------------------------------
  // Question 10 — image-choice. The correct seat is marked in the data, not in
  // the component, so swapping the photos or the correct answer never requires
  // touching any component code.
  // TODO: Replace with the actual correct seat if it ever changes.
  // ---------------------------------------------------------------------------
  {
    id: 10,
    type: "image-choice",
    question: "Où Soufiane s'assoit-il le plus souvent lorsqu'il est chez AXA ?",
    answers: [
      { id: "q10-a", image: "/images/quiz/q10-seat-1.jpg", correct: true }, // TODO: Replace with the actual correct seat.
      { id: "q10-b", image: "/images/quiz/q10-seat-2.jpg", correct: false },
      { id: "q10-c", image: "/images/quiz/q10-seat-3.jpg", correct: false },
      { id: "q10-d", image: "/images/quiz/q10-seat-4.jpg", correct: false },
    ],
    correctMessage: "C'est exactement sa place favorite.",
    incorrectMessage: "Non, il ne s'assoit jamais là.",
  },

  // ---------------------------------------------------------------------------
  // Question 11
  // ---------------------------------------------------------------------------
  {
    id: 11,
    type: "multiple-choice",
    question: "Dans quel type de quiz Soufiane échoue-t-il presque toujours ?",
    answers: [
      { id: "q11-a", text: "Géographie", correct: false },
      { id: "q11-b", text: "Musique ou histoire de la culture", correct: true },
      { id: "q11-c", text: "Sport", correct: false },
      { id: "q11-d", text: "Culture générale", correct: false },
    ],
    correctMessage: "Exact. Ne lui demande surtout pas de reconnaître une chanson.",
    incorrectMessage: "Non, celui-là il le réussit étonnamment bien.",
  },

  // ---------------------------------------------------------------------------
  // Question 12 — timed-text. 10 second countdown, must answer "144" before
  // time runs out. Answering correctly after the timer hits 0 still counts as
  // wrong (see evaluateAnswer() in src/lib/quiz-utils.ts).
  // ---------------------------------------------------------------------------
  {
    id: 12,
    type: "timed-text",
    title: "RÉFLÉCHIS VITE !",
    question: "Combien font 12 × 12 ?",
    timeLimit: 10,
    correctTextAnswers: ["144"],
    correctMessage: "Rapide et efficace : 144 !",
    timeoutMessage: "Trop lent ! Même avec la bonne réponse, le chrono a gagné.",
    incorrectMessage: "La pression était trop forte.",
  },

  // ---------------------------------------------------------------------------
  // Question 13
  // ---------------------------------------------------------------------------
  {
    id: 13,
    type: "multiple-choice",
    question: "Quel est le chiffre porte-bonheur de Soufiane ?",
    answers: [
      { id: "q13-a", text: "11", correct: false },
      { id: "q13-b", text: "77", correct: false },
      { id: "q13-c", text: "4", correct: true },
      { id: "q13-d", text: "68", correct: false },
    ],
    correctMessage: "Exact ! Le 4 est son chiffre porte-bonheur.",
    incorrectMessage: "Non, son chiffre porte-bonheur c'est le 4.",
  },

  // ---------------------------------------------------------------------------
  // Question 14
  // ---------------------------------------------------------------------------
  {
    id: 14,
    type: "multiple-choice",
    question:
      "Quand Soufiane arrive au restaurant et consulte le menu, quelle est la première chose qu'il fait ?",
    image: "/images/quiz/q14-restaurant.jpg",
    answers: [
      { id: "q14-a", text: "Demander de l'eau", correct: false },
      { id: "q14-b", text: "Discuter des plats avec ses collègues", correct: false },
      { id: "q14-c", text: "Demander à ChatGPT de lui montrer des images des plats", correct: true },
      { id: "q14-d", text: "Prendre une photo du restaurant pour Snapchat", correct: false },
    ],
    correctMessage: "Exact ! Aucune commande avant validation visuelle par ChatGPT.",
    incorrectMessage: "Non. Soufiane doit d'abord voir à quoi ressemble chaque plat.",
    hiddenReveal: "Validation visuelle par ChatGPT terminée. Bon appétit !",
    funAnimation: "ai-camera",
  },

  // ---------------------------------------------------------------------------
  // Question 15 — proof photo shows both the sofa color (this question) and
  // the wallpaper text (question 16).
  // ---------------------------------------------------------------------------
  // Note: the couch photo is intentionally shown only AFTER answering (as proof),
  // otherwise it would give away that the couch is blue.
  {
    id: 15,
    type: "multiple-choice",
    question: "Quelle est la couleur du canapé dans le coffee spot ?",
    answers: [
      { id: "q15-a", text: "Bleu", correct: true },
      { id: "q15-b", text: "Rouge", correct: false },
      { id: "q15-c", text: "Violet", correct: false },
      { id: "q15-d", text: "Jaune", correct: false },
    ],
    proofImage: "/images/quiz/coffee-spot.jpg",
    correctMessage: "Bien vu, c'est le bleu du coffee spot.",
    incorrectMessage: "Non, retourne t'asseoir cinq minutes pour vérifier.",
  },

  // ---------------------------------------------------------------------------
  // Question 16
  // ---------------------------------------------------------------------------
  {
    id: 16,
    type: "multiple-choice",
    question: "Qu'est-ce qui est écrit sur l'affiche du coffee spot ?",
    answers: [
      { id: "q16-a", text: "Customer First", correct: false },
      { id: "q16-b", text: "Ideas Over Titles", correct: true },
      { id: "q16-c", text: "One AXA", correct: false },
      { id: "q16-d", text: "Intégrité", correct: false },
    ],
    proofImage: "/images/quiz/q16-proof.jpg",
    correctMessage: "Exact : Ideas Over Titles.",
    incorrectMessage: "Non, relis le mur la prochaine fois que tu prends un café.",
  },

  // ---------------------------------------------------------------------------
  // Question 17 — draft, disabled. The quiz automatically skips any question
  // with `enabled: false`. Flip it to `true` (and fill in real content) to
  // include it in the game.
  // ---------------------------------------------------------------------------
  {
    id: 17,
    enabled: false,
    type: "multiple-choice",
    question: "Question 17 à ajouter",
    answers: [],
  },
];
