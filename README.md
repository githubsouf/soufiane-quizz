# Le Quiz de Soufiane — AXA Edition

Un quiz interactif, façon Kahoot, pour tester ce que les collègues savent vraiment
de Soufiane. Next.js + TypeScript + Tailwind, sans base de données, sans compte,
sans API payante. Tout est éditable dans un seul fichier.

## 1. Installer et lancer

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000). C'est tout.

Pour une build de production (utile avant de déployer) :

```bash
npm run build
npm run start
```

## 2. Éditer les questions (aucune compétence technique requise)

Tout se passe dans **[src/data/questions.ts](src/data/questions.ts)**. Chaque
question est un bloc du type :

```ts
{
  id: 11,
  type: "multiple-choice",
  question: "Dans quel type de quiz Soufiane échoue-t-il presque toujours ?",
  answers: [
    { id: "q11-a", text: "Géographie", correct: false },
    { id: "q11-b", text: "Musique ou histoire de la culture", correct: true }, // <- la bonne
    { id: "q11-c", text: "Sport", correct: false },
    { id: "q11-d", text: "Culture générale", correct: false },
  ],
  correctMessage: "Exact. Ne lui demande surtout pas de reconnaître une chanson.",
  incorrectMessage: "Non, celui-là il le réussit étonnamment bien.",
}
```

Astuce : pour afficher une petite image à côté d'une réponse texte (comme les
blasons de foot en Question 3), ajoute simplement `image: "/images/quiz/…"` à
l'option. Pour une question 100 % images (comme la Question 1), utilise
`type: "image-choice"` avec une `image` et un `text` (la légende) par option.

### Changer une bonne réponse

Cherche la question, puis change quel objet a `correct: true` (mets bien
`correct: false` sur les autres options du même groupe).

### Changer le texte, l'humour, les messages

Modifie directement les chaînes de caractères (`question`, `correctMessage`,
`incorrectMessage`, `explanation`, `hiddenReveal`...). Garde les guillemets
`"..."` autour du texte.

### Ajouter une image preuve

1. Dépose ton fichier dans `public/images/quiz/` (ex : `ma-photo.jpg`).
2. Référence-la dans la question : `proofImage: "/images/quiz/ma-photo.jpg"`.

Si le fichier n'existe pas encore, l'application affiche proprement
« Image à ajouter dans /public/images/quiz/… » au lieu de planter — tu peux
donc préparer le texte des questions avant d'avoir toutes les photos.

### Remplacer les 4 photos de sièges (Question 10)

Remplace simplement les fichiers :

- `public/images/quiz/q10-seat-1.jpg` (actuellement marqué comme le bon siège)
- `public/images/quiz/q10-seat-2.jpg`
- `public/images/quiz/q10-seat-3.jpg`
- `public/images/quiz/q10-seat-4.jpg`

Pour changer quelle photo est la bonne réponse, va dans `questions.ts`,
question `id: 10`, et déplace `correct: true` sur l'option voulue (repère le
commentaire `// TODO: Replace with the actual correct seat.`).

### Mettre à jour le cours de l'action AXA (Question 6)

Dans `questions.ts`, question `id: 6`, modifie :

```ts
stockConfig: {
  ticker: "CS.PA",
  currentPrice: 44.2,          // <- mets le cours réel juste avant le quiz
  lastUpdated: "À mettre à jour avant le quiz", // <- date/heure du relevé
},
```

La bonne fourchette (41–43 €, 43–45 €, 45–46 €, ou « Aucune de ces réponses »)
est recalculée automatiquement à partir de `currentPrice` — tu n'as jamais
besoin de toucher au code des composants. La logique vit dans
[src/lib/quiz-utils.ts](src/lib/quiz-utils.ts) (`getStockCorrectAnswerId`).

Pour brancher une vraie API boursière gratuite plus tard (ex. Stooq, Yahoo
Finance), il suffit de remplacer la valeur de `currentPrice` par le résultat
d'un appel à cette API avant le lancement du quiz — aucune autre logique à
changer.

### Activer la Question 17

Une question brouillon existe déjà tout en bas de `questions.ts`, désactivée :

```ts
{
  id: 17,
  enabled: false,
  type: "multiple-choice",
  question: "Question 17 à ajouter",
  answers: [],
}
```

Remplis `question` et `answers` avec du vrai contenu, puis passe
`enabled: false` à `enabled: true` (ou supprime la ligne, `true` est la
valeur par défaut). Le quiz l'inclura automatiquement, dans l'ordre.

## 3. Types de questions disponibles

| Type              | Comportement                                                        |
| ----------------- | -------------------------------------------------------------------- |
| `multiple-choice`  | Une seule bonne réponse parmi plusieurs options texte.               |
| `multiple-correct` | Plusieurs bonnes réponses ; il faut toutes les cocher, aucune de trop.|
| `image-choice`     | 4 images cliquables, une seule est correcte.                         |
| `open-text`        | Champ texte libre, comparaison insensible aux accents/majuscules.    |
| `timed-text`       | Comme `open-text`, avec un compte à rebours (`timeLimit` en secondes).|
| `dynamic-stock`    | Fourchette calculée automatiquement depuis `stockConfig.currentPrice`.|

## 4. Comment fonctionne le score

- 1 point par question.
- `multiple-correct` : le point n'est accordé que si **toutes** les bonnes
  réponses sont cochées et **aucune** mauvaise.
- `timed-text` : le point n'est accordé que si la réponse est juste **et**
  validée avant la fin du chrono.
- `open-text` / `timed-text` : la comparaison ignore les accents, la casse,
  les espaces en trop et les apostrophes.
- Les catégories de résultat final (voir
  [src/lib/quiz-utils.ts](src/lib/quiz-utils.ts)) :
  - 90–100 % : **Expert officiel de Soufiane**
  - 70–89 % : **Collègue très attentif**
  - 50–69 % : **Tu connais Soufiane… un peu**
  - 30–49 % : **Tu étais vraiment au bureau ?**
  - 0–29 % : **Soufiane demande immédiatement une enquête RH**

Le meilleur score est sauvegardé dans le `localStorage` du navigateur (aucun
compte, aucune base de données) — un « Nouveau record personnel ! » s'affiche
quand il est battu sur le même appareil.

## 5. Structure du projet

```text
src/
  app/
    page.tsx          -> point d'entrée, affiche <QuizGame />
    layout.tsx
    globals.css
  components/quiz/     -> tous les composants d'UI (voir ci-dessous)
  data/questions.ts     -> LE fichier à éditer pour changer le quiz
  lib/
    quiz-utils.ts        -> scoring, catégories, logique de l'action AXA
    normalize-answer.ts   -> comparaison de texte insensible aux accents
    quotes.ts             -> petites phrases bonus aléatoires
  types/quiz.ts          -> formes de données (aucune logique)
public/
  images/quiz/            -> toutes les photos du quiz
```

Composants principaux : `WelcomeScreen`, `PlayerNameForm`, `QuizGame`
(orchestrateur d'état), `QuestionCard`, `QuizProgress`, `AnswerButton`,
`ImageChoiceQuestion`, `CountdownTimer`, `AnswerReveal`, `ScoreScreen`,
`ReviewAnswers`, `ConfettiEffect`, `QuizImage` (placeholders d'image).

## 6. Déployer sur Vercel

1. Pousse ce dossier sur un dépôt Git (GitHub, GitLab...).
2. Va sur [vercel.com/new](https://vercel.com/new) et importe le dépôt.
3. Vercel détecte Next.js automatiquement — aucune variable d'environnement
   n'est nécessaire (pas de base de données, pas de clé API).
4. Clique sur Deploy. C'est en ligne en quelques minutes, prêt à être projeté
   en salle de réunion ou envoyé aux collègues.

## 7. Changer le fond d'écran (optionnel)

Le fond sombre animé (marine + points d'interrogation + confettis) est dessiné
en vecteur, il reste donc net même projeté en grand. Si tu veux utiliser ta
propre image de fond à la place, dépose simplement un fichier ici :

```text
public/images/quiz-bg.jpg
```

Elle sera automatiquement affichée (floutée et assombrie) derrière le fond
vectoriel. Si le fichier n'existe pas, le fond vectoriel s'affiche seul — rien
ne casse.

## 8. Note sur les visuels

- **Photos de Soufiane** (mur Spider-Man, coffee spot, plan des sièges, plaque
  de salle) : déjà en place dans `public/images/quiz/`.
- **Photos de décor** (plage, forêt, montagne, ville en Q1, restaurant en Q14)
  et **blasons de clubs** (Q3) : téléchargés depuis Wikimedia Commons /
  Wikipédia et stockés en local, donc rien ne dépend d'internet le jour du quiz.
- **Illustrations animées** (logo, drapeaux Maroc/Sénégal, scène IA/caméra,
  graphique boursier AXA) : dessinées en SVG vectoriel maison — pas d'émojis,
  pas de templates génériques, net à toutes les tailles.

Tu peux remplacer n'importe quel visuel par une autre photo en suivant la
section 2. La charte visuelle reprend les couleurs AXA (bleu marine `#00008F`,
rouge `#FF1721`, fond marine foncé) — sans être un produit officiel AXA.
