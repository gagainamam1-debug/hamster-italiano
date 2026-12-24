const lessons = [
  { hint: "Traduci dall'hindi all'italiano", prompt: "नमस्ते", lang: "hi", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Thank you", lang: "en", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "धन्यवाद", lang: "hi", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Please", lang: "en", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "कृपया", lang: "hi", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Good night", lang: "en", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "शुभ रात्रि", lang: "hi", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Goodbye", lang: "en", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "अलविदा", lang: "hi", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Hello", lang: "en", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" }
];

const correctMessages = [   "Esatto! Le mie zampette applaudono!",   "Perfetto! Questa traduzione merita una giravolta!",   "Bravissimo! Il mio baffo sinistro è impressionato.",   "Giustissimo! Orecchie in festa, musica maestro!" ];

const wrongMessages = [   "No! Quella risposta ha preso la tangenziale e non ha più trovato l'uscita.",   "Sbagliata! Perfino il mio semino aveva scelto meglio.",   "Questa traduzione è andata a farsi un giro. Torniamo alla domanda!",   "Il mio baffo destro ha appena chiesto una seconda opinione.",   "Ci sei quasi... più o meno. Riprova prima che mi venga il singhiozzo.",   "Ops! Questa risposta è scivolata sulla buccia di un seme.",   "Mamma mia, che fantasia! Peccato che la risposta giusta fosse un'altra." ];

let index = 0;
let soundEnabled = true;
let locked = false;

const promptHint = document.querySelector("#promptHint");
const promptText = document.querySelector("#promptText");
const answerList = document.querySelector("#answerList");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const hamster = document.querySelector("#hamster");
const speechBubble = document.querySelector("#speechBubble");
const micButton = document.querySelector("#micButton");
const micLabel = document.querySelector("#micLabel");
const gameDialog = document.querySelector("#gameDialog");
const gameMenu = document.querySelector("#gameMenu");
const gameContent = document.querySelector("#gameContent");
const gameTitle = document.querySelector("#gameTitle");
let gameInterval;
let gameTimeout;
let quizScore = 0;
let quizSeconds = 30;
let quizLocked = false;
let listeningRounds = [];
let listeningRoundIndex = 0;
let listeningScore = 0;
let listeningLocked = false;

function renderLesson() {
  locked = false;
  hamster.className = "hamster";
  const lesson = lessons[index];
  promptHint.textContent = lesson.hint;
  promptText.textContent = lesson.prompt;
  promptText.lang = lesson.lang;
  progressLabel.textContent = `${index + 1} / ${lessons.length}`;
  progressBar.style.width = `${((index + 1) / lessons.length) * 100}%`;
  speechBubble.textContent = "Scegli la risposta!";
  answerList.replaceChildren();

  lesson.answers.forEach(answer => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(answer, button));
    answerList.appendChild(button);
  });
}

function checkAnswer(answer, button) {
  if (locked) return;
  const lesson = lessons[index];

  if (answer === lesson.correct) {
    locked = true;
    button.classList.add("correct");
    const message = correctMessages[index % correctMessages.length];
    speechBubble.textContent = message;
    hamster.classList.add("dancing");
    speak(message);
    setTimeout(nextLesson, 2400);
  } else {
    button.classList.add("wrong");
    const message = wrongMessages[(index + Math.floor(Math.random() * wrongMessages.length)) % wrongMessages.length];
    speechBubble.textContent = message;
    hamster.classList.add("angry");
    speak(message);
    setTimeout(() => hamster.classList.remove("angry"), 1100);
  }
}

function nextLesson() {
  index = (index + 1) % lessons.length;
  renderLesson();
}

function speak(text) {
  if (!soundEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "it-IT";
  utterance.rate = 0.9;
  utterance.pitch = 1.16;
  window.speechSynthesis.speak(utterance);
}

function clearGameTimers() {
  clearInterval(gameInterval);
  clearTimeout(gameTimeout);
  gameInterval = undefined;
  gameTimeout = undefined;
}

function openGameMenu() {
  clearGameTimers();
  gameTitle.textContent = "Mini-giochi";
  gameMenu.hidden = false;
  gameContent.hidden = true;
  gameContent.replaceChildren();
  if (!gameDialog.open) gameDialog.showModal();
}

function showGame(title) {
  gameTitle.textContent = title;
  gameMenu.hidden = true;
  gameContent.hidden = false;
}

function makeButton(text, className, onClick) {
  const button = document.createElement("button");
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function startQuickQuiz() {
  clearGameTimers();
  showGame("Sfida lampo");
  quizScore = 0;
  quizSeconds = 30;
  quizLocked = false;
  renderQuizQuestion();
  gameInterval = setInterval(() => {
    quizSeconds -= 1;
    const status = gameContent.querySelector(".game-status");
    if (status) status.textContent = `⏱️ ${quizSeconds} secondi  ·  ⭐ ${quizScore}`;
    if (quizSeconds <= 0) finishQuickQuiz();
  }, 1000);
}

function renderQuizQuestion() {
  if (quizSeconds <= 0) {
    finishQuickQuiz();
    return;
  }

  quizLocked = false;
  gameContent.replaceChildren();
  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = `⏱️ ${quizSeconds} secondi  ·  ⭐ ${quizScore}`;
  const prompt = document.createElement("div");
  const lesson = lessons[Math.floor(Math.random() * lessons.length)];
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  const hint = document.createElement("p");
  hint.className = "prompt-hint";
  hint.textContent = lesson.hint;
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.append(status, hint, prompt, answers);

  lesson.answers.forEach(answer => {
    const button = makeButton(answer, "answer-button game-answer", () => {
      if (quizLocked) return;
      quizLocked = true;
      if (answer === lesson.correct) {
        quizScore += 1;
        button.classList.add("correct");
        hamster.classList.add("dancing");
        setTimeout(() => hamster.classList.remove("dancing"), 1800);
      } else {
        button.classList.add("wrong");
        [...answers.children].find(option => option.textContent === lesson.correct)?.classList.add("correct");
      }
      gameTimeout = setTimeout(renderQuizQuestion, 650);
    });
    answers.appendChild(button);
  });
}

function finishQuickQuiz() {
  clearGameTimers();
  gameContent.replaceChildren();
  const result = document.createElement("p");
  result.className = "game-result";
  result.textContent = `Tempo! Hai fatto ${quizScore} ${quizScore === 1 ? "punto" : "punti"}!`;
  gameContent.appendChild(result);
  gameContent.append(
    makeButton("Rigioca", "game-secondary-button", startQuickQuiz),
    makeButton("Altri giochi", "game-secondary-button", openGameMenu)
  );
}

function startListeningGame() {
  clearGameTimers();
  showGame("Ascolta e indovina");
  listeningRounds = [...lessons].sort(() => Math.random() - 0.5).slice(0, 5);
  listeningRoundIndex = 0;
  listeningScore = 0;
  renderListeningQuestion();
}

function playListeningPrompt(lesson) {
  if (!soundEnabled || !("speechSynthesis" in window)) {
    const prompt = gameContent.querySelector(".game-prompt");
    prompt.hidden = false;
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lesson.prompt);
  utterance.lang = lesson.lang === "hi" ? "hi-IN" : "en-US";
  utterance.rate = 0.82;
  const voice = window.speechSynthesis.getVoices()
    .find(item => item.lang.toLowerCase().startsWith(lesson.lang));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function renderListeningQuestion() {
  clearGameTimers();
  if (listeningRoundIndex >= listeningRounds.length) {
    finishListeningGame();
    return;
  }

  listeningLocked = false;
  const lesson = listeningRounds[listeningRoundIndex];
  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = `Parola ${listeningRoundIndex + 1} / ${listeningRounds.length}  ·  ⭐ ${listeningScore}`;
  const hint = document.createElement("p");
  hint.className = "prompt-hint";
  hint.textContent = lesson.lang === "hi" ? "Ascolta in hindi e scegli in italiano" : "Ascolta in inglese e scegli in italiano";
  const prompt = document.createElement("div");
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  prompt.hidden = soundEnabled && "speechSynthesis" in window;
  const replay = makeButton("🔊 Riascolta", "game-secondary-button listen-button", () => playListeningPrompt(lesson));
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.replaceChildren(status, hint, prompt, replay, answers);

  lesson.answers.forEach(answer => {
    const button = makeButton(answer, "answer-button game-answer", () => {
      if (listeningLocked) return;
      listeningLocked = true;
      if (answer === lesson.correct) {
        listeningScore += 1;
        button.classList.add("correct");
        hamster.classList.add("dancing");
        setTimeout(() => hamster.classList.remove("dancing"), 1800);
      } else {
        button.classList.add("wrong");
        [...answers.children].find(option => option.textContent === lesson.correct)?.classList.add("correct");
      }
      listeningRoundIndex += 1;
      gameTimeout = setTimeout(renderListeningQuestion, 800);
    });
    answers.appendChild(button);
  });
  playListeningPrompt(lesson);
}

function finishListeningGame() {
  clearGameTimers();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  gameContent.replaceChildren();
  const result = document.createElement("p");
  result.className = "game-result";
  result.textContent = `Hai indovinato ${listeningScore} parole su ${listeningRounds.length}!`;
  gameContent.append(
    result,
    makeButton("Rigioca", "game-secondary-button", startListeningGame),
    makeButton("Altri giochi", "game-secondary-button", openGameMenu)
  );
}

function startMemoryGame() {
  clearGameTimers();
  showGame("Memory delle parole");
  const sourceLessons = lessons.filter(lesson => lesson.lang === "hi").slice(0, 4);
  const cards = sourceLessons.flatMap((lesson, index) => [
    { text: lesson.prompt, lang: lesson.lang, matchId: index },
    { text: lesson.correct, lang: "it", matchId: index }
  ]);
  cards.sort(() => Math.random() - 0.5);

  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = "Abbina ogni parola hindi alla sua traduzione.";
  const grid = document.createElement("div");
  grid.className = "memory-grid";
  const selected = [];
  let matched = 0;
  let lockedCards = false;
  gameContent.replaceChildren(status, grid);

  cards.forEach(card => {
    const button = makeButton("❔", "memory-card", () => {
      if (lockedCards || button.disabled) return;
      button.textContent = card.text;
      button.lang = card.lang;
      button.setAttribute("aria-label", `Parola: ${card.text}`);
      button.classList.add("revealed");
      button.disabled = true;
      selected.push({ button, card });
      if (selected.length < 2) return;

      lockedCards = true;
      const isMatch = selected[0].card.matchId === selected[1].card.matchId;
      if (isMatch) {
        selected.forEach(item => item.button.classList.add("matched"));
        matched += 1;
        status.textContent = `Coppie trovate: ${matched} / 4`;
        selected.length = 0;
        lockedCards = false;
        if (matched === 4) status.textContent = "Hai trovato tutte le coppie! Il criceto festeggia! 🎉";
      } else {
        gameTimeout = setTimeout(() => {
          selected.forEach(item => {
            item.button.textContent = "❔";
            item.button.lang = "";
            item.button.setAttribute("aria-label", "Carta coperta");
            item.button.classList.remove("revealed");
            item.button.disabled = false;
          });
          selected.length = 0;
          lockedCards = false;
        }, 850);
      }
    });
    button.setAttribute("aria-label", "Carta coperta");
    grid.appendChild(button);
  });
}

document.querySelector("#gamesButton").addEventListener("click", openGameMenu);
document.querySelector("#closeGameButton").addEventListener("click", () => {
  clearGameTimers();
  gameDialog.close();
});
gameDialog.addEventListener("close", clearGameTimers);
document.querySelector("#quizGameButton").addEventListener("click", startQuickQuiz);
document.querySelector("#memoryGameButton").addEventListener("click", startMemoryGame);
document.querySelector("#listeningGameButton").addEventListener("click", startListeningGame);

document.querySelector("#resetButton").addEventListener("click", () => {
  index = 0;
  renderLesson();
});

document.querySelector("#soundButton").addEventListener("click", event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
  if (!soundEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
});

micButton.addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    speechBubble.textContent = "Il microfono parla meglio su Safari o Chrome!";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "it-IT";
  recognition.intermediateResults = false;

  recognition.addEventListener("start", () => {
    micButton.classList.add("listening");
    micLabel.textContent = "Ascolto...";
  });
  recognition.addEventListener("end", () => {
    micButton.classList.remove("listening");
    micLabel.textContent = "Parla";
  });
  recognition.addEventListener("result", event => {
    const spoken = event.results[0][0].transcript.trim();
    const lesson = lessons[index];
    const match = lesson.answers.find(answer => answer.toLocaleLowerCase("it") === spoken.toLocaleLowerCase("it"));
    speechBubble.textContent = `Hai detto: «${spoken}»`;
    if (match) {
      const button = [...answerList.children].find(item => item.textContent === match);
      checkAnswer(match, button);
    } else {
      locked = false;
      const message = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
      speechBubble.textContent = message;
      hamster.classList.add("angry");
      speak(message);
      setTimeout(() => hamster.classList.remove("angry"), 1100);
    }
  });
  recognition.start();
});

renderLesson();
const lessons = [
  { hint: "Traduci dall'hindi all'italiano", prompt: "नमस्ते", lang: "hi", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Thank you", lang: "en", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "धन्यवाद", lang: "hi", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Please", lang: "en", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "कृपया", lang: "hi", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Good night", lang: "en", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "शुभ रात्रि", lang: "hi", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Goodbye", lang: "en", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { hint: "Traduci dall'hindi all'italiano", prompt: "अलविदा", lang: "hi", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { hint: "Traduci dall'inglese all'italiano", prompt: "Hello", lang: "en", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" }
];

const correctMessages = [   "Esatto! Le mie zampette applaudono!",   "Perfetto! Questa traduzione merita una giravolta!",   "Bravissimo! Il mio baffo sinistro è impressionato.",   "Giustissimo! Orecchie in festa, musica maestro!" ];

const wrongMessages = [   "No! Quella risposta ha preso la tangenziale e non ha più trovato l'uscita.",   "Sbagliata! Perfino il mio semino aveva scelto meglio.",   "Questa traduzione è andata a farsi un giro. Torniamo alla domanda!",   "Il mio baffo destro ha appena chiesto una seconda opinione.",   "Ci sei quasi... più o meno. Riprova prima che mi venga il singhiozzo.",   "Ops! Questa risposta è scivolata sulla buccia di un seme.",   "Mamma mia, che fantasia! Peccato che la risposta giusta fosse un'altra." ];

let index = 0;
let soundEnabled = true;
let locked = false;

const promptHint = document.querySelector("#promptHint");
const promptText = document.querySelector("#promptText");
const answerList = document.querySelector("#answerList");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const hamster = document.querySelector("#hamster");
const speechBubble = document.querySelector("#speechBubble");
const micButton = document.querySelector("#micButton");
const micLabel = document.querySelector("#micLabel");
const gameDialog = document.querySelector("#gameDialog");
const gameMenu = document.querySelector("#gameMenu");
const gameContent = document.querySelector("#gameContent");
const gameTitle = document.querySelector("#gameTitle");
let gameInterval;
let gameTimeout;
let quizScore = 0;
let quizSeconds = 30;
let quizLocked = false;
let listeningRounds = [];
let listeningRoundIndex = 0;
let listeningScore = 0;
let listeningLocked = false;

function renderLesson() {
  locked = false;
  hamster.className = "hamster";
  const lesson = lessons[index];
  promptHint.textContent = lesson.hint;
  promptText.textContent = lesson.prompt;
  promptText.lang = lesson.lang;
  progressLabel.textContent = `${index + 1} / ${lessons.length}`;
  progressBar.style.width = `${((index + 1) / lessons.length) * 100}%`;
  speechBubble.textContent = "Scegli la risposta!";
  answerList.replaceChildren();

  lesson.answers.forEach(answer => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(answer, button));
    answerList.appendChild(button);
  });
}

function checkAnswer(answer, button) {
  if (locked) return;
  const lesson = lessons[index];

  if (answer === lesson.correct) {
    locked = true;
    button.classList.add("correct");
    const message = correctMessages[index % correctMessages.length];
    speechBubble.textContent = message;
    hamster.classList.add("dancing");
    speak(message);
    setTimeout(nextLesson, 2400);
  } else {
    button.classList.add("wrong");
    const message = wrongMessages[(index + Math.floor(Math.random() * wrongMessages.length)) % wrongMessages.length];
    speechBubble.textContent = message;
    hamster.classList.add("angry");
    speak(message);
    setTimeout(() => hamster.classList.remove("angry"), 1100);
  }
}

function nextLesson() {
  index = (index + 1) % lessons.length;
  renderLesson();
}

function speak(text) {
  if (!soundEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "it-IT";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function clearGameTimers() {
  clearInterval(gameInterval);
  clearTimeout(gameTimeout);
  gameInterval = undefined;
  gameTimeout = undefined;
}

function openGameMenu() {
  clearGameTimers();
  gameTitle.textContent = "Mini-giochi";
  gameMenu.hidden = false;
  gameContent.hidden = true;
  gameContent.replaceChildren();
  if (!gameDialog.open) gameDialog.showModal();
}

function showGame(title) {
  gameTitle.textContent = title;
  gameMenu.hidden = true;
  gameContent.hidden = false;
}

function makeButton(text, className, onClick) {
  const button = document.createElement("button");
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function startQuickQuiz() {
  clearGameTimers();
  showGame("Sfida lampo");
  quizScore = 0;
  quizSeconds = 30;
  quizLocked = false;
  renderQuizQuestion();
  gameInterval = setInterval(() => {
    quizSeconds -= 1;
    const status = gameContent.querySelector(".game-status");
    if (status) status.textContent = `⏱️ ${quizSeconds} secondi  ·  ⭐ ${quizScore}`;
    if (quizSeconds <= 0) finishQuickQuiz();
  }, 1000);
}

function renderQuizQuestion() {
  if (quizSeconds <= 0) {
    finishQuickQuiz();
    return;
  }

  quizLocked = false;
  gameContent.replaceChildren();
  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = `⏱️ ${quizSeconds} secondi  ·  ⭐ ${quizScore}`;
  const prompt = document.createElement("div");
  const lesson = lessons[Math.floor(Math.random() * lessons.length)];
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  const hint = document.createElement("p");
  hint.className = "prompt-hint";
  hint.textContent = lesson.hint;
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.append(status, hint, prompt, answers);

  lesson.answers.forEach(answer => {
    const button = makeButton(answer, "answer-button game-answer", () => {
      if (quizLocked) return;
      quizLocked = true;
      if (answer === lesson.correct) {
        quizScore += 1;
        button.classList.add("correct");
        hamster.classList.add("dancing");
        setTimeout(() => hamster.classList.remove("dancing"), 1800);
      } else {
        button.classList.add("wrong");
        [...answers.children].find(option => option.textContent === lesson.correct)?.classList.add("correct");
      }
      gameTimeout = setTimeout(renderQuizQuestion, 650);
    });
    answers.appendChild(button);
  });
}

function finishQuickQuiz() {
  clearGameTimers();
  gameContent.replaceChildren();
  const result = document.createElement("p");
  result.className = "game-result";
  result.textContent = `Tempo! Hai fatto ${quizScore} ${quizScore === 1 ? "punto" : "punti"}!`;
  gameContent.appendChild(result);
  gameContent.append(
    makeButton("Rigioca", "game-secondary-button", startQuickQuiz),
    makeButton("Altri giochi", "game-secondary-button", openGameMenu)
  );
}

function startListeningGame() {
  clearGameTimers();
  showGame("Ascolta e indovina");
  listeningRounds = [...lessons].sort(() => Math.random() - 0.5).slice(0, 5);
  listeningRoundIndex = 0;
  listeningScore = 0;
  renderListeningQuestion();
}

function playListeningPrompt(lesson) {
  if (!soundEnabled || !("speechSynthesis" in window)) {
    const prompt = gameContent.querySelector(".game-prompt");
    prompt.hidden = false;
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lesson.prompt);
  utterance.lang = lesson.lang === "hi" ? "hi-IN" : "en-US";
  utterance.rate = 0.82;
  const voice = window.speechSynthesis.getVoices()
    .find(item => item.lang.toLowerCase().startsWith(lesson.lang));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function renderListeningQuestion() {
  clearGameTimers();
  if (listeningRoundIndex >= listeningRounds.length) {
    finishListeningGame();
    return;
  }

  listeningLocked = false;
  const lesson = listeningRounds[listeningRoundIndex];
  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = `Parola ${listeningRoundIndex + 1} / ${listeningRounds.length}  ·  ⭐ ${listeningScore}`;
  const hint = document.createElement("p");
  hint.className = "prompt-hint";
  hint.textContent = lesson.lang === "hi" ? "Ascolta in hindi e scegli in italiano" : "Ascolta in inglese e scegli in italiano";
  const prompt = document.createElement("div");
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  prompt.hidden = soundEnabled && "speechSynthesis" in window;
  const replay = makeButton("🔊 Riascolta", "game-secondary-button listen-button", () => playListeningPrompt(lesson));
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.replaceChildren(status, hint, prompt, replay, answers);

  lesson.answers.forEach(answer => {
    const button = makeButton(answer, "answer-button game-answer", () => {
      if (listeningLocked) return;
      listeningLocked = true;
      if (answer === lesson.correct) {
        listeningScore += 1;
        button.classList.add("correct");
        hamster.classList.add("dancing");
        setTimeout(() => hamster.classList.remove("dancing"), 1800);
      } else {
        button.classList.add("wrong");
        [...answers.children].find(option => option.textContent === lesson.correct)?.classList.add("correct");
      }
      listeningRoundIndex += 1;
      gameTimeout = setTimeout(renderListeningQuestion, 800);
    });
    answers.appendChild(button);
  });
  playListeningPrompt(lesson);
}

function finishListeningGame() {
  clearGameTimers();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  gameContent.replaceChildren();
  const result = document.createElement("p");
  result.className = "game-result";
  result.textContent = `Hai indovinato ${listeningScore} parole su ${listeningRounds.length}!`;
  gameContent.append(
    result,
    makeButton("Rigioca", "game-secondary-button", startListeningGame),
    makeButton("Altri giochi", "game-secondary-button", openGameMenu)
  );
}

function startMemoryGame() {
  clearGameTimers();
  showGame("Memory delle parole");
  const sourceLessons = lessons.filter(lesson => lesson.lang === "hi").slice(0, 4);
  const cards = sourceLessons.flatMap((lesson, index) => [
    { text: lesson.prompt, lang: lesson.lang, matchId: index },
    { text: lesson.correct, lang: "it", matchId: index }
  ]);
  cards.sort(() => Math.random() - 0.5);

  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = "Abbina ogni parola hindi alla sua traduzione.";
  const grid = document.createElement("div");
  grid.className = "memory-grid";
  const selected = [];
  let matched = 0;
  let lockedCards = false;
  gameContent.replaceChildren(status, grid);

  cards.forEach(card => {
    const button = makeButton("❔", "memory-card", () => {
      if (lockedCards || button.disabled) return;
      button.textContent = card.text;
      button.lang = card.lang;
      button.setAttribute("aria-label", `Parola: ${card.text}`);
      button.classList.add("revealed");
      button.disabled = true;
      selected.push({ button, card });
      if (selected.length < 2) return;

      lockedCards = true;
      const isMatch = selected[0].card.matchId === selected[1].card.matchId;
      if (isMatch) {
        selected.forEach(item => item.button.classList.add("matched"));
        matched += 1;
        status.textContent = `Coppie trovate: ${matched} / 4`;
        selected.length = 0;
        lockedCards = false;
        if (matched === 4) status.textContent = "Hai trovato tutte le coppie! Il criceto festeggia! 🎉";
      } else {
        gameTimeout = setTimeout(() => {
          selected.forEach(item => {
            item.button.textContent = "❔";
            item.button.lang = "";
            item.button.setAttribute("aria-label", "Carta coperta");
            item.button.classList.remove("revealed");
            item.button.disabled = false;
          });
          selected.length = 0;
          lockedCards = false;
        }, 850);
      }
    });
    button.setAttribute("aria-label", "Carta coperta");
    grid.appendChild(button);
  });
}

document.querySelector("#gamesButton").addEventListener("click", openGameMenu);
document.querySelector("#closeGameButton").addEventListener("click", () => {
  clearGameTimers();
  gameDialog.close();
});
gameDialog.addEventListener("close", clearGameTimers);
document.querySelector("#quizGameButton").addEventListener("click", startQuickQuiz);
document.querySelector("#memoryGameButton").addEventListener("click", startMemoryGame);
document.querySelector("#listeningGameButton").addEventListener("click", startListeningGame);

document.querySelector("#resetButton").addEventListener("click", () => {
  index = 0;
  renderLesson();
});

document.querySelector("#soundButton").addEventListener("click", event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
  if (!soundEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
});

micButton.addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    speechBubble.textContent = "Il microfono parla meglio su Safari o Chrome!";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "it-IT";
  recognition.intermediateResults = false;

  recognition.addEventListener("start", () => {
    micButton.classList.add("listening");
    micLabel.textContent = "Ascolto...";
  });
  recognition.addEventListener("end", () => {
    micButton.classList.remove("listening");
    micLabel.textContent = "Parla";
  });
  recognition.addEventListener("result", event => {
    const spoken = event.results[0][0].transcript.trim();
    const lesson = lessons[index];
    const match = lesson.answers.find(answer => answer.toLocaleLowerCase("it") === spoken.toLocaleLowerCase("it"));
    speechBubble.textContent = `Hai detto: «${spoken}»`;
    if (match) {
      const button = [...answerList.children].find(item => item.textContent === match);
      checkAnswer(match, button);
    } else {
      locked = false;
      const message = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
      speechBubble.textContent = message;
      hamster.classList.add("angry");
      speak(message);
      setTimeout(() => hamster.classList.remove("angry"), 1100);
    }
  });
  recognition.start();
});

renderLesson();
