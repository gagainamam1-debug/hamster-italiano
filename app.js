const lessonLanguages = [
  { code: "all", name: "Tutte", flag: "🌐" },
  { code: "en", name: "English", flag: "🇬🇧", locale: "en-GB" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳", locale: "hi-IN" },
  { code: "es", name: "Español", flag: "🇪🇸", locale: "es-ES" },
  { code: "fr", name: "Français", flag: "🇫🇷", locale: "fr-FR" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", locale: "de-DE" },
  { code: "pt", name: "Português", flag: "🇧🇷", locale: "pt-BR" },
  { code: "ar", name: "العربية", flag: "🇸🇦", locale: "ar-SA" },
  { code: "zh", name: "中文", flag: "🇨🇳", locale: "zh-CN" },
  { code: "ja", name: "日本語", flag: "🇯🇵", locale: "ja-JP" },
  { code: "ru", name: "Русский", flag: "🇷🇺", locale: "ru-RU" },
  { code: "bn", name: "বাংলা", flag: "🇧🇩", locale: "bn-BD" },
  { code: "ur", name: "اردو", flag: "🇵🇰", locale: "ur-PK" },
  { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩", locale: "id-ID" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷", locale: "tr-TR" },
  { code: "ko", name: "한국어", flag: "🇰🇷", locale: "ko-KR" },
  { code: "vi", name: "Tiếng Việt", flag: "🇻🇳", locale: "vi-VN" },
  { code: "fa", name: "فارسی", flag: "🇮🇷", locale: "fa-IR" },
  { code: "sw", name: "Kiswahili", flag: "🇰🇪", locale: "sw-KE" },
  { code: "tl", name: "Filipino", flag: "🇵🇭", locale: "fil-PH" },
  { code: "ms", name: "Bahasa Melayu", flag: "🇲🇾", locale: "ms-MY" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳", locale: "ta-IN" },
  { code: "mr", name: "मराठी", flag: "🇮🇳", locale: "mr-IN" },
  { code: "gu", name: "ગુજરાતી", flag: "🇮🇳", locale: "gu-IN" },
  { code: "pa", name: "ਪੰਜਾਬੀ", flag: "🇮🇳", locale: "pa-IN" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱", locale: "nl-NL" },
  { code: "pl", name: "Polski", flag: "🇵🇱", locale: "pl-PL" },
  { code: "sv", name: "Svenska", flag: "🇸🇪", locale: "sv-SE" },
  { code: "el", name: "Ελληνικά", flag: "🇬🇷", locale: "el-GR" },
  { code: "he", name: "עברית", flag: "🇮🇱", locale: "he-IL" },
  { code: "ro", name: "Română", flag: "🇷🇴", locale: "ro-RO" },
  { code: "uk", name: "Українська", flag: "🇺🇦", locale: "uk-UA" },
  { code: "th", name: "ไทย", flag: "🇹🇭", locale: "th-TH" },
  { code: "ca", name: "Català", flag: "🇪🇸", locale: "ca-ES" },
  { code: "da", name: "Dansk", flag: "🇩🇰", locale: "da-DK" },
  { code: "no", name: "Norsk", flag: "🇳🇴", locale: "nb-NO" },
  { code: "fi", name: "Suomi", flag: "🇫🇮", locale: "fi-FI" },
  { code: "cs", name: "Čeština", flag: "🇨🇿", locale: "cs-CZ" },
  { code: "hu", name: "Magyar", flag: "🇭🇺", locale: "hu-HU" },
  { code: "sr", name: "Српски", flag: "🇷🇸", locale: "sr-RS" },
  { code: "hr", name: "Hrvatski", flag: "🇭🇷", locale: "hr-HR" },
  { code: "bg", name: "Български", flag: "🇧🇬", locale: "bg-BG" },
  { code: "am", name: "አማርኛ", flag: "🇪🇹", locale: "am-ET" },
  { code: "ha", name: "Hausa", flag: "🇳🇬", locale: "ha-NG" },
  { code: "yo", name: "Yorùbá", flag: "🇳🇬", locale: "yo-NG" },
  { code: "zu", name: "isiZulu", flag: "🇿🇦", locale: "zu-ZA" }
];

const allLessons = [
  { level: "easy", hint: "Traduci dall'hindi all'italiano", prompt: "नमस्ते", lang: "hi", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" },
  { level: "easy", hint: "Traduci dall'inglese all'italiano", prompt: "Thank you", lang: "en", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { level: "easy", hint: "Traduci dall'hindi all'italiano", prompt: "धन्यवाद", lang: "hi", answers: ["Scusa", "Grazie", "Prego", "Addio"], correct: "Grazie" },
  { level: "easy", hint: "Traduci dall'inglese all'italiano", prompt: "Please", lang: "en", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { level: "easy", hint: "Traduci dall'hindi all'italiano", prompt: "कृपया", lang: "hi", answers: ["Per favore", "Buonasera", "Arrivederci", "Scusa"], correct: "Per favore" },
  { level: "easy", hint: "Traduci dall'inglese all'italiano", prompt: "Good night", lang: "en", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { level: "easy", hint: "Traduci dall'hindi all'italiano", prompt: "शुभ रात्रि", lang: "hi", answers: ["Buongiorno", "Buonanotte", "Benvenuto", "A domani"], correct: "Buonanotte" },
  { level: "easy", hint: "Traduci dall'inglese all'italiano", prompt: "Goodbye", lang: "en", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { level: "easy", hint: "Traduci dall'hindi all'italiano", prompt: "अलविदा", lang: "hi", answers: ["Prego", "Salute", "Arrivederci", "Mi dispiace"], correct: "Arrivederci" },
  { level: "easy", hint: "Traduci dall'inglese all'italiano", prompt: "Hello", lang: "en", answers: ["Ciao", "Grazie", "Per favore", "Buonanotte"], correct: "Ciao" },
  { level: "medium", hint: "Traduci dall'inglese all'italiano", prompt: "How are you?", lang: "en", answers: ["Come stai?", "Come ti chiami?", "Dove vai?", "Quanti anni hai?"], correct: "Come stai?" },
  { level: "medium", hint: "Traduci dall'hindi all'italiano", prompt: "आप कैसे हैं?", lang: "hi", answers: ["Come sta?", "Come ti chiami?", "Dove vai?", "Quanti anni hai?"], correct: "Come sta?" },
  { level: "medium", hint: "Traduci dall'inglese all'italiano", prompt: "Where is the station?", lang: "en", answers: ["Dov'è la stazione?", "Dov'è la farmacia?", "Quanto costa?", "Che ore sono?"], correct: "Dov'è la stazione?" },
  { level: "medium", hint: "Traduci dall'hindi all'italiano", prompt: "रेलवे स्टेशन कहाँ है?", lang: "hi", answers: ["Dov'è la stazione?", "Dov'è la farmacia?", "Quanto costa?", "Che ore sono?"], correct: "Dov'è la stazione?" },
  { level: "medium", hint: "Traduci dall'inglese all'italiano", prompt: "I would like a coffee, please.", lang: "en", answers: ["Vorrei un caffè, per favore.", "Ho bisogno di aiuto.", "Dov'è il bagno?", "Il conto, per favore."], correct: "Vorrei un caffè, per favore." },
  { level: "medium", hint: "Traduci dall'hindi all'italiano", prompt: "मुझे एक कॉफ़ी चाहिए, कृपया।", lang: "hi", answers: ["Vorrei un caffè, per favore.", "Ho bisogno di aiuto.", "Dov'è il bagno?", "Il conto, per favore."], correct: "Vorrei un caffè, per favore." },
  { level: "hard", hint: "Traduci dall'inglese all'italiano", prompt: "If I had more time, I would travel across Italy.", lang: "en", answers: ["Se avessi più tempo, viaggerei per tutta l'Italia.", "Se ho tempo, visito l'Italia.", "Avevo più tempo per un viaggio.", "Vorrei viaggiare in Italia domani."], correct: "Se avessi più tempo, viaggerei per tutta l'Italia." },
  { level: "hard", hint: "Traduci dall'hindi all'italiano", prompt: "अगर मेरे पास ज़्यादा समय होता, तो मैं पूरे इटली की यात्रा करता।", lang: "hi", answers: ["Se avessi più tempo, viaggerei per tutta l'Italia.", "Se ho tempo, visito l'Italia.", "Avevo più tempo per un viaggio.", "Vorrei viaggiare in Italia domani."], correct: "Se avessi più tempo, viaggerei per tutta l'Italia." },
  { level: "hard", hint: "Traduci dall'inglese all'italiano", prompt: "Although it was raining, we decided to go out.", lang: "en", answers: ["Anche se pioveva, abbiamo deciso di uscire.", "Pioveva e siamo rimasti a casa.", "Quando piove, usciamo.", "Usciremo se smette di piovere."], correct: "Anche se pioveva, abbiamo deciso di uscire." },
  { level: "hard", hint: "Traduci dall'hindi all'italiano", prompt: "बारिश हो रही थी, फिर भी हमने बाहर जाने का फैसला किया।", lang: "hi", answers: ["Anche se pioveva, abbiamo deciso di uscire.", "Pioveva e siamo rimasti a casa.", "Quando piove, usciamo.", "Usciremo se smette di piovere."], correct: "Anche se pioveva, abbiamo deciso di uscire." },
  { level: "hard", hint: "Traduci dall'inglese all'italiano", prompt: "I have been studying Italian for two years.", lang: "en", answers: ["Studio italiano da due anni.", "Ho studiato italiano per due anni.", "Insegnerò italiano per due anni.", "Studio italiano da due mesi."], correct: "Studio italiano da due anni." },
  { level: "hard", hint: "Traduci dall'hindi all'italiano", prompt: "मैं दो साल से इतालवी सीख रहा हूँ।", lang: "hi", answers: ["Studio italiano da due anni.", "Ho studiato italiano per due anni.", "Insegnerò italiano per due anni.", "Studio italiano da due mesi."], correct: "Studio italiano da due anni." }
];
let lessons = allLessons.filter(lesson => lesson.level === "easy");

const hamsterDialogues = {
  it: {
    locale: "it-IT",
    readyMessage: "Scegli la risposta!",
    correctMessages: [
      "Esatto! Le mie zampette applaudono!",
      "Perfetto! Questa traduzione merita una giravolta!",
      "Bravissimo! Il mio baffo sinistro è impressionato.",
      "Giustissimo! Orecchie in festa, musica maestro!"
    ],
    continuationMessages: [
      "Continua così: la prossima lezione ti aspetta!",
      "Avanti tutta: ogni risposta è un passo in più!",
      "Non fermarti: sei pronto per la prossima sfida!"
    ],
    wrongMessages: [
      "No! Quella risposta ha preso la tangenziale e non ha più trovato l'uscita.",
      "Sbagliata! Perfino il mio semino aveva scelto meglio.",
      "Questa traduzione è andata a farsi un giro. Torniamo alla domanda!",
      "Il mio baffo destro ha appena chiesto una seconda opinione.",
      "Ci sei quasi... più o meno. Riprova prima che mi venga il singhiozzo.",
      "Ops! Questa risposta è scivolata sulla buccia di un seme.",
      "Mamma mia, che fantasia! Peccato che la risposta giusta fosse un'altra.",
      "Questa risposta è così fuori strada che ha chiesto indicazioni al semaforo.",
      "Il mio semino ha appena chiesto di cambiare squadra. Riproviamo!",
      "La risposta è partita per una gita e si è dimenticata la domanda.",
      "Ops, questa opzione è arrivata al quiz con le ciabatte. Riprova!"
    ]
  },
  hi: {
    locale: "hi-IN",
    readyMessage: "अपना जवाब चुनो!",
    correctMessages: [
      "सही जवाब! मेरे नन्हे पंजे ताली बजा रहे हैं!",
      "बिल्कुल सही! इस अनुवाद पर तो एक चक्कर बनता है!",
      "शाबाश! मेरी बाईं मूँछ भी प्रभावित है।",
      "एकदम सही! कान खड़े, संगीत शुरू!"
    ],
    continuationMessages: [
      "इसी तरह आगे बढ़ते रहो! अगला पाठ तुम्हारा इंतज़ार कर रहा है।",
      "शाबाश, आगे बढ़ो—हर जवाब तुम्हें एक कदम आगे ले जाता है!",
      "रुको मत, तुम अगली चुनौती के लिए तैयार हो!"
    ],
    wrongMessages: [
      "अरे! जवाब रास्ता भटक गया। फिर से कोशिश करो।",
      "गलत! मेरे सूरजमुखी के बीज ने भी बेहतर जवाब चुना होता।",
      "यह अनुवाद कहीं घूमने निकल गया। सवाल फिर से देखते हैं!",
      "मेरी दाईं मूँछ दूसरी राय माँग रही है।",
      "करीब... शायद। मुझे हिचकी आने से पहले फिर कोशिश करो!",
      "उफ़! जवाब बीज के छिलके पर फिसल गया।",
      "क्या कल्पना है! लेकिन सही जवाब कुछ और था।",
      "यह जवाब सवाल से इतना दूर चला गया कि रास्ता पूछना पड़ गया। फिर कोशिश करो!",
      "मेरे बीज ने अभी टीम बदलने की माँग की है। चलो, फिर से कोशिश करते हैं!",
      "जवाब घूमने निकला और सवाल को साथ ले जाना भूल गया।",
      "अरे, यह जवाब तो चप्पल पहनकर क्विज़ में आया है। एक बार और!"
    ]
  },
  en: {
    locale: "en-US",
    readyMessage: "Choose an answer!",
    correctMessages: [
      "Right! My little paws are clapping!",
      "Perfect! That translation deserves a twirl!",
      "Brilliant! Even my left whisker is impressed.",
      "Exactly right! Ears up, cue the music!"
    ],
    continuationMessages: [
      "Keep going! Your next lesson is waiting.",
      "Onward! Every answer is another step forward.",
      "Don't stop now—you're ready for the next challenge!"
    ],
    wrongMessages: [
      "Nope! That answer took the wrong turn. Try again!",
      "Oops! Even my sunflower seed guessed better.",
      "That translation wandered off. Let's try again!",
      "My right whisker is asking for a second opinion.",
      "Close... sort of. Try again before I get the hiccups.",
      "Whoops! That answer slipped on a seed.",
      "Creative guess! The right answer was something else.",
      "That answer took such a wrong turn it had to ask a traffic light for directions.",
      "My sunflower seed just asked to switch teams. Let's try again!",
      "That answer went on a day trip and forgot to bring the question.",
      "Oops, that option showed up to the quiz wearing slippers. Try again!"
    ]
  }
};

let index = 0;
let soundEnabled = true;
let locked = false;
let lessonTimeout;

const promptHint = document.querySelector("#promptHint");
const promptText = document.querySelector("#promptText");
const answerList = document.querySelector("#answerList");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const hamster = document.querySelector("#hamster");
const hamsterRoamer = document.querySelector("#hamsterRoamer");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const speechBubble = document.querySelector("#speechBubble");
const stage = document.querySelector("#stage");
const homeScreen = document.querySelector("#homeScreen");
const lessonScreen = document.querySelector("#lessonScreen");
const homeGreeting = document.querySelector("#homeGreeting");
const userNameInput = document.querySelector("#userNameInput");
const learningGoalSelect = document.querySelector("#learningGoalSelect");
const memorySummary = document.querySelector("#memorySummary");
const memoryStatus = document.querySelector("#memoryStatus");
const onboardingDialog = document.querySelector("#onboardingDialog");
const onboardingForm = document.querySelector("#onboardingForm");
const onboardingNameInput = document.querySelector("#onboardingName");
const onboardingGoalSelect = document.querySelector("#onboardingGoal");
const onboardingStatus = document.querySelector("#onboardingStatus");
const lessonLevelSelect = document.querySelector("#lessonLevel");
const lessonSourceLanguageSelect = document.querySelector("#lessonSourceLanguage");
const lessonLanguageStatus = document.querySelector("#lessonLanguageStatus");
const hamsterLanguageSelect = document.querySelector("#hamsterLanguage");
const hamsterColorSelect = document.querySelector("#hamsterColor");
const installButton = document.querySelector("#installButton");
const gameDialog = document.querySelector("#gameDialog");
const gameMenu = document.querySelector("#gameMenu");
const gameContent = document.querySelector("#gameContent");
const gameTitle = document.querySelector("#gameTitle");
const chatDialog = document.querySelector("#chatDialog");
const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatMicButton = document.querySelector("#chatMicButton");
const chatStatus = document.querySelector("#chatStatus");
const chatProviderSelect = document.querySelector("#chatProviderSelect");
const chatEndpointInput = document.querySelector("#chatEndpointInput");
const booksDialog = document.querySelector("#booksDialog");
const bookList = document.querySelector("#bookList");
const booksStatus = document.querySelector("#booksStatus");
const memoryStorageKey = "hamster-italiano-memory-v1";
const learningGoals = [
  "Parole e vocaboli",
  "Frasi utili per tutti i giorni",
  "Conversazione in italiano",
  "Parole per parlare di anime"
];
const learningGoalTranslations = {
  "Parole e vocaboli": { it: "parole e vocaboli", hi: "शब्द और शब्दावली", en: "words and vocabulary" },
  "Frasi utili per tutti i giorni": { it: "frasi utili per tutti i giorni", hi: "रोज़मर्रा के उपयोगी वाक्य", en: "useful everyday phrases" },
  "Conversazione in italiano": { it: "conversazione in italiano", hi: "इतालवी बातचीत", en: "Italian conversation" },
  "Parole per parlare di anime": { it: "parole per parlare di anime", hi: "एनीमे के बारे में इतालवी शब्द", en: "Italian words for talking about anime" }
};

function localizedLearningGoal(language) {
  return learningGoalTranslations[memory.goal]?.[language] || memory.goal;
}
let gameInterval;
let gameTimeout;
let hamsterMoveTimeout;
let hamsterPlayTimeout;
let lessonLoadGeneration = 0;
let quizScore = 0;
let quizSeconds = 30;
let quizLocked = false;
let listeningRounds = [];
let listeningRoundIndex = 0;
let listeningScore = 0;
let listeningLocked = false;
let deferredInstallPrompt;
let hamsterLanguage = hamsterLanguageSelect.value;
let activeChatRecognition;
let chatHistory = [];
let chatSending = false;
let memory = readLocalMemory();
lessonLevelSelect.value = memory.level;
hamsterLanguageSelect.value = memory.language;
lessonSourceLanguageSelect.value = memory.lessonLanguage;
chatProviderSelect.value = memory.chatProvider;
chatEndpointInput.value = memory.chatEndpoint;
hamsterColorSelect.value = memory.color;
hamsterLanguage = memory.language;
lessons = allLessons.filter(lesson => lesson.level === memory.level);
lessonLanguages.forEach(language => {
  if (language.code === "all") return;
  const option = document.createElement("option");
  option.value = language.code;
  option.textContent = `${language.flag} ${language.name}`;
  lessonSourceLanguageSelect.appendChild(option);
});
lessonSourceLanguageSelect.value = memory.lessonLanguage;

const hamsterColors = {
  honey: { face: "#e8a75b", body: "#dfa154", paw: "#f0b66e", ear: "#c88745", innerEar: "#efa4a0" },
  cream: { face: "#f0d7ad", body: "#ddc092", paw: "#f5e5c9", ear: "#b99b72", innerEar: "#e8b9ad" },
  gray: { face: "#c1c8d1", body: "#a3adb9", paw: "#d3d8df", ear: "#778391", innerEar: "#d6aeb0" },
  white: { face: "#f1eee8", body: "#dedad3", paw: "#faf8f4", ear: "#aaa39a", innerEar: "#e4b8b3" }
};

function readLocalMemory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(memoryStorageKey) || "{}");
    const saved = parsed && typeof parsed === "object" ? parsed : {};
    return {
      name: typeof saved.name === "string" ? saved.name.trim().slice(0, 24) : "",
      correctAnswers: Number.isSafeInteger(saved.correctAnswers) && saved.correctAnswers >= 0
        ? saved.correctAnswers
        : 0,
      lastActivity: typeof saved.lastActivity === "string" ? saved.lastActivity : "",
      goal: learningGoals.includes(saved.goal) ? saved.goal : learningGoals[0],
      level: ["easy", "medium", "hard"].includes(saved.level) ? saved.level : "easy",
      lessonLanguage: lessonLanguages.some(language => language.code === saved.lessonLanguage)
        ? saved.lessonLanguage
        : "all",
      language: ["it", "hi", "en"].includes(saved.language) ? saved.language : "it",
      color: ["honey", "cream", "gray", "white"].includes(saved.color) ? saved.color : "honey",
      chatProvider: ["openai", "gemini", "custom", "offline"].includes(saved.chatProvider)
        ? saved.chatProvider
        : "openai",
      chatEndpoint: typeof saved.chatEndpoint === "string" ? saved.chatEndpoint.trim().slice(0, 500) : "",
      onboardingComplete: saved.onboardingComplete === true &&
        typeof saved.name === "string" && saved.name.trim().length > 0 &&
        learningGoals.includes(saved.goal),
      storageWarning: false
    };
  } catch (error) {
    console.warn("Memoria locale non disponibile:", error);
    return {
      name: "", correctAnswers: 0, lastActivity: "", goal: learningGoals[0],
      level: "easy", language: "it", color: "honey",
      lessonLanguage: "all", chatProvider: "openai", chatEndpoint: "",
      onboardingComplete: false, storageWarning: true
    };
  }
}

function saveLocalMemory() {
  try {
    localStorage.setItem(memoryStorageKey, JSON.stringify({
      name: memory.name,
      correctAnswers: memory.correctAnswers,
      lastActivity: memory.lastActivity,
      goal: memory.goal,
      level: memory.level,
      lessonLanguage: memory.lessonLanguage,
      language: memory.language,
      color: memory.color,
      chatProvider: memory.chatProvider,
      chatEndpoint: memory.chatEndpoint,
      onboardingComplete: memory.onboardingComplete
    }));
    memory.storageWarning = false;
    return true;
  } catch (error) {
    console.error("Non riesco a salvare la memoria locale:", error);
    memory.storageWarning = true;
    memoryStatus.textContent = "Non riesco a salvare la memoria su questo dispositivo.";
    return false;
  }
}

function renderMemory() {
  userNameInput.value = memory.name;
  learningGoalSelect.value = memory.goal;
  homeGreeting.textContent = memory.name
    ? `Ciao ${memory.name}! Impariamo l’italiano: ${memory.goal.toLowerCase()}.`
    : "Impara l’italiano con Hammy: scegli le tue preferenze e comincia quando vuoi.";
  const answersLabel = memory.correctAnswers === 1 ? "risposta corretta" : "risposte corrette";
  memorySummary.textContent = `${memory.name ? `Ciao ${memory.name}! ` : ""}Il tuo obiettivo: ${memory.goal.toLowerCase()}. Hai completato ${memory.correctAnswers} ${answersLabel}.`;
  if (memory.storageWarning) {
    memoryStatus.textContent = "La memoria locale non è disponibile in questo browser.";
  } else if (memory.lastActivity) {
    const date = new Date(memory.lastActivity);
    const formattedDate = Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("it-IT").format(date);
    memoryStatus.textContent = formattedDate
      ? `Ultimo allenamento: ${formattedDate}. Memoria salvata solo su questo dispositivo.`
      : "Memoria salvata solo su questo dispositivo.";
  } else {
    memoryStatus.textContent = "Nome e progressi restano solo su questo dispositivo.";
  }
}

function applyHamsterColor(colorName) {
  const color = hamsterColors[colorName];
  if (!color) return;
  const root = document.documentElement.style;
  root.setProperty("--hamster-face", color.face);
  root.setProperty("--hamster-body", color.body);
  root.setProperty("--hamster-paw", color.paw);
  root.setProperty("--hamster-ear", color.ear);
  root.setProperty("--hamster-inner-ear", color.innerEar);
}

function getHamsterJoke(language = hamsterLanguage) {
  const jokes = {
    it: [
      "Perché il criceto porta una scala nel prato? Per arrivare ai semi più in alto!",
      "Ho chiesto al barattolo dei semi se voleva aprirsi. Mi ha lasciato in sospeso!",
      "Il mio sport preferito è la corsa ai semi: vinco sempre, soprattutto se parto vicino alla ciotola!"
    ],
    hi: [
      "हम्सटर मैदान में सीढ़ी क्यों लाया? सबसे ऊपर वाले बीज तक पहुँचने के लिए!",
      "मैंने बीज के डिब्बे से खुलने को कहा। उसने कहा, ‘देखते हैं!’",
      "मेरा पसंदीदा खेल बीजों की दौड़ है—खासकर जब मैं कटोरी के पास से शुरू करता हूँ!"
    ],
    en: [
      "Why did the hamster bring a ladder to the meadow? To reach the seeds up high!",
      "I asked the seed jar to open. It left me hanging!",
      "My favourite sport is seed racing. I always win, especially when I start by the bowl!"
    ]
  };
  const options = jokes[language] || jokes.it;
  return options[Math.floor(Math.random() * options.length)];
}

function playWithHamster() {
  openChat(false);
  const joke = getHamsterJoke();
  addChatMessage(joke, "hamster");
  chatHistory.push({ role: "assistant", content: joke });
  chatHistory = chatHistory.slice(-12);
  speak(joke, hamsterDialogues[hamsterLanguage].locale);
  if (!hamster.classList.contains("dancing")) {
    hamster.classList.add("playing");
    clearTimeout(hamsterPlayTimeout);
    hamsterPlayTimeout = setTimeout(() => hamster.classList.remove("playing"), 750);
  }
}

hamster.addEventListener("click", playWithHamster);

document.querySelector("#saveNameButton").addEventListener("click", () => {
  memory.name = userNameInput.value.trim().replace(/\s+/g, " ").slice(0, 24);
  const saved = saveLocalMemory();
  renderMemory();
  refreshLessonLanguageStatus();
  if (saved) {
    memoryStatus.textContent = memory.name
      ? `Piacere, ${memory.name}! Da ora ti chiamerò così.`
      : "Nome rimosso. I progressi sono ancora salvati.";
  }
});

learningGoalSelect.addEventListener("change", () => {
  memory.goal = learningGoalSelect.value;
  saveLocalMemory();
  renderMemory();
});

onboardingForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = onboardingNameInput.value.trim().replace(/\s+/g, " ").slice(0, 24);
  if (!name) {
    onboardingNameInput.setCustomValidity("Inserisci il tuo nome per continuare.");
    onboardingNameInput.reportValidity();
    return;
  }
  onboardingNameInput.setCustomValidity("");
  memory.name = name;
  memory.goal = onboardingGoalSelect.value;
  memory.onboardingComplete = true;
  const saved = saveLocalMemory();
  renderMemory();
  onboardingStatus.textContent = saved
    ? "Perfetto! Ricorderò il tuo nome e questo obiettivo su questo dispositivo."
    : "Puoi iniziare, ma il browser non riesce a conservare le tue scelte.";
  onboardingDialog.close();
  if (window.location.hash === "#libri") booksDialog.showModal();
});

onboardingNameInput.addEventListener("input", () => onboardingNameInput.setCustomValidity(""));
onboardingDialog.addEventListener("cancel", event => {
  if (!memory.onboardingComplete) event.preventDefault();
});

userNameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("#saveNameButton").click();
  }
});

document.querySelector("#clearMemoryButton").addEventListener("click", () => {
  if (!window.confirm("Vuoi cancellare nome, obiettivo, progressi e preferenze salvati su questo dispositivo?")) return;
  memory = {
    name: "", correctAnswers: 0, lastActivity: "", goal: learningGoals[0],
    level: "easy", language: "it", color: "honey",
    lessonLanguage: "all", chatProvider: "openai", chatEndpoint: "",
    onboardingComplete: false, storageWarning: false
  };
  lessons = allLessons.filter(lesson => lesson.level === memory.level);
  index = 0;
  lessonLevelSelect.value = memory.level;
  lessonSourceLanguageSelect.value = memory.lessonLanguage;
  hamsterLanguageSelect.value = memory.language;
  hamsterColorSelect.value = memory.color;
  chatProviderSelect.value = memory.chatProvider;
  chatEndpointInput.value = memory.chatEndpoint;
  setHamsterLanguage(memory.language);
  applyHamsterColor(memory.color);
  const saved = saveLocalMemory();
  renderMemory();
  if (saved) {
    memoryStatus.textContent = "Memoria e preferenze cancellate da questo dispositivo.";
    onboardingNameInput.value = "";
    onboardingGoalSelect.value = memory.goal;
    onboardingDialog.showModal();
  }
});

document.querySelector("#startLessonButton").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  lessonLanguageStatus.textContent = "Hammy prepara la lezione…";
  const ready = await loadLessonsForPreferences();
  button.disabled = false;
  if (!ready) return;
  homeScreen.hidden = true;
  lessonScreen.hidden = false;
  renderLesson();
  roamHamster();
});

document.querySelector("#homeButton").addEventListener("click", () => {
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  lessonScreen.hidden = true;
  homeScreen.hidden = false;
  roamHamster();
});

lessonLevelSelect.addEventListener("change", () => {
  memory.level = lessonLevelSelect.value;
  saveLocalMemory();
  index = 0;
  locked = false;
  clearTimeout(lessonTimeout);
  refreshLessonLanguageStatus();
});

lessonSourceLanguageSelect.addEventListener("change", () => {
  memory.lessonLanguage = lessonSourceLanguageSelect.value;
  saveLocalMemory();
  index = 0;
  refreshLessonLanguageStatus();
});

hamsterLanguageSelect.addEventListener("change", () => {
  activeChatRecognition?.abort();
  setHamsterLanguage(hamsterLanguageSelect.value);
});

function setHamsterLanguage(language) {
  hamsterLanguage = language;
  memory.language = language;
  saveLocalMemory();
  hamsterLanguageSelect.value = language;
  speechBubble.textContent = hamsterDialogues[language].readyMessage;
  if (chatDialog.open) updateChatVoiceStatus();
}

hamsterColorSelect.addEventListener("change", () => {
  memory.color = hamsterColorSelect.value;
  saveLocalMemory();
  applyHamsterColor(hamsterColorSelect.value);
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  const prompt = deferredInstallPrompt;
  if (!prompt) return;

  deferredInstallPrompt = undefined;
  installButton.disabled = true;
  try {
    await prompt.prompt();
    await prompt.userChoice;
  } finally {
    installButton.disabled = false;
    installButton.hidden = true;
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = undefined;
  installButton.hidden = true;
});

function refreshLessonLanguageStatus() {
  const language = lessonLanguages.find(item => item.code === memory.lessonLanguage);
  if (!language || ["all", "en", "hi"].includes(language.code)) {
    lessonLanguageStatus.textContent = "";
  } else if (memory.chatProvider === "offline") {
    lessonLanguageStatus.textContent =
      `${language.flag} Per le lezioni in ${language.name} serve una connessione IA online; offline sono disponibili inglese e hindi.`;
  } else if (!chatEndpointInput.value.trim()) {
    lessonLanguageStatus.textContent =
      `${language.flag} Per preparare le lezioni in ${language.name}, configura l'URL del backend IA.`;
  } else {
    lessonLanguageStatus.textContent =
      `${language.flag} Hammy preparerà le frasi in ${language.name} tramite il backend IA quando inizi la lezione.`;
  }
}

async function loadLessonsForPreferences() {
  const generation = ++lessonLoadGeneration;
  const level = memory.level;
  const languageCode = memory.lessonLanguage;
  const language = lessonLanguages.find(item => item.code === languageCode);
  if (!language) {
    lessonLanguageStatus.textContent = "Seleziona una lingua valida per la lezione.";
    return false;
  }

  if (languageCode === "all" || languageCode === "en" || languageCode === "hi") {
    const matching = allLessons.filter(lesson =>
      lesson.level === level && (languageCode === "all" || lesson.lang === languageCode)
    );
    if (generation !== lessonLoadGeneration) return false;
    if (!matching.length) {
      lessonLanguageStatus.textContent = "Non ci sono ancora lezioni per questa combinazione.";
      return false;
    }
    lessons = matching;
    index = 0;
    lessonLanguageStatus.textContent = "";
    return true;
  }

  if (memory.chatProvider === "offline") {
    refreshLessonLanguageStatus();
    return false;
  }

  const templates = allLessons.filter(lesson => lesson.level === level && lesson.lang === "en");
  if (!templates.length) {
    lessonLanguageStatus.textContent = "Non ci sono ancora frasi modello per questo livello.";
    return false;
  }

  lessonLanguageStatus.textContent = `Hammy sta preparando le frasi in ${language.name}…`;
  try {
    const translations = await requestLessonTranslations(
      languageCode,
      templates.map(lesson => lesson.prompt)
    );
    if (generation !== lessonLoadGeneration) return false;
    if (!Array.isArray(translations) || translations.length !== templates.length ||
        translations.some(text => typeof text !== "string" || !text.trim())) {
      throw new Error("Il backend non ha restituito tutte le traduzioni della lezione.");
    }
    lessons = templates.map((lesson, lessonIndex) => ({
      ...lesson,
      hint: `Scegli la traduzione italiana della frase in ${language.name}`,
      prompt: translations[lessonIndex],
      lang: languageCode
    }));
    index = 0;
    lessonLanguageStatus.textContent = "";
    return true;
  } catch (error) {
    if (generation !== lessonLoadGeneration) return false;
    console.error("Non riesco a preparare la lezione tradotta:", error);
    lessonLanguageStatus.textContent = error instanceof Error
      ? error.message
      : "Non riesco a preparare la lezione. Controlla il backend e riprova.";
    return false;
  }
}

function renderLesson() {
  locked = false;
  hamster.className = "hamster walking";
  const lesson = lessons[index];
  if (!lesson) {
    lessonLanguageStatus.textContent = "Non è stato possibile caricare una lezione.";
    return;
  }
  promptHint.textContent = lesson.hint;
  promptText.textContent = lesson.prompt;
  promptText.lang = lesson.lang;
  progressLabel.textContent = `${index + 1} / ${lessons.length}`;
  progressBar.style.width = `${((index + 1) / lessons.length) * 100}%`;
  speechBubble.textContent = hamsterDialogues[hamsterLanguage].readyMessage;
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
    memory.correctAnswers += 1;
    button.classList.add("correct");
    const dialogue = hamsterDialogues[hamsterLanguage];
    const praise = dialogue.correctMessages[index % dialogue.correctMessages.length];
    const encouragement = dialogue.continuationMessages[
      Math.floor(Math.random() * dialogue.continuationMessages.length)
    ];
    const message = `${praise} ${encouragement}`;
    speechBubble.textContent = message;
    hamster.classList.add("dancing");
    speak(message, dialogue.locale);
    clearTimeout(lessonTimeout);
    lessonTimeout = setTimeout(nextLesson, 2400);
  } else {
    button.classList.add("wrong");
    const dialogue = hamsterDialogues[hamsterLanguage];
    const message = dialogue.wrongMessages[Math.floor(Math.random() * dialogue.wrongMessages.length)];
    speechBubble.textContent = message;
    hamster.classList.add("angry");
    speak(message, dialogue.locale);
    setTimeout(() => hamster.classList.remove("angry"), 1100);
  }
  memory.lastActivity = new Date().toISOString();
  saveLocalMemory();
  renderMemory();
}

function nextLesson() {
  lessonTimeout = undefined;
  index = (index + 1) % lessons.length;
  renderLesson();
  applyHamsterColor(hamsterColorSelect.value);
}

function findSpeechVoice(locale) {
  const languageCode = locale.split("-")[0].toLowerCase();
  const voices = window.speechSynthesis.getVoices()
    .filter(voice => voice.lang.toLowerCase().startsWith(languageCode));
  return voices.find(voice =>
    voice.localService && hasEnhancedSpeechVoice(voice)
  ) || voices.find(voice => voice.localService && voice.default) ||
    voices.find(voice => voice.localService) ||
    voices.find(voice => voice.default) ||
    voices[0];
}

function hasEnhancedSpeechVoice(voice) {
  return /natural|neural|enhanced|premium/i.test(`${voice.name} ${voice.voiceURI}`);
}

function missingVoiceMessage(locale) {
  const languageNames = { "it-IT": "italiana", "hi-IN": "hindi", "en-US": "inglese" };
  return `Non trovo una voce ${languageNames[locale] || locale} installata. Aggiungila nelle impostazioni vocali del dispositivo per ascoltare Hammy in questa lingua.`;
}

function speechVoiceStatus(locale, voice) {
  if (!voice) return missingVoiceMessage(locale);
  if (hasEnhancedSpeechVoice(voice)) return "";
  return `La voce di sistema "${voice.name}" potrebbe sembrare sintetica. Installa una voce avanzata nelle impostazioni vocali del dispositivo per un suono più naturale.`;
}

function updateChatVoiceStatus() {
  if (!("speechSynthesis" in window)) {
    chatStatus.textContent = "La sintesi vocale non è supportata da questo browser.";
    return;
  }
  const locale = hamsterDialogues[hamsterLanguage].locale;
  chatStatus.textContent = speechVoiceStatus(locale, findSpeechVoice(locale));
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    if (chatDialog.open) updateChatVoiceStatus();
  });
}

function speak(text, locale = "it-IT") {
  if (!soundEnabled) return;
  if (!("speechSynthesis" in window)) {
    if (chatDialog.open) chatStatus.textContent = "La sintesi vocale non è supportata da questo browser.";
    return;
  }
  const voice = findSpeechVoice(locale);
  if (!voice) {
    if (chatDialog.open) chatStatus.textContent = missingVoiceMessage(locale);
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locale;
  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 0.82;
  utterance.voice = voice;
  if (chatDialog.open) chatStatus.textContent = speechVoiceStatus(locale, voice);
  window.speechSynthesis.speak(utterance);
}

function getOfflineChatReply(message) {
  const locale = hamsterDialogues[hamsterLanguage].locale;
  const normalized = message.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const includesAny = (...terms) => terms.some(term => normalized.includes(term));
  const currentLesson = lessons[index];
  const levelNames = {
    it: { easy: "Facile", medium: "Medio", hard: "Difficile" },
    hi: { easy: "आसान", medium: "मध्यम", hard: "कठिन" },
    en: { easy: "easy", medium: "medium", hard: "difficult" }
  };
  const selectedLevel = levelNames[hamsterLanguage][lessonLevelSelect.value];

  if (hamsterLanguage === "it") {
    if (includesAny("battuta", "barzelletta", "fai ridere", "fammi ridere", "divertent", "scherzo")) {
      return getHamsterJoke("it");
    }
    if (includesAny("come mi chiamo", "chi sono", "mi ricordi", "cosa ricordi")) {
      return memory.name
        ? `Ti chiami ${memory.name}. Ricordo anche che hai completato ${memory.correctAnswers} risposte corrette; non salvo i messaggi della chat.`
        : "Non conosco ancora il tuo nome. Puoi salvarlo nella home; ricorderò il nome e i progressi, non i messaggi della chat.";
    }
    if (includesAny("i miei progressi", "cosa ho fatto", "quante risposte", "quanti punti")) {
      return memory.name
        ? `${memory.name}, hai completato ${memory.correctAnswers} risposte corrette. Il conteggio è salvato solo su questo dispositivo.`
        : `Hai completato ${memory.correctAnswers} risposte corrette. Il conteggio è salvato solo su questo dispositivo.`;
    }
    if (includesAny("cosa mi insegni", "cosa devo imparare", "qual è il mio obiettivo")) {
      return `Il tuo obiettivo è ${localizedLearningGoal(hamsterLanguage)}. Le mie lezioni e risposte sono preparate offline e restano su questi argomenti.`;
    }
    if (includesAny("ciao", "salve", "buongiorno", "buonasera")) {
      return "Ciao! Sono Hammy, il tuo compagno di studio. Possiamo chiacchierare oppure allenarci con le traduzioni: da cosa vuoi cominciare?";
    }
    if (includesAny("come stai", "come va", "tutto bene")) {
      return "Sto benissimo, grazie: ho fatto stretching alle zampette e sono pronto a studiare. E tu, vuoi raccontarmi come va o preferisci una domanda d'italiano?";
    }
    if (includesAny("come ti chiami", "chi sei", "il tuo nome")) {
      return "Mi chiamo Hammy. Sono un criceto curioso e il mio lavoro è aiutarti a imparare l'italiano, un'espressione alla volta.";
    }
    if (includesAny("anime", "manga", "cartoni giapponesi")) {
      return "Certo! Posso aiutarti a parlare di anime in italiano: «personaggio» significa character, «trama» significa plot e «episodio» significa episode. Dimmi che genere ti piace o scrivi una frase breve da chiarire. Le mie risposte sono offline, quindi potrei non conoscere ogni serie e non fornisco copioni completi.";
    }
    if (includesAny("traduci", "traduzione", "significa", "vuol dire", "ripeti", "lezione")) {
      return `Nella lezione attuale trovi «${currentLesson.prompt}». La traduzione corretta è «${currentLesson.correct}». Prova a ripeterla ad alta voce, poi scegli la risposta sullo schermo.`;
    }
    if (includesAny("aiuto", "insegn", "impar", "consiglio")) {
      return `Volentieri! Hai selezionato il livello ${selectedLevel}. Leggi la frase, prova a tradurla senza fretta e poi confronta la tua risposta: sbagliare fa parte dell'allenamento.`;
    }
    if (includesAny("grazie", "bravo", "gentile")) {
      return "Prego! Mi fa piacere studiare con te. Ogni parola imparata è un semino in più nel nostro barattolo dei progressi.";
    }
    if (includesAny("arrivederci", "a dopo", "devo andare", "ciao ciao")) {
      return "A presto! Riposati e torna quando vuoi: terrò da parte un semino e una nuova frase per la prossima lezione.";
    }
    return "Ti ascolto! Per ora so aiutarti con saluti, presentazioni, traduzioni e consigli per la lezione. Puoi anche chiedermi che cosa significa la frase sullo schermo.";
  }

  if (hamsterLanguage === "hi") {
    if (includesAny("मज़ाक", "मजाक", "चुटकुला", "हँसाओ", "हंसाओ")) {
      return getHamsterJoke("hi");
    }
    if (includesAny("मेरा नाम", "मुझे याद", "मैं कौन", "क्या याद")) {
      return memory.name
        ? `तुम्हारा नाम ${memory.name} है। मुझे यह भी याद है कि तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। मैं चैट के संदेश सेव नहीं करता।`
        : "मुझे अभी तुम्हारा नाम नहीं पता। उसे होम पेज पर सेव कर सकते हो। मैं नाम और पढ़ाई की प्रगति याद रखूँगा, चैट के संदेश नहीं।";
    }
    if (includesAny("मेरी प्रगति", "मैंने क्या किया", "कितने जवाब", "कितने अंक")) {
      return memory.name
        ? `${memory.name}, तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। यह गिनती सिर्फ़ इसी डिवाइस पर सेव है।`
        : `तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। यह गिनती सिर्फ़ इसी डिवाइस पर सेव है।`;
    }
    if (includesAny("मुझे क्या सिखाओगे", "मुझे क्या सीखना", "मेरा लक्ष्य")) {
      return `तुम्हारा लक्ष्य ${localizedLearningGoal(hamsterLanguage)} है। मेरे पाठ और जवाब offline तैयार हैं और इन्हीं विषयों तक सीमित हैं।`;
    }
    if (includesAny("नमस्ते", "नमस्कार", "हैलो")) {
      return "नमस्ते! मैं हैमी हूँ, तुम्हारा पढ़ाई का साथी। हम बातचीत कर सकते हैं या इतालवी शब्दों का अभ्यास कर सकते हैं—तुम कहाँ से शुरू करना चाहोगे?";
    }
    if (includesAny("कैसे हो", "कैसा चल रहा", "सब ठीक")) {
      return "मैं बढ़िया हूँ—मेरे पंजे थोड़ी कसरत करके तैयार हैं! तुम बताओ, तुम्हारा दिन कैसा है? चाहो तो हम इतालवी का एक नया सवाल भी कर सकते हैं।";
    }
    if (includesAny("नाम", "कौन हो")) {
      return "मेरा नाम हैमी है। मैं एक जिज्ञासु हम्सटर हूँ और हर दिन तुम्हें इतालवी की एक नई अभिव्यक्ति सीखने में मदद करता हूँ।";
    }
    if (includesAny("एनीमे", "ऐनिमे", "मंगा", "anime")) {
      return "बिल्कुल! मैं तुम्हें इतालवी में एनीमे के बारे में बात करने में मदद कर सकता हूँ: «personaggio» का अर्थ character, «trama» का अर्थ कहानी और «episodio» का अर्थ episode है। तुम्हें कौन-सी शैली पसंद है? कोई छोटा वाक्य लिखो, मैं समझाने की कोशिश करूँगा। मेरे जवाब offline हैं, इसलिए मुझे हर series की जानकारी नहीं होती और मैं पूरे scripts नहीं दे सकता।";
    }
    if (includesAny("अनुवाद", "मतलब", "दोहर", "पाठ")) {
      return `इस पाठ में «${currentLesson.prompt}» दिया गया है। इसका सही इतालवी अनुवाद «${currentLesson.correct}» है। इसे ज़ोर से बोलकर देखो, फिर स्क्रीन पर सही जवाब चुनो।`;
    }
    if (includesAny("मदद", "सीख", "सिखा", "सलाह")) {
      return `ज़रूर! तुमने ${selectedLevel} स्तर चुना है। वाक्य को ध्यान से पढ़ो, इतालवी में अनुवाद करने की कोशिश करो, और फिर अपना जवाब जाँचो। गलती करना सीखने का हिस्सा है।`;
    }
    if (includesAny("धन्यवाद", "शुक्रिया", "अच्छे")) {
      return "तुम्हारा स्वागत है! तुम्हारे साथ पढ़ना अच्छा लगता है। सीखा हुआ हर नया शब्द हमारी प्रगति के डिब्बे में एक और सूरजमुखी का बीज है।";
    }
    if (includesAny("अलविदा", "फिर मिलेंगे", "जाना")) {
      return "जल्दी फिर मिलेंगे! आराम करो और जब चाहो लौट आना—मैं अगली इतालवी पंक्ति और एक बीज तैयार रखूँगा।";
    }
    return "मैं सुन रहा हूँ! अभी मैं अभिवादन, परिचय, अनुवाद और पाठ के सुझावों में मदद कर सकता हूँ। स्क्रीन पर दिए गए वाक्य का अर्थ भी पूछ सकते हो।";
  }

  if (includesAny("joke", "funny", "make me laugh", "tell me a joke")) {
    return getHamsterJoke("en");
  }
  if (includesAny("my name", "who am i", "remember me", "what do you remember")) {
    return memory.name
      ? `Your name is ${memory.name}. I also remember that you've completed ${memory.correctAnswers} correct answers; I don't save chat messages.`
      : "I don't know your name yet. You can save it on the home page; I'll remember your name and learning progress, not your chat messages.";
  }
  if (includesAny("my progress", "what have i done", "how many answers", "how many points")) {
    return memory.name
      ? `${memory.name}, you've completed ${memory.correctAnswers} correct answers. This count is saved only on this device.`
      : `You've completed ${memory.correctAnswers} correct answers. This count is saved only on this device.`;
  }
  if (includesAny("what are you teaching me", "what should i learn", "my goal")) {
    return `Your goal is ${localizedLearningGoal(hamsterLanguage)}. My lessons and replies are prepared offline and stay within these topics.`;
  }
  if (includesAny("hello", "hey", "good morning", "good evening") || /\bhi\b/.test(normalized)) {
    return "Hello! I'm Hammy, your study buddy. We can chat or practise Italian translations together. What would you like to start with?";
  }
  if (includesAny("how are you", "how's it going", "how are things")) {
    return "I'm doing well, thank you. I've stretched my tiny paws and I'm ready to learn. How are you—and would you like to chat or try an Italian question?";
  }
  if (includesAny("your name", "who are you", "what are you")) {
    return "I'm Hammy, a curious little hamster and your Italian-learning companion. I'll help you practise one useful expression at a time.";
  }
  if (includesAny("anime", "manga")) {
    return "Sure! I can help you talk about anime in Italian: «personaggio» means character, «trama» means plot, and «episodio» means episode. Tell me what kind of story you enjoy or type a short phrase you'd like to understand. My replies are offline, so I may not know every series and can't provide full scripts.";
  }
  if (includesAny("translate", "translation", "what does", "meaning", "repeat", "lesson")) {
    return `The current lesson says “${currentLesson.prompt}”. Its correct Italian translation is “${currentLesson.correct}”. Try saying it aloud, then choose your answer on the screen.`;
  }
  if (includesAny("help", "teach", "learn", "advice", "tip")) {
    return `Of course. You've selected the ${selectedLevel} level. Read the prompt, try translating it, then check your answer. Making mistakes is a normal part of learning.`;
  }
  if (includesAny("thank", "thanks", "great", "kind")) {
    return "You're welcome! I enjoy learning with you. Every new word is another sunflower seed in our little progress jar.";
  }
  if (includesAny("goodbye", "bye", "see you", "got to go")) {
    return "See you soon! Come back whenever you're ready; I'll have another Italian phrase and a sunflower seed waiting for you.";
  }
  return "I'm listening. I can help with greetings, introductions, translations and lesson tips. You can also ask what the phrase on the screen means.";
}

function addChatMessage(text, role) {
  const message = document.createElement("p");
  message.className = `chat-line ${role}`;
  message.textContent = text;
  message.lang = hamsterDialogues[hamsterLanguage].locale;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setChatBusy(isBusy) {
  chatSending = isBusy;
  chatForm.querySelector(".chat-send").disabled = isBusy;
  chatMicButton.disabled = isBusy;
  chatInput.disabled = isBusy;
}

function backendUrl(resource) {
  const endpoint = chatEndpointInput.value.trim();
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw new Error("Inserisci l'URL del backend IA per usare la modalità online.");
  }
  const localHost = ["localhost", "127.0.0.1"].includes(url.hostname);
  if (url.protocol !== "https:" && !(localHost && url.protocol === "http:")) {
    throw new Error("Il backend IA deve usare HTTPS.");
  }
  const path = url.pathname.replace(/\/+$/, "");
  url.pathname = /\/api\/(chat|lessons)$/.test(path)
    ? path.replace(/\/api\/(chat|lessons)$/, `/api/${resource}`)
    : `${path}/api/${resource}`;
  url.search = "";
  url.hash = "";
  return url;
}

async function postToBackend(resource, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(backendUrl(resource), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    if (!response.ok) {
      throw new Error(`Il backend IA ha risposto con errore (${response.status}).`);
    }
    try {
      return await response.json();
    } catch {
      throw new Error("Il backend IA ha restituito una risposta non valida.");
    }
  } finally {
    clearTimeout(timeout);
  }
}

async function requestOnlineChatReply() {
  const result = await postToBackend("chat", {
    provider: memory.chatProvider,
    language: hamsterLanguage,
    messages: chatHistory.slice(-12)
  });
  if (typeof result.reply !== "string" || !result.reply.trim()) {
    throw new Error("Il backend IA non ha restituito una risposta valida.");
  }
  return result.reply.trim().slice(0, 2000);
}

async function requestLessonTranslations(language, phrases) {
  const result = await postToBackend("lessons", {
    provider: memory.chatProvider,
    language,
    phrases
  });
  if (!Array.isArray(result.translations)) {
    throw new Error("Il backend IA non ha restituito le traduzioni della lezione.");
  }
  return result.translations;
}

async function sendChatMessage(rawMessage) {
  const message = rawMessage.trim();
  if (!message || chatSending) return;
  addChatMessage(message, "user");
  chatInput.value = "";
  chatHistory.push({ role: "user", content: message });
  chatHistory = chatHistory.slice(-12);

  if (memory.chatProvider === "offline") {
    const reply = getOfflineChatReply(message);
    addChatMessage(reply, "hamster");
    chatHistory.push({ role: "assistant", content: reply });
    chatHistory = chatHistory.slice(-12);
    speak(reply, hamsterDialogues[hamsterLanguage].locale);
    return;
  }

  setChatBusy(true);
  chatStatus.textContent = "Hammy sta pensando…";
  try {
    const reply = await requestOnlineChatReply();
    addChatMessage(reply, "hamster");
    chatHistory.push({ role: "assistant", content: reply });
    chatHistory = chatHistory.slice(-12);
    speak(reply, hamsterDialogues[hamsterLanguage].locale);
  } catch (error) {
    console.error("La risposta online di Hammy non è riuscita:", error);
    chatStatus.textContent = error instanceof Error
      ? error.message
      : "Non riesco a ricevere una risposta dal backend IA.";
  } finally {
    setChatBusy(false);
  }
}

function openChat(shouldFocusInput = true) {
  if (chatMessages.childElementCount === 0) {
    const welcome = {
      it: `Ciao${memory.name ? ` ${memory.name}` : ""}! Sono Hammy. Oggi ci concentriamo su ${localizedLearningGoal("it")}.`,
      hi: `नमस्ते${memory.name ? ` ${memory.name}` : ""}! मैं हैमी हूँ। आज हम ${localizedLearningGoal("hi")} पर ध्यान देंगे।`,
      en: `Hello${memory.name ? ` ${memory.name}` : ""}! I'm Hammy. Today we'll focus on ${localizedLearningGoal("en")}.`
    };
    addChatMessage(welcome[hamsterLanguage], "hamster");
  }
  chatDialog.showModal();
  updateChatVoiceStatus();
  if (shouldFocusInput) chatInput.focus();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function buildBookHtml(book) {
  const storySection = (title, paragraphs) => `
    <section>
      <h2>${title}</h2>
      ${paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </section>`;
  const vocabularyRows = book.vocabulary.map(word => `
    <tr>
      <td>${escapeHtml(word.italian)}</td>
      <td>${escapeHtml(word.english)}</td>
      <td lang="hi">${escapeHtml(word.hindi)}</td>
    </tr>`).join("");

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(book.title)} · Hamster Italiano</title>
  <style>
    :root{font-family:system-ui,sans-serif;color:#302820;background:#fff8ed}
    body{max-width:760px;margin:0 auto;padding:24px;line-height:1.7}
    h1{color:#805a37}h2{margin-top:2rem;color:#805a37}
    section{padding:16px;margin:16px 0;background:#fff;border-radius:16px}
    table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #eadbbd;text-align:left}
    @media(max-width:480px){body{padding:16px}th,td{padding:6px;font-size:14px}}
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(book.title)}</h1>
    <p>${escapeHtml(book.subtitle)} · Racconto originale per giovani lettori</p>
    ${storySection("Italiano facile", book.italian)}
    ${storySection("English translation", book.english)}
    ${storySection("हिंदी अनुवाद", book.hindi)}
    <section>
      <h2>Parole utili · Useful words · उपयोगी शब्द</h2>
      <table>
        <thead><tr><th>Italiano</th><th>English</th><th lang="hi">हिन्दी</th></tr></thead>
        <tbody>${vocabularyRows}</tbody>
      </table>
    </section>
  </main>
</body>
</html>`;
}

function renderBookCatalog() {
  hamsterBooks.forEach(book => {
    const card = document.createElement("article");
    card.className = "book-card";
    const title = document.createElement("h3");
    title.textContent = book.title;
    const description = document.createElement("p");
    description.textContent = book.subtitle;
    const download = document.createElement("button");
    download.type = "button";
    download.textContent = "Scarica HTML";
    download.addEventListener("click", () => {
      const file = new Blob([buildBookHtml(book)], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${book.slug}.html`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      booksStatus.textContent = "Download avviato. Su iPhone, se si apre un'anteprima, usa Condividi > Salva su File.";
    });
    card.append(title, description, download);
    bookList.appendChild(card);
  });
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
  const totalPairs = sourceLessons.length;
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
        status.textContent = `Coppie trovate: ${matched} / ${totalPairs}`;
        selected.length = 0;
        lockedCards = false;
        if (matched === totalPairs) status.textContent = "Hai trovato tutte le coppie! Il criceto festeggia! 🎉";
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
document.querySelector("#homeGamesButton").addEventListener("click", openGameMenu);
document.querySelector("#homeBooksButton").addEventListener("click", () => booksDialog.showModal());
document.querySelector("#closeBooksButton").addEventListener("click", () => booksDialog.close());
renderBookCatalog();
document.querySelector("#chatButton").addEventListener("click", openChat);
document.querySelector("#homeChatButton").addEventListener("click", openChat);
document.querySelector("#closeChatButton").addEventListener("click", () => chatDialog.close());
chatProviderSelect.addEventListener("change", () => {
  memory.chatProvider = chatProviderSelect.value;
  saveLocalMemory();
  refreshLessonLanguageStatus();
});
chatEndpointInput.addEventListener("change", () => {
  memory.chatEndpoint = chatEndpointInput.value.trim().slice(0, 500);
  chatEndpointInput.value = memory.chatEndpoint;
  saveLocalMemory();
  refreshLessonLanguageStatus();
});
refreshLessonLanguageStatus();
chatDialog.addEventListener("close", () => {
  activeChatRecognition?.abort();
  activeChatRecognition = undefined;
  chatMicButton.classList.remove("listening");
  chatStatus.textContent = "";
});
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
});
chatMicButton.addEventListener("click", () => {
  if (activeChatRecognition) {
    activeChatRecognition.stop();
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    chatStatus.textContent = "Il riconoscimento vocale non è disponibile qui: puoi scrivere il messaggio.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = hamsterDialogues[hamsterLanguage].locale;
  recognition.intermediateResults = false;
  activeChatRecognition = recognition;
  recognition.addEventListener("start", () => {
    chatMicButton.classList.add("listening");
    chatStatus.textContent = "Ti ascolto…";
  });
  recognition.addEventListener("end", () => {
    if (activeChatRecognition === recognition) activeChatRecognition = undefined;
    chatMicButton.classList.remove("listening");
    if (chatStatus.textContent === "Ti ascolto…") chatStatus.textContent = "";
  });
  recognition.addEventListener("error", event => {
    chatStatus.textContent = event.error === "not-allowed"
      ? "Consenti l'accesso al microfono nelle impostazioni del browser."
      : "Non ho capito bene. Riprova oppure scrivi il messaggio.";
  });
  recognition.addEventListener("result", event => {
    const transcript = event.results[0][0].transcript.trim();
    const lesson = !lessonScreen.hidden ? lessons[index] : undefined;
    const normalizedTranscript = transcript.replace(/[.,!?;:]/g, "").toLocaleLowerCase("it");
    const spokenAnswer = lesson?.answers.find(answer =>
      answer.toLocaleLowerCase("it") === normalizedTranscript
    );
    const answerButton = spokenAnswer &&
      [...answerList.children].find(item => item.textContent === spokenAnswer);
    if (spokenAnswer && answerButton) {
      chatDialog.close();
      checkAnswer(spokenAnswer, answerButton);
    } else {
      sendChatMessage(transcript);
    }
  });
  try {
    recognition.start();
  } catch {
    activeChatRecognition = undefined;
    chatStatus.textContent = "Non riesco ad avviare il microfono. Puoi scrivere il messaggio.";
  }
});
document.querySelector("#closeGameButton").addEventListener("click", () => {
  clearGameTimers();
  gameDialog.close();
});
gameDialog.addEventListener("close", clearGameTimers);
document.querySelector("#quizGameButton").addEventListener("click", startQuickQuiz);
document.querySelector("#memoryGameButton").addEventListener("click", startMemoryGame);
document.querySelector("#listeningGameButton").addEventListener("click", startListeningGame);
if (!memory.onboardingComplete) {
  onboardingNameInput.value = memory.name;
  onboardingGoalSelect.value = memory.goal;
  onboardingDialog.showModal();
} else if (window.location.hash === "#libri") {
  booksDialog.showModal();
}
window.addEventListener("hashchange", () => {
  if (memory.onboardingComplete && window.location.hash === "#libri" && !booksDialog.open) {
    booksDialog.showModal();
  }
});

document.querySelector("#resetButton").addEventListener("click", () => {
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  index = 0;
  renderLesson();
});

document.querySelector("#soundButton").addEventListener("click", event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
  if (!soundEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
});

renderMemory();
applyHamsterColor(hamsterColorSelect.value);
renderLesson();
let hamsterRoamingTimer;

function roamHamster() {
  clearTimeout(hamsterRoamingTimer);
  clearTimeout(hamsterMoveTimeout);
  hamsterRoamer.classList.remove("moving");
  if (reducedMotionPreference.matches || document.hidden) return;

  const stageBounds = stage.getBoundingClientRect();
  if (stageBounds.width === 0 || stageBounds.height === 0) return;

  const inset = 8;
  const minX = inset;
  const maxX = stage.clientWidth - hamsterRoamer.offsetWidth - inset;
  const minY = Math.max(
    inset,
    speechBubble.getBoundingClientRect().bottom - stageBounds.top + 12
  );
  const maxY = stage.clientHeight - hamsterRoamer.offsetHeight - inset;
  if (maxX < minX || maxY < minY) {
    hamsterRoamingTimer = setTimeout(roamHamster, 2000);
    return;
  }

  const nextPosition = {
    x: Math.round(minX + Math.random() * (maxX - minX)),
    y: Math.round(minY + Math.random() * (maxY - minY))
  };
  const availableSeeds = [...stage.querySelectorAll(".meadow-seed:not([hidden])")];
  const targetSeed = availableSeeds.length && Math.random() < 0.72
    ? availableSeeds[Math.floor(Math.random() * availableSeeds.length)]
    : undefined;
  if (targetSeed) {
    const seedBounds = targetSeed.getBoundingClientRect();
    nextPosition.x = Math.min(maxX, Math.max(minX,
      Math.round(seedBounds.left - stageBounds.left + seedBounds.width / 2 - hamsterRoamer.offsetWidth / 2)));
    nextPosition.y = Math.min(maxY, Math.max(minY,
      Math.round(seedBounds.top - stageBounds.top + seedBounds.height / 2 - hamsterRoamer.offsetHeight + 14)));
  }
  hamsterRoamer.classList.add("moving");
  hamsterRoamer.style.bottom = "auto";
  hamsterRoamer.style.left = `${nextPosition.x}px`;
  hamsterRoamer.style.top = `${nextPosition.y}px`;
  hamsterMoveTimeout = setTimeout(() => {
    hamsterRoamer.classList.remove("moving");
    if (!targetSeed || targetSeed.hidden) return;
    targetSeed.hidden = true;
    hamster.classList.add("eating");
    speechBubble.textContent = {
      it: "Gnam, un semino! 🌻",
      hi: "कुरकुर, एक बीज! 🌻",
      en: "Crunch, a seed! 🌻"
    }[hamsterLanguage];
    hamsterPlayTimeout = setTimeout(() => hamster.classList.remove("eating"), 1800);
    setTimeout(() => {
      if (speechBubble.textContent === "Gnam, un semino! 🌻" ||
          speechBubble.textContent === "कुरकुर, एक बीज! 🌻" ||
          speechBubble.textContent === "Crunch, a seed! 🌻") {
        speechBubble.textContent = hamsterDialogues[hamsterLanguage].readyMessage;
      }
    }, 2200);
    const hiddenSeeds = [...stage.querySelectorAll(".meadow-seed[hidden]")];
    if (hiddenSeeds.length) {
      const nextSeed = hiddenSeeds[Math.floor(Math.random() * hiddenSeeds.length)];
      setTimeout(() => {
        nextSeed.hidden = false;
      }, 60000);
    }
  }, 3500);
  hamsterRoamingTimer = setTimeout(roamHamster, 5500 + Math.random() * 2500);
}

window.addEventListener("resize", roamHamster);
document.addEventListener("visibilitychange", roamHamster);
reducedMotionPreference.addEventListener("change", roamHamster);
roamHamster();
