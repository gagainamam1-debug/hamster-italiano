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

const hamsterLanguageChoices = [
  { code: "it", name: "Italiano", flag: "🇮🇹", locale: "it-IT" },
  ...lessonLanguages.filter(language => language.code !== "all")
];
const chapterLevels = ["A1", "A2", "B1"];
const chapterCategories = [
  { id: "film", emoji: "🎬", label: "Film e serie" },
  { id: "giochi", emoji: "🎮", label: "Giochi" },
  { id: "sport", emoji: "⚽", label: "Sport" },
  { id: "musica", emoji: "🎵", label: "Musica" },
  { id: "animali", emoji: "🐾", label: "Animali" },
  { id: "cibo", emoji: "🍕", label: "Cibo" },
  { id: "viaggi", emoji: "✈️", label: "Viaggi" },
  { id: "scuola-lavoro", emoji: "📚", label: "Scuola e lavoro" },
  { id: "famiglia-amici", emoji: "💛", label: "Famiglia e amici" }
];
const chapterCategoryIds = chapterCategories.map(category => category.id);
const chapterCategoryLabels = Object.fromEntries(chapterCategories.map(category => [category.id, category.label]));
const chapterData = typeof hamsterChapters !== "undefined" && Array.isArray(hamsterChapters)
  ? hamsterChapters
  : [];
const chapterById = new Map(chapterData.map(chapter => [chapter.id, chapter]));
const chapterGroups = new Map();
chapterData.forEach(chapter => {
  const key = `${chapter.level}|${chapter.category}`;
  if (!chapterGroups.has(key)) chapterGroups.set(key, []);
  chapterGroups.get(key).push(chapter);
});

function getChapterGroup(level, category) {
  return chapterGroups.get(`${level}|${category}`) || [];
}

const allLessons = [
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Hello",
    "lang": "en",
    "answers": [
      "Ciao",
      "Grazie",
      "Per favore",
      "Buonanotte"
    ],
    "correct": "Ciao",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Good morning",
    "lang": "en",
    "answers": [
      "Buonasera",
      "Buongiorno",
      "Buonanotte",
      "Arrivederci"
    ],
    "correct": "Buongiorno",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Good evening",
    "lang": "en",
    "answers": [
      "Ciao",
      "Buongiorno",
      "Buonanotte",
      "Buonasera"
    ],
    "correct": "Buonasera",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Good night",
    "lang": "en",
    "answers": [
      "Buongiorno",
      "Buonanotte",
      "Benvenuto",
      "A domani"
    ],
    "correct": "Buonanotte",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Goodbye",
    "lang": "en",
    "answers": [
      "Salute",
      "Prego",
      "Arrivederci",
      "Mi dispiace"
    ],
    "correct": "Arrivederci",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Please",
    "lang": "en",
    "answers": [
      "Arrivederci",
      "Buonasera",
      "Per favore",
      "Scusa"
    ],
    "correct": "Per favore",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Thank you",
    "lang": "en",
    "answers": [
      "Scusa",
      "Grazie",
      "Prego",
      "Addio"
    ],
    "correct": "Grazie",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "You're welcome",
    "lang": "en",
    "answers": [
      "Grazie",
      "Prego",
      "Scusa",
      "Salve"
    ],
    "correct": "Prego",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Excuse me",
    "lang": "en",
    "answers": [
      "Grazie",
      "Scusa",
      "Prego",
      "Buonanotte"
    ],
    "correct": "Scusa",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Sorry",
    "lang": "en",
    "answers": [
      "Buongiorno",
      "Per favore",
      "Mi dispiace",
      "Prego"
    ],
    "correct": "Mi dispiace",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Yes",
    "lang": "en",
    "answers": [
      "Mai",
      "No",
      "Forse",
      "Sì"
    ],
    "correct": "Sì",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "No",
    "lang": "en",
    "answers": [
      "Sempre",
      "Sì",
      "Forse",
      "No"
    ],
    "correct": "No",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "My name is...",
    "lang": "en",
    "answers": [
      "Ho...",
      "Mi chiamo...",
      "Sono da...",
      "Voglio..."
    ],
    "correct": "Mi chiamo...",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "What is your name?",
    "lang": "en",
    "answers": [
      "Quanti anni hai?",
      "Come stai?",
      "Dove abiti?",
      "Come ti chiami?"
    ],
    "correct": "Come ti chiami?",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am fine",
    "lang": "en",
    "answers": [
      "Sto bene",
      "Ho fame",
      "Sono stanco",
      "Ho freddo"
    ],
    "correct": "Sto bene",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "How much?",
    "lang": "en",
    "answers": [
      "Quanto costa?",
      "Dove sei?",
      "Chi è?",
      "Quando?"
    ],
    "correct": "Quanto costa?",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Water",
    "lang": "en",
    "answers": [
      "Latte",
      "Acqua",
      "Pane",
      "Vino"
    ],
    "correct": "Acqua",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Bread",
    "lang": "en",
    "answers": [
      "Formaggio",
      "Pane",
      "Riso",
      "Burro"
    ],
    "correct": "Pane",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Milk",
    "lang": "en",
    "answers": [
      "Acqua",
      "Latte",
      "Succo",
      "Caffè"
    ],
    "correct": "Latte",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Coffee",
    "lang": "en",
    "answers": [
      "Latte",
      "Tè",
      "Caffè",
      "Acqua"
    ],
    "correct": "Caffè",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Tea",
    "lang": "en",
    "answers": [
      "Caffè",
      "Tè",
      "Succo",
      "Latte"
    ],
    "correct": "Tè",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Apple",
    "lang": "en",
    "answers": [
      "Arancia",
      "Pera",
      "Banana",
      "Mela"
    ],
    "correct": "Mela",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "One",
    "lang": "en",
    "answers": [
      "Tre",
      "Due",
      "Uno",
      "Quattro"
    ],
    "correct": "Uno",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Two",
    "lang": "en",
    "answers": [
      "Cinque",
      "Uno",
      "Tre",
      "Due"
    ],
    "correct": "Due",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Three",
    "lang": "en",
    "answers": [
      "Quattro",
      "Due",
      "Tre",
      "Sei"
    ],
    "correct": "Tre",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Four",
    "lang": "en",
    "answers": [
      "Quattro",
      "Tre",
      "Cinque",
      "Sette"
    ],
    "correct": "Quattro",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Five",
    "lang": "en",
    "answers": [
      "Sei",
      "Quattro",
      "Cinque",
      "Otto"
    ],
    "correct": "Cinque",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Six",
    "lang": "en",
    "answers": [
      "Nove",
      "Cinque",
      "Sette",
      "Sei"
    ],
    "correct": "Sei",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Seven",
    "lang": "en",
    "answers": [
      "Dieci",
      "Sei",
      "Otto",
      "Sette"
    ],
    "correct": "Sette",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Eight",
    "lang": "en",
    "answers": [
      "Otto",
      "Sette",
      "Nove",
      "Dieci"
    ],
    "correct": "Otto",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Nine",
    "lang": "en",
    "answers": [
      "Otto",
      "Nove",
      "Dieci",
      "Sette"
    ],
    "correct": "Nove",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Ten",
    "lang": "en",
    "answers": [
      "Nove",
      "Dieci",
      "Otto",
      "Undici"
    ],
    "correct": "Dieci",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Red",
    "lang": "en",
    "answers": [
      "Giallo",
      "Blu",
      "Verde",
      "Rosso"
    ],
    "correct": "Rosso",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Blue",
    "lang": "en",
    "answers": [
      "Bianco",
      "Rosso",
      "Nero",
      "Blu"
    ],
    "correct": "Blu",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Green",
    "lang": "en",
    "answers": [
      "Blu",
      "Giallo",
      "Rosso",
      "Verde"
    ],
    "correct": "Verde",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Yellow",
    "lang": "en",
    "answers": [
      "Nero",
      "Verde",
      "Bianco",
      "Giallo"
    ],
    "correct": "Giallo",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Black",
    "lang": "en",
    "answers": [
      "Nero",
      "Bianco",
      "Grigio",
      "Blu"
    ],
    "correct": "Nero",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "White",
    "lang": "en",
    "answers": [
      "Bianco",
      "Nero",
      "Rosso",
      "Verde"
    ],
    "correct": "Bianco",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Mother",
    "lang": "en",
    "answers": [
      "Padre",
      "Madre",
      "Sorella",
      "Figlia"
    ],
    "correct": "Madre",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Father",
    "lang": "en",
    "answers": [
      "Figlio",
      "Madre",
      "Fratello",
      "Padre"
    ],
    "correct": "Padre",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Brother",
    "lang": "en",
    "answers": [
      "Fratello",
      "Sorella",
      "Padre",
      "Cugino"
    ],
    "correct": "Fratello",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Sister",
    "lang": "en",
    "answers": [
      "Sorella",
      "Fratello",
      "Madre",
      "Cugina"
    ],
    "correct": "Sorella",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Family",
    "lang": "en",
    "answers": [
      "Famiglia",
      "Amico",
      "Scuola",
      "Lavoro"
    ],
    "correct": "Famiglia",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "House",
    "lang": "en",
    "answers": [
      "Negozio",
      "Scuola",
      "Strada",
      "Casa"
    ],
    "correct": "Casa",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "School",
    "lang": "en",
    "answers": [
      "Ospedale",
      "Casa",
      "Ufficio",
      "Scuola"
    ],
    "correct": "Scuola",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Book",
    "lang": "en",
    "answers": [
      "Sedia",
      "Penna",
      "Tavolo",
      "Libro"
    ],
    "correct": "Libro",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Dog",
    "lang": "en",
    "answers": [
      "Gatto",
      "Cane",
      "Uccello",
      "Pesce"
    ],
    "correct": "Cane",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Cat",
    "lang": "en",
    "answers": [
      "Cavallo",
      "Cane",
      "Topo",
      "Gatto"
    ],
    "correct": "Gatto",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Today",
    "lang": "en",
    "answers": [
      "Ieri",
      "Domani",
      "Oggi",
      "Sempre"
    ],
    "correct": "Oggi",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Tomorrow",
    "lang": "en",
    "answers": [
      "Adesso",
      "Oggi",
      "Ieri",
      "Domani"
    ],
    "correct": "Domani",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Yesterday",
    "lang": "en",
    "answers": [
      "Oggi",
      "Ieri",
      "Domani",
      "Presto"
    ],
    "correct": "Ieri",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I don't understand",
    "lang": "en",
    "answers": [
      "Non lo so",
      "Non capisco",
      "Non voglio",
      "Non posso"
    ],
    "correct": "Non capisco",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I speak a little Italian",
    "lang": "en",
    "answers": [
      "Non parlo mai",
      "Parlo bene inglese",
      "Parlo un po' di italiano",
      "Studio molto"
    ],
    "correct": "Parlo un po' di italiano",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Where is the bathroom?",
    "lang": "en",
    "answers": [
      "Dov'è la banca?",
      "Dov'è il bagno?",
      "Dov'è il treno?",
      "Dov'è l'hotel?"
    ],
    "correct": "Dov'è il bagno?",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The bill, please",
    "lang": "en",
    "answers": [
      "Il conto, per favore",
      "Il menu, per favore",
      "Un tavolo, per favore",
      "L'acqua, per favore"
    ],
    "correct": "Il conto, per favore",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am hungry",
    "lang": "en",
    "answers": [
      "Ho freddo",
      "Ho sete",
      "Ho sonno",
      "Ho fame"
    ],
    "correct": "Ho fame",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am thirsty",
    "lang": "en",
    "answers": [
      "Ho sete",
      "Ho fame",
      "Ho caldo",
      "Ho paura"
    ],
    "correct": "Ho sete",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Good",
    "lang": "en",
    "answers": [
      "Bene",
      "Male",
      "Poco",
      "Tanto"
    ],
    "correct": "Bene",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Bad",
    "lang": "en",
    "answers": [
      "Male",
      "Bene",
      "Molto",
      "Subito"
    ],
    "correct": "Male",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "नमस्ते",
    "lang": "hi",
    "answers": [
      "Ciao",
      "Grazie",
      "Per favore",
      "Buonanotte"
    ],
    "correct": "Ciao",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "धन्यवाद",
    "lang": "hi",
    "answers": [
      "Addio",
      "Scusa",
      "Prego",
      "Grazie"
    ],
    "correct": "Grazie",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "कृपया",
    "lang": "hi",
    "answers": [
      "Arrivederci",
      "Buonasera",
      "Per favore",
      "Scusa"
    ],
    "correct": "Per favore",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "शुभ रात्रि",
    "lang": "hi",
    "answers": [
      "A domani",
      "Buongiorno",
      "Benvenuto",
      "Buonanotte"
    ],
    "correct": "Buonanotte",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "अलविदा",
    "lang": "hi",
    "answers": [
      "Arrivederci",
      "Prego",
      "Salute",
      "Mi dispiace"
    ],
    "correct": "Arrivederci",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "सुप्रभात",
    "lang": "hi",
    "answers": [
      "Ciao",
      "Buonasera",
      "Buonanotte",
      "Buongiorno"
    ],
    "correct": "Buongiorno",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "शुभ संध्या",
    "lang": "hi",
    "answers": [
      "Buonasera",
      "Buongiorno",
      "Buonanotte",
      "Arrivederci"
    ],
    "correct": "Buonasera",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "हाँ",
    "lang": "hi",
    "answers": [
      "Sì",
      "No",
      "Forse",
      "Mai"
    ],
    "correct": "Sì",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "नहीं",
    "lang": "hi",
    "answers": [
      "Sì",
      "No",
      "Sempre",
      "Forse"
    ],
    "correct": "No",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "माफ़ कीजिए",
    "lang": "hi",
    "answers": [
      "Ciao",
      "Grazie",
      "Prego",
      "Scusa"
    ],
    "correct": "Scusa",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे भूख लगी है",
    "lang": "hi",
    "answers": [
      "Ho freddo",
      "Ho sete",
      "Ho sonno",
      "Ho fame"
    ],
    "correct": "Ho fame",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे प्यास लगी है",
    "lang": "hi",
    "answers": [
      "Ho sete",
      "Ho fame",
      "Ho caldo",
      "Ho paura"
    ],
    "correct": "Ho sete",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "पानी",
    "lang": "hi",
    "answers": [
      "Caffè",
      "Latte",
      "Pane",
      "Acqua"
    ],
    "correct": "Acqua",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "रोटी",
    "lang": "hi",
    "answers": [
      "Pane",
      "Acqua",
      "Riso",
      "Formaggio"
    ],
    "correct": "Pane",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "एक",
    "lang": "hi",
    "answers": [
      "Quattro",
      "Due",
      "Tre",
      "Uno"
    ],
    "correct": "Uno",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "दो",
    "lang": "hi",
    "answers": [
      "Tre",
      "Uno",
      "Due",
      "Cinque"
    ],
    "correct": "Due",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "तीन",
    "lang": "hi",
    "answers": [
      "Tre",
      "Due",
      "Quattro",
      "Sei"
    ],
    "correct": "Tre",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "चार",
    "lang": "hi",
    "answers": [
      "Sei",
      "Tre",
      "Cinque",
      "Quattro"
    ],
    "correct": "Quattro",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "पाँच",
    "lang": "hi",
    "answers": [
      "Cinque",
      "Quattro",
      "Sei",
      "Sette"
    ],
    "correct": "Cinque",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "घर",
    "lang": "hi",
    "answers": [
      "Casa",
      "Scuola",
      "Strada",
      "Negozio"
    ],
    "correct": "Casa",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "स्कूल",
    "lang": "hi",
    "answers": [
      "Ufficio",
      "Casa",
      "Ospedale",
      "Scuola"
    ],
    "correct": "Scuola",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "किताब",
    "lang": "hi",
    "answers": [
      "Libro",
      "Penna",
      "Tavolo",
      "Sedia"
    ],
    "correct": "Libro",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "कुत्ता",
    "lang": "hi",
    "answers": [
      "Gatto",
      "Cane",
      "Uccello",
      "Pesce"
    ],
    "correct": "Cane",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "बिल्ली",
    "lang": "hi",
    "answers": [
      "Gatto",
      "Cane",
      "Topo",
      "Cavallo"
    ],
    "correct": "Gatto",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आज",
    "lang": "hi",
    "answers": [
      "Sempre",
      "Domani",
      "Ieri",
      "Oggi"
    ],
    "correct": "Oggi",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "कल (आने वाला)",
    "lang": "hi",
    "answers": [
      "Adesso",
      "Oggi",
      "Ieri",
      "Domani"
    ],
    "correct": "Domani",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "कल (बीता हुआ)",
    "lang": "hi",
    "answers": [
      "Domani",
      "Oggi",
      "Ieri",
      "Presto"
    ],
    "correct": "Ieri",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मेरा नाम... है",
    "lang": "hi",
    "answers": [
      "Mi chiamo...",
      "Ho...",
      "Sono da...",
      "Voglio..."
    ],
    "correct": "Mi chiamo...",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं ठीक हूँ",
    "lang": "hi",
    "answers": [
      "Ho freddo",
      "Ho fame",
      "Sono stanco",
      "Sto bene"
    ],
    "correct": "Sto bene",
    "topic": "base"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "बहुत धन्यवाद",
    "lang": "hi",
    "answers": [
      "Grazie mille",
      "Mi dispiace",
      "Per favore",
      "Buona fortuna"
    ],
    "correct": "Grazie mille",
    "topic": "base"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "How are you?",
    "lang": "en",
    "answers": [
      "Come stai?",
      "Come ti chiami?",
      "Dove vai?",
      "Quanti anni hai?"
    ],
    "correct": "Come stai?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Where is the station?",
    "lang": "en",
    "answers": [
      "Quanto costa?",
      "Dov'è la farmacia?",
      "Dov'è la stazione?",
      "Che ore sono?"
    ],
    "correct": "Dov'è la stazione?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I would like a coffee, please.",
    "lang": "en",
    "answers": [
      "Vorrei un caffè, per favore.",
      "Ho bisogno di aiuto.",
      "Dov'è il bagno?",
      "Il conto, per favore."
    ],
    "correct": "Vorrei un caffè, per favore.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "What time is it?",
    "lang": "en",
    "answers": [
      "Dove sei?",
      "Che giorno è?",
      "Che ore sono?",
      "Quanto costa?"
    ],
    "correct": "Che ore sono?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I need help.",
    "lang": "en",
    "answers": [
      "Voglio dormire.",
      "Ho bisogno di acqua.",
      "Ho bisogno di aiuto.",
      "Posso entrare?"
    ],
    "correct": "Ho bisogno di aiuto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Where do you live?",
    "lang": "en",
    "answers": [
      "Dove vai?",
      "Dove lavori?",
      "Dove abiti?",
      "Dove sei?"
    ],
    "correct": "Dove abiti?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I live in Rome.",
    "lang": "en",
    "answers": [
      "Vado a Roma.",
      "Abito a Roma.",
      "Sono di Roma.",
      "Lavoro a Roma."
    ],
    "correct": "Abito a Roma.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "How old are you?",
    "lang": "en",
    "answers": [
      "Dove abiti?",
      "Come ti chiami?",
      "Come stai?",
      "Quanti anni hai?"
    ],
    "correct": "Quanti anni hai?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am learning Italian.",
    "lang": "en",
    "answers": [
      "Insegno italiano.",
      "Parlo italiano bene.",
      "Sto imparando l'italiano.",
      "Ho studiato italiano."
    ],
    "correct": "Sto imparando l'italiano.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Can you repeat, please?",
    "lang": "en",
    "answers": [
      "Puoi parlare?",
      "Puoi ripetere, per favore?",
      "Puoi venire?",
      "Puoi aspettare?"
    ],
    "correct": "Puoi ripetere, per favore?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I don't know.",
    "lang": "en",
    "answers": [
      "Non posso.",
      "Non capisco.",
      "Non lo so.",
      "Non voglio."
    ],
    "correct": "Non lo so.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I'm looking for the pharmacy.",
    "lang": "en",
    "answers": [
      "Sto cercando il ristorante.",
      "Sto cercando la farmacia.",
      "Cerco la stazione.",
      "Vado in farmacia."
    ],
    "correct": "Sto cercando la farmacia.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The train leaves at eight.",
    "lang": "en",
    "answers": [
      "Il treno costa otto euro.",
      "Il treno arriva alle otto.",
      "Il treno è alle otto.",
      "Il treno parte alle otto."
    ],
    "correct": "Il treno parte alle otto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I have a reservation.",
    "lang": "en",
    "answers": [
      "Ho una domanda.",
      "Ho un biglietto.",
      "Ho una prenotazione.",
      "Ho un problema."
    ],
    "correct": "Ho una prenotazione.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Could you speak more slowly?",
    "lang": "en",
    "answers": [
      "Può parlare più forte?",
      "Può parlare più lentamente?",
      "Può ascoltarmi?",
      "Può scriverlo?"
    ],
    "correct": "Può parlare più lentamente?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I like this city.",
    "lang": "en",
    "answers": [
      "Mi piace questa città.",
      "Mi manca questa città.",
      "Visito questa città.",
      "Conosco questa città."
    ],
    "correct": "Mi piace questa città.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "What do you do for work?",
    "lang": "en",
    "answers": [
      "Dove lavori?",
      "Che lavoro fai?",
      "Quando lavori?",
      "Perché lavori?"
    ],
    "correct": "Che lavoro fai?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I work in an office.",
    "lang": "en",
    "answers": [
      "Lavoro in un ufficio.",
      "Studio in un ufficio.",
      "Vivo in un ufficio.",
      "Vado in un ufficio."
    ],
    "correct": "Lavoro in un ufficio.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "It is raining today.",
    "lang": "en",
    "answers": [
      "Oggi nevica.",
      "Oggi fa caldo.",
      "Oggi piove.",
      "Oggi è bello."
    ],
    "correct": "Oggi piove.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I usually wake up early.",
    "lang": "en",
    "answers": [
      "Domani mi sveglio presto.",
      "Mi sveglio tardi sempre.",
      "Di solito mi sveglio presto.",
      "Ieri mi sono svegliato presto."
    ],
    "correct": "Di solito mi sveglio presto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "We are going to the supermarket.",
    "lang": "en",
    "answers": [
      "Siamo al supermercato.",
      "Andiamo al supermercato.",
      "Venivamo dal supermercato.",
      "Andremo in farmacia."
    ],
    "correct": "Andiamo al supermercato.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I have to study.",
    "lang": "en",
    "answers": [
      "Devo studiare.",
      "Posso studiare.",
      "Voglio studiare.",
      "Sto studiando."
    ],
    "correct": "Devo studiare.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "She is my friend.",
    "lang": "en",
    "answers": [
      "Lei ha un'amica.",
      "Lui è mio amico.",
      "Lei era mia amica.",
      "Lei è mia amica."
    ],
    "correct": "Lei è mia amica.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "This is delicious.",
    "lang": "en",
    "answers": [
      "Questo è delizioso.",
      "Questo è difficile.",
      "Questo è caro.",
      "Questo è piccolo."
    ],
    "correct": "Questo è delizioso.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Can I pay by card?",
    "lang": "en",
    "answers": [
      "Posso avere la carta?",
      "Posso pagare dopo?",
      "Posso pagare con la carta?",
      "Devo pagare in contanti?"
    ],
    "correct": "Posso pagare con la carta?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I feel tired.",
    "lang": "en",
    "answers": [
      "Mi sento pronto.",
      "Mi sento felice.",
      "Mi sento stanco.",
      "Mi sento meglio."
    ],
    "correct": "Mi sento stanco.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Let's meet at six.",
    "lang": "en",
    "answers": [
      "Mangiamo alle sei.",
      "Partiamo alle sei.",
      "Incontriamoci alle sei.",
      "Ci vediamo ieri alle sei."
    ],
    "correct": "Incontriamoci alle sei.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I forgot my keys.",
    "lang": "en",
    "answers": [
      "Ho portato le chiavi.",
      "Ho perso il telefono.",
      "Ho trovato le chiavi.",
      "Ho dimenticato le chiavi."
    ],
    "correct": "Ho dimenticato le chiavi.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "There is a problem with my room.",
    "lang": "en",
    "answers": [
      "La mia camera è grande.",
      "C'è un problema con la mia camera.",
      "Cerco la mia camera.",
      "Mi piace la mia camera."
    ],
    "correct": "C'è un problema con la mia camera.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I would like to book a table.",
    "lang": "en",
    "answers": [
      "Vorrei prenotare un tavolo.",
      "Vorrei un tavolo grande.",
      "Vorrei pagare il tavolo.",
      "Vorrei cambiare tavolo."
    ],
    "correct": "Vorrei prenotare un tavolo.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आप कैसे हैं?",
    "lang": "hi",
    "answers": [
      "Dove vai?",
      "Come ti chiami?",
      "Come sta?",
      "Quanti anni hai?"
    ],
    "correct": "Come sta?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "स्टेशन कहाँ है?",
    "lang": "hi",
    "answers": [
      "Dov'è la farmacia?",
      "Dov'è la stazione?",
      "Quanto costa?",
      "Che ore sono?"
    ],
    "correct": "Dov'è la stazione?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे एक कॉफी चाहिए, कृपया।",
    "lang": "hi",
    "answers": [
      "Il conto, per favore.",
      "Ho bisogno di aiuto.",
      "Dov'è il bagno?",
      "Vorrei un caffè, per favore."
    ],
    "correct": "Vorrei un caffè, per favore.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "अभी कितने बजे हैं?",
    "lang": "hi",
    "answers": [
      "Dove sei?",
      "Che giorno è?",
      "Che ore sono?",
      "Quanto costa?"
    ],
    "correct": "Che ore sono?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे मदद चाहिए।",
    "lang": "hi",
    "answers": [
      "Ho bisogno di aiuto.",
      "Ho bisogno di acqua.",
      "Voglio dormire.",
      "Posso entrare?"
    ],
    "correct": "Ho bisogno di aiuto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आप कहाँ रहते हैं?",
    "lang": "hi",
    "answers": [
      "Dove sei?",
      "Dove lavori?",
      "Dove vai?",
      "Dove abiti?"
    ],
    "correct": "Dove abiti?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं रोम में रहता हूँ।",
    "lang": "hi",
    "answers": [
      "Sono di Roma.",
      "Vado a Roma.",
      "Abito a Roma.",
      "Lavoro a Roma."
    ],
    "correct": "Abito a Roma.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आपकी उम्र कितनी है?",
    "lang": "hi",
    "answers": [
      "Come stai?",
      "Come ti chiami?",
      "Quanti anni hai?",
      "Dove abiti?"
    ],
    "correct": "Quanti anni hai?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं इतालवी सीख रहा हूँ।",
    "lang": "hi",
    "answers": [
      "Parlo italiano bene.",
      "Sto imparando l'italiano.",
      "Insegno italiano.",
      "Ho studiato italiano."
    ],
    "correct": "Sto imparando l'italiano.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "क्या आप दोहरा सकते हैं, कृपया?",
    "lang": "hi",
    "answers": [
      "Può parlare?",
      "Può ripetere, per favore?",
      "Può venire?",
      "Può aspettare?"
    ],
    "correct": "Può ripetere, per favore?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे नहीं पता।",
    "lang": "hi",
    "answers": [
      "Non capisco.",
      "Non lo so.",
      "Non posso.",
      "Non voglio."
    ],
    "correct": "Non lo so.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं फार्मेसी ढूँढ रहा हूँ।",
    "lang": "hi",
    "answers": [
      "Sto cercando il ristorante.",
      "Sto cercando la farmacia.",
      "Cerco la stazione.",
      "Vado in farmacia."
    ],
    "correct": "Sto cercando la farmacia.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "ट्रेन आठ बजे चलती है।",
    "lang": "hi",
    "answers": [
      "Il treno parte alle otto.",
      "Il treno arriva alle otto.",
      "Il treno è alle otto.",
      "Il treno costa otto euro."
    ],
    "correct": "Il treno parte alle otto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मेरे पास एक आरक्षण है।",
    "lang": "hi",
    "answers": [
      "Ho una prenotazione.",
      "Ho un biglietto.",
      "Ho una domanda.",
      "Ho un problema."
    ],
    "correct": "Ho una prenotazione.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "क्या आप धीरे बोल सकते हैं?",
    "lang": "hi",
    "answers": [
      "Può scriverlo?",
      "Può parlare più forte?",
      "Può ascoltarmi?",
      "Può parlare più lentamente?"
    ],
    "correct": "Può parlare più lentamente?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे यह शहर पसंद है।",
    "lang": "hi",
    "answers": [
      "Conosco questa città.",
      "Mi manca questa città.",
      "Visito questa città.",
      "Mi piace questa città."
    ],
    "correct": "Mi piace questa città.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आप क्या काम करते हैं?",
    "lang": "hi",
    "answers": [
      "Quando lavori?",
      "Dove lavori?",
      "Che lavoro fai?",
      "Perché lavori?"
    ],
    "correct": "Che lavoro fai?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं ऑफिस में काम करता हूँ।",
    "lang": "hi",
    "answers": [
      "Vado in un ufficio.",
      "Studio in un ufficio.",
      "Vivo in un ufficio.",
      "Lavoro in un ufficio."
    ],
    "correct": "Lavoro in un ufficio.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "आज बारिश हो रही है।",
    "lang": "hi",
    "answers": [
      "Oggi nevica.",
      "Oggi fa caldo.",
      "Oggi piove.",
      "Oggi è bello."
    ],
    "correct": "Oggi piove.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे पढ़ाई करनी है।",
    "lang": "hi",
    "answers": [
      "Posso studiare.",
      "Devo studiare.",
      "Voglio studiare.",
      "Sto studiando."
    ],
    "correct": "Devo studiare.",
    "topic": "frasi"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "If I had more time, I would travel across Italy.",
    "lang": "en",
    "answers": [
      "Se ho tempo, visito l'Italia.",
      "Se avessi più tempo, viaggerei per tutta l'Italia.",
      "Avevo più tempo per un viaggio.",
      "Vorrei viaggiare in Italia domani."
    ],
    "correct": "Se avessi più tempo, viaggerei per tutta l'Italia.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Although it was raining, we decided to go out.",
    "lang": "en",
    "answers": [
      "Anche se pioveva, abbiamo deciso di uscire.",
      "Pioveva e siamo rimasti a casa.",
      "Quando piove, usciamo.",
      "Usciremo se smette di piovere."
    ],
    "correct": "Anche se pioveva, abbiamo deciso di uscire.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I have been studying Italian for two years.",
    "lang": "en",
    "answers": [
      "Studio italiano da due anni.",
      "Ho studiato italiano per due anni.",
      "Insegnerò italiano per due anni.",
      "Studio italiano da due mesi."
    ],
    "correct": "Studio italiano da due anni.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I wish I could speak Italian fluently.",
    "lang": "en",
    "answers": [
      "Vorrei parlare italiano fluentemente.",
      "Parlo italiano fluentemente.",
      "Volevo parlare italiano domani.",
      "Devo parlare italiano fluentemente."
    ],
    "correct": "Vorrei parlare italiano fluentemente.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "By the time we arrived, the train had already left.",
    "lang": "en",
    "answers": [
      "Il treno partirà quando arriviamo.",
      "Quando arriviamo, il treno parte.",
      "Quando siamo arrivati, il treno era già partito.",
      "Siamo arrivati e il treno parte."
    ],
    "correct": "Quando siamo arrivati, il treno era già partito.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "If you had told me, I would have helped you.",
    "lang": "en",
    "answers": [
      "Se me lo dici, ti aiuto.",
      "Se me l'avessi detto, ti avrei aiutato.",
      "Se me lo dicevi, ti aiuto.",
      "Se me l'hai detto, ti aiuterei."
    ],
    "correct": "Se me l'avessi detto, ti avrei aiutato.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am used to waking up early.",
    "lang": "en",
    "answers": [
      "Sono abituato a svegliarmi presto.",
      "Mi sveglio presto ogni tanto.",
      "Devo svegliarmi presto.",
      "Preferisco svegliarmi presto."
    ],
    "correct": "Sono abituato a svegliarmi presto.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Despite the traffic, we arrived on time.",
    "lang": "en",
    "answers": [
      "Nonostante il traffico, siamo arrivati in orario.",
      "A causa del traffico, siamo arrivati in ritardo.",
      "C'era traffico e siamo tornati.",
      "Siamo arrivati in orario senza traffico."
    ],
    "correct": "Nonostante il traffico, siamo arrivati in orario.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "She asked me where I had bought that book.",
    "lang": "en",
    "answers": [
      "Mi ha chiesto di comprare quel libro.",
      "Mi chiede dove compro quel libro.",
      "Mi ha chiesto dove avessi comprato quel libro.",
      "Mi ha detto dove comprare quel libro."
    ],
    "correct": "Mi ha chiesto dove avessi comprato quel libro.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "As soon as I finish work, I will call you.",
    "lang": "en",
    "answers": [
      "Appena finisco di lavorare, ti chiamo.",
      "Quando finivo di lavorare, ti chiamavo.",
      "Ho finito di lavorare e ti chiamerò ieri.",
      "Finisco di lavorare perché ti chiamo."
    ],
    "correct": "Appena finisco di lavorare, ti chiamo.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "It is important that you arrive on time.",
    "lang": "en",
    "answers": [
      "È importante che tu arrivavi in orario.",
      "È importante arrivare ieri in orario.",
      "È importante che tu arrivi in orario.",
      "È importante che arrivi il tempo."
    ],
    "correct": "È importante che tu arrivi in orario.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I would have gone out, but I was too tired.",
    "lang": "en",
    "answers": [
      "Sono uscito perché ero stanco.",
      "Esco, ma ero stanco.",
      "Sarei uscito, ma ero troppo stanco.",
      "Uscirò ma sono troppo stanco."
    ],
    "correct": "Sarei uscito, ma ero troppo stanco.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The more I study, the more I understand.",
    "lang": "en",
    "answers": [
      "Studio molto e capisco poco.",
      "Più studio, più capisco.",
      "Più studio, meno capisco.",
      "Studio perché capisco."
    ],
    "correct": "Più studio, più capisco.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "We need to figure out what went wrong.",
    "lang": "en",
    "answers": [
      "Dobbiamo sapere dove andare.",
      "Dobbiamo capire cosa è andato storto.",
      "Dobbiamo fare qualcosa di storto.",
      "Dobbiamo capire chi è uscito."
    ],
    "correct": "Dobbiamo capire cosa è andato storto.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I was about to leave when you called.",
    "lang": "en",
    "answers": [
      "Sono uscito quando hai chiamato.",
      "Stavo per uscire quando hai chiamato.",
      "Uscirò quando chiami.",
      "Stavo chiamando quando sei uscito."
    ],
    "correct": "Stavo per uscire quando hai chiamato.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "No matter how hard I try, I can't remember his name.",
    "lang": "en",
    "answers": [
      "Per quanto mi sforzi, non riesco a ricordare il suo nome.",
      "Mi sforzo e ricordo il suo nome.",
      "Non mi sforzo di ricordare il suo nome.",
      "Ricordo il suo nome quando mi sforzo."
    ],
    "correct": "Per quanto mi sforzi, non riesco a ricordare il suo nome.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "She made me wait for an hour.",
    "lang": "en",
    "answers": [
      "Aspetterò per un'ora.",
      "Ho aspettato per lei un'ora.",
      "Mi ha aspettato per un'ora.",
      "Mi ha fatto aspettare per un'ora."
    ],
    "correct": "Mi ha fatto aspettare per un'ora.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I'd rather stay at home tonight.",
    "lang": "en",
    "answers": [
      "Preferirei restare a casa stasera.",
      "Preferisco uscire stasera.",
      "Devo restare a casa stasera.",
      "Sono rimasto a casa stasera."
    ],
    "correct": "Preferirei restare a casa stasera.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Provided that everything goes well, we'll leave tomorrow.",
    "lang": "en",
    "answers": [
      "Se tutto va bene ieri, partiamo domani.",
      "A condizione che vada tutto bene, partiremo domani.",
      "Tutto va bene e partiamo domani.",
      "Partiremo domani perché tutto va bene."
    ],
    "correct": "A condizione che vada tutto bene, partiremo domani.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "He speaks as if he knew everything.",
    "lang": "en",
    "answers": [
      "Parlava quando sapeva tutto.",
      "Parla perché sa tutto.",
      "Parla e sa tutto.",
      "Parla come se sapesse tutto."
    ],
    "correct": "Parla come se sapesse tutto.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "अगर मेरे पास ज़्यादा समय होता, तो मैं पूरे इटली की यात्रा करता।",
    "lang": "hi",
    "answers": [
      "Se ho tempo, visito l'Italia.",
      "Se avessi più tempo, viaggerei per tutta l'Italia.",
      "Avevo più tempo per un viaggio.",
      "Vorrei viaggiare in Italia domani."
    ],
    "correct": "Se avessi più tempo, viaggerei per tutta l'Italia.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "हालाँकि बारिश हो रही थी, हमने बाहर जाने का फैसला किया।",
    "lang": "hi",
    "answers": [
      "Quando piove, usciamo.",
      "Pioveva e siamo rimasti a casa.",
      "Anche se pioveva, abbiamo deciso di uscire.",
      "Usciremo se smette di piovere."
    ],
    "correct": "Anche se pioveva, abbiamo deciso di uscire.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मैं दो साल से इतालवी पढ़ रहा हूँ।",
    "lang": "hi",
    "answers": [
      "Studio italiano da due mesi.",
      "Ho studiato italiano per due anni.",
      "Insegnerò italiano per due anni.",
      "Studio italiano da due anni."
    ],
    "correct": "Studio italiano da due anni.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "काश मैं इतालवी धाराप्रवाह बोल पाता।",
    "lang": "hi",
    "answers": [
      "Devo parlare italiano fluentemente.",
      "Parlo italiano fluentemente.",
      "Volevo parlare italiano domani.",
      "Vorrei parlare italiano fluentemente."
    ],
    "correct": "Vorrei parlare italiano fluentemente.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "जब हम पहुँचे, ट्रेन पहले ही जा चुकी थी।",
    "lang": "hi",
    "answers": [
      "Quando siamo arrivati, il treno era già partito.",
      "Quando arriviamo, il treno parte.",
      "Il treno partirà quando arriviamo.",
      "Siamo arrivati e il treno parte."
    ],
    "correct": "Quando siamo arrivati, il treno era già partito.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "अगर तुमने मुझे बताया होता, तो मैं तुम्हारी मदद करता।",
    "lang": "hi",
    "answers": [
      "Se me lo dici, ti aiuto.",
      "Se me l'avessi detto, ti avrei aiutato.",
      "Se me lo dicevi, ti aiuto.",
      "Se me l'hai detto, ti aiuterei."
    ],
    "correct": "Se me l'avessi detto, ti avrei aiutato.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "मुझे जल्दी उठने की आदत है।",
    "lang": "hi",
    "answers": [
      "Devo svegliarmi presto.",
      "Mi sveglio presto ogni tanto.",
      "Sono abituato a svegliarmi presto.",
      "Preferisco svegliarmi presto."
    ],
    "correct": "Sono abituato a svegliarmi presto.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "ट्रैफिक के बावजूद, हम समय पर पहुँच गए।",
    "lang": "hi",
    "answers": [
      "Siamo arrivati in orario senza traffico.",
      "A causa del traffico, siamo arrivati in ritardo.",
      "C'era traffico e siamo tornati.",
      "Nonostante il traffico, siamo arrivati in orario."
    ],
    "correct": "Nonostante il traffico, siamo arrivati in orario.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "उसने मुझसे पूछा कि मैंने वह किताब कहाँ खरीदी थी।",
    "lang": "hi",
    "answers": [
      "Mi ha detto dove comprare quel libro.",
      "Mi chiede dove compro quel libro.",
      "Mi ha chiesto di comprare quel libro.",
      "Mi ha chiesto dove avessi comprato quel libro."
    ],
    "correct": "Mi ha chiesto dove avessi comprato quel libro.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'hindi all'italiano",
    "prompt": "जैसे ही मैं काम खत्म करूँगा, तुम्हें फोन करूँगा।",
    "lang": "hi",
    "answers": [
      "Quando finivo di lavorare, ti chiamavo.",
      "Appena finisco di lavorare, ti chiamo.",
      "Ho finito di lavorare e ti chiamerò ieri.",
      "Finisco di lavorare perché ti chiamo."
    ],
    "correct": "Appena finisco di lavorare, ti chiamo.",
    "topic": "avanzato"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Monday",
    "lang": "en",
    "answers": [
      "Martedì",
      "Lunedì",
      "Mercoledì",
      "Domenica"
    ],
    "correct": "Lunedì",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Tuesday",
    "lang": "en",
    "answers": [
      "Martedì",
      "Lunedì",
      "Giovedì",
      "Sabato"
    ],
    "correct": "Martedì",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Wednesday",
    "lang": "en",
    "answers": [
      "Venerdì",
      "Martedì",
      "Mercoledì",
      "Lunedì"
    ],
    "correct": "Mercoledì",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Thursday",
    "lang": "en",
    "answers": [
      "Giovedì",
      "Mercoledì",
      "Venerdì",
      "Sabato"
    ],
    "correct": "Giovedì",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Friday",
    "lang": "en",
    "answers": [
      "Giovedì",
      "Venerdì",
      "Sabato",
      "Domenica"
    ],
    "correct": "Venerdì",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Saturday",
    "lang": "en",
    "answers": [
      "Domenica",
      "Venerdì",
      "Sabato",
      "Lunedì"
    ],
    "correct": "Sabato",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Sunday",
    "lang": "en",
    "answers": [
      "Domenica",
      "Sabato",
      "Lunedì",
      "Venerdì"
    ],
    "correct": "Domenica",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "January",
    "lang": "en",
    "answers": [
      "Gennaio",
      "Febbraio",
      "Marzo",
      "Giugno"
    ],
    "correct": "Gennaio",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Summer",
    "lang": "en",
    "answers": [
      "Autunno",
      "Inverno",
      "Primavera",
      "Estate"
    ],
    "correct": "Estate",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Winter",
    "lang": "en",
    "answers": [
      "Estate",
      "Inverno",
      "Autunno",
      "Primavera"
    ],
    "correct": "Inverno",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am happy",
    "lang": "en",
    "answers": [
      "Sono felice",
      "Sono triste",
      "Sono arrabbiato",
      "Sono stanco"
    ],
    "correct": "Sono felice",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am tired",
    "lang": "en",
    "answers": [
      "Sono stanco",
      "Sono felice",
      "Sono pronto",
      "Sono calmo"
    ],
    "correct": "Sono stanco",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Left",
    "lang": "en",
    "answers": [
      "Destra",
      "Sinistra",
      "Dritto",
      "Vicino"
    ],
    "correct": "Sinistra",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Right",
    "lang": "en",
    "answers": [
      "Destra",
      "Sinistra",
      "Dietro",
      "Lontano"
    ],
    "correct": "Destra",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Street",
    "lang": "en",
    "answers": [
      "Ponte",
      "Piazza",
      "Strada",
      "Porta"
    ],
    "correct": "Strada",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Hotel",
    "lang": "en",
    "answers": [
      "Hotel",
      "Stazione",
      "Aeroporto",
      "Museo"
    ],
    "correct": "Hotel",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Restaurant",
    "lang": "en",
    "answers": [
      "Banca",
      "Farmacia",
      "Scuola",
      "Ristorante"
    ],
    "correct": "Ristorante",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Airport",
    "lang": "en",
    "answers": [
      "Stazione",
      "Aeroporto",
      "Hotel",
      "Mercato"
    ],
    "correct": "Aeroporto",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Train",
    "lang": "en",
    "answers": [
      "Aereo",
      "Autobus",
      "Treno",
      "Barca"
    ],
    "correct": "Treno",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Ticket",
    "lang": "en",
    "answers": [
      "Valigia",
      "Passaporto",
      "Biglietto",
      "Mappa"
    ],
    "correct": "Biglietto",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Open",
    "lang": "en",
    "answers": [
      "Aperto",
      "Chiuso",
      "Pieno",
      "Vuoto"
    ],
    "correct": "Aperto",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Closed",
    "lang": "en",
    "answers": [
      "Nuovo",
      "Aperto",
      "Chiuso",
      "Vecchio"
    ],
    "correct": "Chiuso",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Breakfast",
    "lang": "en",
    "answers": [
      "Spuntino",
      "Pranzo",
      "Cena",
      "Colazione"
    ],
    "correct": "Colazione",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Lunch",
    "lang": "en",
    "answers": [
      "Pranzo",
      "Colazione",
      "Cena",
      "Merenda"
    ],
    "correct": "Pranzo",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Dinner",
    "lang": "en",
    "answers": [
      "Cena",
      "Pranzo",
      "Colazione",
      "Merenda"
    ],
    "correct": "Cena",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Cheese",
    "lang": "en",
    "answers": [
      "Sale",
      "Burro",
      "Zucchero",
      "Formaggio"
    ],
    "correct": "Formaggio",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Sugar",
    "lang": "en",
    "answers": [
      "Pepe",
      "Sale",
      "Zucchero",
      "Farina"
    ],
    "correct": "Zucchero",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Salt",
    "lang": "en",
    "answers": [
      "Sale",
      "Zucchero",
      "Olio",
      "Pepe"
    ],
    "correct": "Sale",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Fish",
    "lang": "en",
    "answers": [
      "Pollo",
      "Carne",
      "Pesce",
      "Riso"
    ],
    "correct": "Pesce",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Chicken",
    "lang": "en",
    "answers": [
      "Maiale",
      "Pesce",
      "Manzo",
      "Pollo"
    ],
    "correct": "Pollo",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Fruit",
    "lang": "en",
    "answers": [
      "Carne",
      "Verdura",
      "Frutta",
      "Dolce"
    ],
    "correct": "Frutta",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Vegetables",
    "lang": "en",
    "answers": [
      "Frutta",
      "Verdure",
      "Dolci",
      "Bevande"
    ],
    "correct": "Verdure",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The table",
    "lang": "en",
    "answers": [
      "La sedia",
      "Il tavolo",
      "La porta",
      "La finestra"
    ],
    "correct": "Il tavolo",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The chair",
    "lang": "en",
    "answers": [
      "Il divano",
      "Il tavolo",
      "Il letto",
      "La sedia"
    ],
    "correct": "La sedia",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The window",
    "lang": "en",
    "answers": [
      "La finestra",
      "La porta",
      "Il muro",
      "Il soffitto"
    ],
    "correct": "La finestra",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The door",
    "lang": "en",
    "answers": [
      "Il pavimento",
      "La finestra",
      "La scala",
      "La porta"
    ],
    "correct": "La porta",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Big",
    "lang": "en",
    "answers": [
      "Corto",
      "Piccolo",
      "Lungo",
      "Grande"
    ],
    "correct": "Grande",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Small",
    "lang": "en",
    "answers": [
      "Alto",
      "Grande",
      "Piccolo",
      "Basso"
    ],
    "correct": "Piccolo",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Hot",
    "lang": "en",
    "answers": [
      "Fresco",
      "Freddo",
      "Tiepido",
      "Caldo"
    ],
    "correct": "Caldo",
    "topic": "vocabolario"
  },
  {
    "level": "easy",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Cold",
    "lang": "en",
    "answers": [
      "Caldo",
      "Freddo",
      "Secco",
      "Umido"
    ],
    "correct": "Freddo",
    "topic": "vocabolario"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I have been waiting for twenty minutes.",
    "lang": "en",
    "answers": [
      "Ho aspettato domani.",
      "Aspetto da venti minuti.",
      "Aspetterò per venti minuti.",
      "Aspettavo venti minuti fa."
    ],
    "correct": "Aspetto da venti minuti.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Could you give me directions to the center?",
    "lang": "en",
    "answers": [
      "Può portarmi al centro?",
      "Può indicarmi la strada per il centro?",
      "Può venire al centro?",
      "Può vedere il centro?"
    ],
    "correct": "Può indicarmi la strada per il centro?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I lost my passport.",
    "lang": "en",
    "answers": [
      "Ho perso il passaporto.",
      "Ho trovato il passaporto.",
      "Ho il passaporto.",
      "Ho dimenticato il passaporto a casa."
    ],
    "correct": "Ho perso il passaporto.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Do you have a room available?",
    "lang": "en",
    "answers": [
      "Ho una camera disponibile.",
      "Avete una camera grande?",
      "Avete una camera disponibile?",
      "Dov'è la camera?"
    ],
    "correct": "Avete una camera disponibile?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am allergic to nuts.",
    "lang": "en",
    "answers": [
      "Mangio spesso noci.",
      "Mi piacciono le noci.",
      "Sono allergico alle noci.",
      "Non voglio noci, grazie."
    ],
    "correct": "Sono allergico alle noci.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "What do you recommend?",
    "lang": "en",
    "answers": [
      "Cosa mi consiglia?",
      "Cosa vuoi?",
      "Cosa mangi?",
      "Cosa hai fatto?"
    ],
    "correct": "Cosa mi consiglia?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I will call you later.",
    "lang": "en",
    "answers": [
      "Ti chiamo più tardi.",
      "Ti ho chiamato più tardi.",
      "Ti chiamo ieri.",
      "Ti chiamerò prima."
    ],
    "correct": "Ti chiamo più tardi.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Can you help me carry this?",
    "lang": "en",
    "answers": [
      "Puoi aiutarmi a portare questo?",
      "Puoi portare questo da solo?",
      "Puoi comprare questo?",
      "Puoi vedere questo?"
    ],
    "correct": "Puoi aiutarmi a portare questo?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I have an appointment at three.",
    "lang": "en",
    "answers": [
      "Ho un appuntamento alle tre.",
      "Avevo un appuntamento ieri.",
      "Ho un appuntamento per tre persone.",
      "Voglio un appuntamento."
    ],
    "correct": "Ho un appuntamento alle tre.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Turn left at the corner.",
    "lang": "en",
    "answers": [
      "Giri a sinistra all'angolo.",
      "Giri a destra all'angolo.",
      "Vai dritto all'angolo.",
      "Torna indietro all'angolo."
    ],
    "correct": "Giri a sinistra all'angolo.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "How long does it take?",
    "lang": "en",
    "answers": [
      "Quanto tempo ci vuole?",
      "Che ore sono?",
      "Quando parte?",
      "Quanto costa?"
    ],
    "correct": "Quanto tempo ci vuole?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I feel sick.",
    "lang": "en",
    "answers": [
      "Mi sento stanco.",
      "Mi sento bene.",
      "Mi sento male.",
      "Mi sento felice."
    ],
    "correct": "Mi sento male.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Where can I buy tickets?",
    "lang": "en",
    "answers": [
      "Quando compro i biglietti?",
      "Dove sono i biglietti?",
      "Dove posso comprare i biglietti?",
      "Ho i biglietti."
    ],
    "correct": "Dove posso comprare i biglietti?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I didn't mean to bother you.",
    "lang": "en",
    "answers": [
      "Non posso disturbarti.",
      "Voglio disturbarti.",
      "Non volevo disturbarti.",
      "Ti ho disturbato ieri."
    ],
    "correct": "Non volevo disturbarti.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Could I have the menu, please?",
    "lang": "en",
    "answers": [
      "Dov'è il menu?",
      "Vorrei pagare il menu.",
      "Potrei avere il menu, per favore?",
      "Il menu è buono."
    ],
    "correct": "Potrei avere il menu, per favore?",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I am looking forward to it.",
    "lang": "en",
    "answers": [
      "Non vedo l'ora.",
      "Non ho tempo.",
      "Non mi interessa.",
      "Non lo ricordo."
    ],
    "correct": "Non vedo l'ora.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "It depends on the weather.",
    "lang": "en",
    "answers": [
      "Dipende dal tempo.",
      "Fa bel tempo.",
      "Il tempo è brutto.",
      "Guardo il tempo."
    ],
    "correct": "Dipende dal tempo.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I agree with you.",
    "lang": "en",
    "answers": [
      "Penso a te.",
      "Non sono d'accordo con te.",
      "Sono d'accordo con te.",
      "Parlo con te."
    ],
    "correct": "Sono d'accordo con te.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "That's a good idea.",
    "lang": "en",
    "answers": [
      "Ho un'idea.",
      "È una cattiva idea.",
      "È una buona idea.",
      "Non ho idee."
    ],
    "correct": "È una buona idea.",
    "topic": "frasi"
  },
  {
    "level": "medium",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I need to change my reservation.",
    "lang": "en",
    "answers": [
      "Devo fare una prenotazione.",
      "Devo cambiare la mia prenotazione.",
      "Ho cambiato camera.",
      "Voglio cancellare il viaggio."
    ],
    "correct": "Devo cambiare la mia prenotazione.",
    "topic": "frasi"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Had I known earlier, I would have acted differently.",
    "lang": "en",
    "answers": [
      "Se lo so prima, agisco diversamente.",
      "Se l'avessi saputo prima, avrei agito diversamente.",
      "Lo sapevo prima e ho agito diversamente.",
      "Avrei saputo prima di agire."
    ],
    "correct": "Se l'avessi saputo prima, avrei agito diversamente.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "It's unlikely that he will arrive before noon.",
    "lang": "en",
    "answers": [
      "È improbabile che arrivi prima di mezzogiorno.",
      "È probabile che è arrivato prima di mezzogiorno.",
      "Arriverà sicuramente prima di mezzogiorno.",
      "È impossibile arrivare a mezzogiorno."
    ],
    "correct": "È improbabile che arrivi prima di mezzogiorno.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I suggest that you read this book.",
    "lang": "en",
    "answers": [
      "Ti suggerisco che leggi ieri questo libro.",
      "Ti suggerisco di leggere questo libro.",
      "Ho letto il libro che mi hai suggerito.",
      "Devi suggerirmi un libro."
    ],
    "correct": "Ti suggerisco di leggere questo libro.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Whatever you decide, I will support you.",
    "lang": "en",
    "answers": [
      "Qualunque cosa tu decida, ti sosterrò.",
      "Decidi quello che vuoi senza di me.",
      "Se decidi, ti sostengo ieri.",
      "Qualcosa hai deciso e ti sostengo."
    ],
    "correct": "Qualunque cosa tu decida, ti sosterrò.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "Not only did he apologize, but he also offered to help.",
    "lang": "en",
    "answers": [
      "Si è scusato perché doveva aiutare.",
      "Si è scusato ma non ha aiutato.",
      "Non si è scusato e non ha aiutato.",
      "Non solo si è scusato, ma si è anche offerto di aiutare."
    ],
    "correct": "Non solo si è scusato, ma si è anche offerto di aiutare.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "I regret not having studied harder.",
    "lang": "en",
    "answers": [
      "Mi pento di aver studiato troppo.",
      "Sono felice di aver studiato di più.",
      "Mi pento di non aver studiato di più.",
      "Non studio perché mi pento."
    ],
    "correct": "Mi pento di non aver studiato di più.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "She speaks so quickly that I can hardly understand her.",
    "lang": "en",
    "answers": [
      "Non parla ma la capisco.",
      "Parla lentamente e la capisco.",
      "Parla veloce perché la capisco.",
      "Parla così velocemente che faccio fatica a capirla."
    ],
    "correct": "Parla così velocemente che faccio fatica a capirla.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "The book, which I borrowed from the library, is fascinating.",
    "lang": "en",
    "answers": [
      "Ho prestato il libro alla biblioteca.",
      "Il libro è in biblioteca ed è noioso.",
      "Il libro, che ho preso in prestito dalla biblioteca, è affascinante.",
      "Il libro che ho comprato era in biblioteca."
    ],
    "correct": "Il libro, che ho preso in prestito dalla biblioteca, è affascinante.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "If only I had listened to your advice.",
    "lang": "en",
    "answers": [
      "Ho ascoltato il tuo consiglio.",
      "Se ascolto il tuo consiglio, va bene.",
      "Se solo avessi ascoltato il tuo consiglio.",
      "Ascolterò solo il tuo consiglio."
    ],
    "correct": "Se solo avessi ascoltato il tuo consiglio.",
    "topic": "avanzato"
  },
  {
    "level": "hard",
    "hint": "Traduci dall'inglese all'italiano",
    "prompt": "He denied having taken the money.",
    "lang": "en",
    "answers": [
      "Nega di prendere i soldi domani.",
      "Ha detto di aver preso i soldi.",
      "Ha negato i soldi che ha preso.",
      "Ha negato di aver preso i soldi."
    ],
    "correct": "Ha negato di aver preso i soldi.",
    "topic": "avanzato"
  }
];
let lessons = allLessons.filter(lesson => lesson.level === "easy");

const hamsterDialogues = {
  it: {
    locale: "it-IT",
    eatingMessage: "Gnam, un semino! 🌻",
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
    eatingMessage: "कुरकुर, एक बीज! 🌻",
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
    eatingMessage: "Crunch, a seed! 🌻",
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

const hamsterCoreLanguages = ["it", "hi", "en"];
const hamsterLanguagePackData = {
  "es": {"ready":"¡Elige una respuesta!","correct1":"¡Bien! ¡Mis patitas aplauden!","correct2":"¡Perfecto! ¡Esa traducción merece un giro!","correct3":"¡Brillante! Incluso mi bigote izquierdo está impresionado.","correct4":"¡Exactamente correcto! ¡Oídos arriba, escuchen la música!","continue1":"¡Sigue adelante! Tu próxima lección te está esperando.","continue2":"¡Adelante! Cada respuesta es un paso más.","continue3":"No te detengas ahora: ¡estás listo para el próximo desafío!","wrong1":"¡No! Esa respuesta tomó el camino equivocado. ¡Intentar otra vez!","wrong2":"¡Ups! Incluso mi semilla de girasol adivinó mejor.","wrong3":"Esa traducción se perdió. ¡Intentemos de nuevo!","wrong4":"Mi bigote derecho pide una segunda opinión.","wrong5":"Cerca... más o menos. Inténtalo de nuevo antes de que me dé hipo.","wrong6":"¡Vaya! Esa respuesta resbaló en una semilla.","joke1":"¿Por qué el hámster trajo una escalera al prado? ¡Para alcanzar las semillas en lo alto!","joke2":"Le pedí que abriera el frasco de semillas. ¡Me dejó colgado!","joke3":"Mi deporte favorito son las carreras de semillas. ¡Siempre gano, especialmente cuando empiezo por el bol!","eating":"¡Crunch, una semilla! 🌻","mistake":"Cometiste un error: elegiste “%1$s”, pero “%2$s” en italiano es “%3$s”. La respuesta correcta es \"%3$s\".","restart":"Cometiste %1$s errores: ¡más de 5! El capítulo comienza desde el principio.","errorTitle":"Errores a revisar","errorTranslation":"traducción italiana","errorYourAnswer":"tu respuesta","errorMore":"…y %1$s errores anteriores","quizQuestion":"¡Prueba rápida! ¿Cómo se dice “%1$s” en italiano? Escriba su respuesta a continuación. Puede solicitar una \"pista\", decir \"omitir\" o \"cancelar prueba\".","quizHint":"Pista: la respuesta comienza con “%1$s” y tiene %2$s caracteres. ¡Intentar otra vez!","quizWrong":"No del todo, ¡pero estás en el camino correcto! La respuesta comienza con “%1$s” y termina con “%2$s”... ¡Inténtalo de nuevo!","quizReveal":"La respuesta correcta fue \"%1$s\" (para \"%2$s\"). No te preocupes: ¡los errores nos ayudan a recordar! ¿Quieres otra pregunta? Di \"pregúntame\".","quizCorrect":"¡Exactamente correcto! \"%1$s\" en italiano es \"%2$s\". 🎉 ¿Quieres otra pregunta? Di \"pregúntame\".","quizCancelled":"No hay problema, el cuestionario está en pausa. Cuando estés listo, ¡di “pregúntame”!","wordOfDay":"Nueva palabra: “%1$s”. En inglés es \"%2$s\". ¡Dilo en voz alta e intenta usarlo en una oración!","translationWithEnglish":"Italiano: “%1$s” · Inglés: “%2$s”. ¡Intenta decirlo en voz alta y luego úsalo en una oración!","translationSingle":"“%1$s” es una palabra italiana. ¡Intenta usarlo en una oración!","notFoundCandidate":"No pude encontrar “%1$s” entre las palabras de las lecciones y los libros. Pruebe con una palabra sencilla como “gatto”, “acqua” o “grazie”, o diga “enséñame una palabra”.","notFoundEmpty":"No pude encontrar esa palabra en las lecciones y libros. Pruebe con una palabra sencilla como “gatto”, “acqua” o “grazie”, o diga “enséñame una palabra”.","topicMenu":"¡Seguro! Esto es de lo que podemos hablar: %1$s. ¡Elija un tema a continuación o escríbalo usted mismo!","fallback":"¡Soy todo oídos! Podemos hablar sobre películas, juegos, deportes, música y más, traducir palabras y frases, realizar un cuestionario o compartir un chiste sobre un hámster. Prueba \"¿de qué podemos hablar?\", \"cómo se dice gatto\" o \"pregúntame\".","welcome":"¡Hola%1$s! Soy Hammy 🐹. Podemos charlar sobre películas, juegos, deportes, música y más, traducir palabras o realizar un cuestionario: elige una sugerencia a continuación o simplemente escríbeme.","greeting":"¡Hola%1$s! Soy Hammy, tu compañero de estudio. Podemos charlar, traducir una palabra o hacer un test: ¿con qué te gustaría empezar?","thanks":"¡De nada! Disfruto aprendiendo contigo. Cada nueva palabra es una semilla de girasol más en nuestro pequeño frasco de progreso.","goal":"Tu objetivo es: %1$s. Mis lecciones y respuestas se preparan fuera de línea y se mantienen dentro de estos temas.","suggestionTopics":"¿De qué podemos hablar?","suggestionQuiz":"pregúntame","suggestionWord":"Enséñame una palabra","suggestionJoke":"Cuéntame un chiste","suggestionHint":"pista","suggestionSkip":"Saltar","suggestionCancel":"Cancelar cuestionario","backToSuggestions":"↩︎ Volver a sugerencias","placeholderAnswer":"Escribe tu respuesta…","placeholderChat":"Escribe a Hammy...","statusOffline":"Desconectado · respuestas listas","statusBackendMissing":"Sin conexión · El backend de IA no está configurado","statusAiOnline":"IA en línea","noticeMissingUrl":"Falta la URL del backend de AI: respondiendo sin conexión por ahora.","noticeFailure":"Lo siento, no pude encontrar una respuesta en este momento. Pruebe con otra pregunta o elija una sugerencia.","statusThinking":"Hammy está pensando...","noticeOfflineFallback":"Respondiendo sin conexión por ahora.","gameNudgeTitle":"¡Hammy tiene una idea!","gameNudgeText":"¿Qué tal un minijuego rápido? ¡Dos minutos para practicar tus palabras mientras te diviertes!","gameNudgePlay":"Juega ahora","gameNudgeLater":"Más tarde","cat_film":"películas y series","cat_giochi":"juegos","cat_sport":"deporte","cat_musica":"musica","cat_animali":"animales","cat_cibo":"comida","cat_viaggi":"viajar","cat_scuola_lavoro":"escuela y trabajo","cat_famiglia_amici":"familia y amigos","topicLabel_film":"Películas y televisión","topicLabel_giochi":"Juegos","topicLabel_sport":"deporte","topicLabel_musica":"musica","topicLabel_animali":"animales","topicLabel_cibo":"comida","topicLabel_viaggi":"viajar","topicLabel_scuola_lavoro":"escuela y trabajo","topicLabel_famiglia_amici":"Familia y amigos","topicReply_film":"¡Luces, cámara, acción! 🎬 En italiano se puede decir “film” (película), “attore” (actor), “episodio” (episodio). ¿Qué película o serie estás viendo estos días? ¡Puedo ayudarte a describirlo en italiano!","topicReply_giochi":"¡Qué buena idea hablar de juegos! 🎮 En italiano se puede decir “gioco” (juego), “giocare” (jugar), “videogioco” (videojuego). ¡También me encanta jugar cuestionarios y los juegos de esta aplicación! ¿Qué tipo de juegos te gustan: juegos de mesa, videojuegos o deportes?","topicReply_sport":"¡Cuánta energía! ⚽ En italiano se puede decir “pallone” (pelota), “nuotare” (nadar), “squadra” (equipo). Hago estiramientos de patas: ¿qué deporte te gusta?","topicReply_musica":"¡Hora de la música! 🎵 En italiano se puede decir “canzone” (canción), “chitarra” (guitarra), “concerto” (concierto). ¿Qué música escuchas cuando estudias o te relajas?","topicReply_animali":"¡Qué bonita idea hablar de animales! 🐾 En italiano se puede decir “cane” (perro), “gatto” (gato), “uccellino” (pajarito). ¡Yo, por ejemplo, soy un “criceto” (hámster)! ¿Cuál es tu animal favorito?","topicReply_cibo":"¡Hablemos de comida! 🍕 En italiano se puede decir “pane” (pan), “pasta” (pasta), “gelato” (helado). ¡Mi frase favorita es “semi di girasole” (semillas de girasol)! ¿Cuál es tu plato favorito?","topicReply_viaggi":"¡Estoy listo para un viaje! ✈️ En italiano se puede decir “treno” (tren), “aereo” (avión), “valigia” (maleta). ¿Adónde te gustaría ir: Roma, Florencia o... mi acogedora madriguera llena de semillas?","topicReply_scuola_lavoro":"¡Hablemos de escuela y trabajo! 📚 En italiano se puede decir “libro” (libro), “compito” (tarea), “ufficio” (oficina). ¿Qué estudias o qué trabajo te gustaría hacer?","topicReply_famiglia_amici":"¡Qué lindo tema! 💛 En italiano se puede decir “amico” (amigo), “famiglia” (familia), “fratello” (hermano). Háblame de alguien que te importa: ¿cómo lo describirías en italiano?"},
  "ar": {"ready":"اختر إجابة!","correct1":"يمين! كفوف بلدي الصغيرة تصفق!","correct2":"ممتاز! هذه الترجمة تستحق دوامة!","correct3":"باهِر! حتى شاربى الأيسر معجب.","correct4":"صحيح تماما! آذان مرتفعة، جديلة الموسيقى!","continue1":"يستمر في التقدم! الدرس القادم الخاص بك في انتظار.","continue2":"إلى الأمام! كل إجابة هي خطوة أخرى إلى الأمام.","continue3":"لا تتوقف الآن، فأنت جاهز للتحدي التالي!","wrong1":"لا! اتخذت هذه الإجابة منعطفا خاطئا. حاول ثانية!","wrong2":"أُووبس! حتى بذور عباد الشمس الخاصة بي خمنت بشكل أفضل.","wrong3":"لقد تجولت تلك الترجمة. دعونا نحاول مرة أخرى!","wrong4":"شاربى الأيمن يطلب رأيا ثانيا.","wrong5":"إغلاق... نوعا ما. حاول مرة أخرى قبل أن أحصل على الفواق.","wrong6":"عفوًا! انزلق هذا الجواب على البذرة.","joke1":"لماذا أحضر الهامستر سلمًا إلى المرج؟ للوصول إلى البذور عاليا!","joke2":"طلبت من جرة البذور أن تفتح. لقد تركتني معلقة!","joke3":"رياضتي المفضلة هي سباق البذور. أنا أفوز دائمًا، خاصة عندما أبدأ بالوعاء!","eating":"أزمة، البذور! 🌻","mistake":"لقد ارتكبت خطأً: لقد اخترت \"%1$s\"، لكن \"%2$s\" باللغة الإيطالية هي \"%3$s\". الإجابة الصحيحة هي \"%3$s\".","restart":"لقد ارتكبت %1$s من الأخطاء — أكثر من 5! يبدأ الفصل من البداية.","errorTitle":"أخطاء في المراجعة","errorTranslation":"الترجمة الإيطالية","errorYourAnswer":"إجابتك","errorMore":"...و%1$s من الأخطاء السابقة","quizQuestion":"اختبار سريع! كيف تقول \"%1$s\" بالإيطالية؟ اكتب إجابتك أدناه. يمكنك أن تطلب \"تلميحًا\" أو أن تقول \"تخطي\" أو \"إلغاء الاختبار\".","quizHint":"تلميح: تبدأ الإجابة بـ \"%1$s\" وتحتوي على %2$s حرفًا. حاول ثانية!","quizWrong":"ليس تمامًا، لكنك على الطريق الصحيح! الإجابة تبدأ بـ \"%1$s\" وتنتهي بـ \"%2$s\"... حاول مرة أخرى!","quizReveal":"الإجابة الصحيحة كانت \"%1$s\" (لـ \"%2$s\"). لا داعي للقلق، فالأخطاء تساعدنا على التذكر! هل تريد سؤال آخر؟ قل \"اختبرني\".","quizCorrect":"صحيح تماما! \"%1$s\" باللغة الإيطالية هو \"%2$s\". 🎉 هل تريد سؤالاً آخر؟ قل \"اختبرني\".","quizCancelled":"لا توجد مشكلة، تم إيقاف الاختبار مؤقتًا. عندما تكون مستعدًا، قل \"اختبرني\"!","wordOfDay":"كلمة جديدة: \"%1$s\". باللغة الإنجليزية هو \"%2$s\". قلها بصوت عالٍ وحاول استخدامها في جملة!","translationWithEnglish":"الإيطالية: \"%1$s\" · الإنجليزية: \"%2$s\". حاول قولها بصوت عالٍ، ثم استخدمها في جملة!","translationSingle":"\"%1$s\" هي كلمة إيطالية. حاول استخدامه في جملة!","notFoundCandidate":"لم أتمكن من العثور على \"%1$s\" بين الكلمات الموجودة في الدروس والكتب. جرب كلمة سهلة مثل \"gatto\" أو \"acqua\" أو \"grazie\" أو قل \"علمني كلمة\"!","notFoundEmpty":"ولم أجد هذه الكلمة في الدروس والكتب. جرب كلمة سهلة مثل \"gatto\" أو \"acqua\" أو \"grazie\" أو قل \"علمني كلمة\"!","topicMenu":"بالتأكيد! إليك ما يمكننا التحدث عنه: %1$s. اختر موضوعًا أدناه أو اكتبه بنفسك!","fallback":"أنا كلي آذان صاغية! يمكننا التحدث عن الأفلام والألعاب والرياضة والموسيقى والمزيد، وترجمة الكلمات والعبارات، ولعب اختبار أو مشاركة نكتة الهامستر. جرب \"ما الذي يمكننا التحدث عنه؟\" أو \"كيف تقول جاتو\" أو \"اختبرني\".","welcome":"مرحبًا%1$s! انا هامي 🐹. يمكننا الدردشة حول الأفلام والألعاب والرياضة والموسيقى والمزيد، أو ترجمة الكلمات أو تشغيل اختبار: اختر اقتراحًا أدناه أو اكتب لي فقط!","greeting":"مرحبًا%1$s! أنا هامي، زميل الدراسة الخاص بك. يمكننا الدردشة أو ترجمة كلمة أو إجراء اختبار: ما الذي تريد أن تبدأ به؟","thanks":"على الرحب والسعة! أنا أستمتع بالتعلم معك. كل كلمة جديدة هي بمثابة بذرة عباد الشمس أخرى في وعاء التقدم الصغير الخاص بنا.","goal":"هدفك هو: %1$s. يتم إعداد دروسي وردودي دون الاتصال بالإنترنت وتبقى ضمن هذه المواضيع.","suggestionTopics":"ما الذي يمكن أن نتحدث عنه؟","suggestionQuiz":"اختبرني","suggestionWord":"علمني كلمة","suggestionJoke":"قل لي نكتة","suggestionHint":"تلميح","suggestionSkip":"تخطي","suggestionCancel":"إلغاء الاختبار","backToSuggestions":"↩︎ العودة إلى الاقتراحات","placeholderAnswer":"اكتب إجابتك...","placeholderChat":"أكتب إلى هامي...","statusOffline":"غير متصل · ردود جاهزة","statusBackendMissing":"غير متصل · لم يتم تعيين الواجهة الخلفية لمنظمة العفو الدولية","statusAiOnline":"الذكاء الاصطناعي على الانترنت","noticeMissingUrl":"عنوان URL للواجهة الخلفية لـ AI مفقود: الرد دون اتصال في الوقت الحالي.","noticeFailure":"آسف، لم أتمكن من العثور على الرد الآن. جرّب سؤالاً آخر أو اختر اقتراحًا.","statusThinking":"هامي يفكر..","noticeOfflineFallback":"الرد حاليا.","gameNudgeTitle":"هامي لديه فكرة!","gameNudgeText":"ماذا عن لعبة صغيرة سريعة؟ دقيقتين للتدرب على كلماتك أثناء الاستمتاع!","gameNudgePlay":"العب الآن","gameNudgeLater":"في وقت لاحق","cat_film":"الأفلام والمسلسلات","cat_giochi":"ألعاب","cat_sport":"رياضة","cat_musica":"موسيقى","cat_animali":"الحيوانات","cat_cibo":"طعام","cat_viaggi":"سفر","cat_scuola_lavoro":"المدرسة والعمل","cat_famiglia_amici":"العائلة والأصدقاء","topicLabel_film":"الأفلام والتلفزيون","topicLabel_giochi":"العاب","topicLabel_sport":"رياضة","topicLabel_musica":"موسيقى","topicLabel_animali":"الحيوانات","topicLabel_cibo":"طعام","topicLabel_viaggi":"السفر","topicLabel_scuola_lavoro":"المدرسة والعمل","topicLabel_famiglia_amici":"العائلة والأصدقاء","topicReply_film":"أضواء، كاميرا، عمل! 🎬 باللغة الإيطالية يمكنك قول \"film\" (فيلم)، \"attore\" (ممثل)، \"episodio\" (حلقة). ما هو الفيلم أو المسلسل الذي تشاهده هذه الأيام؟ يمكنني مساعدتك في وصفها باللغة الإيطالية!","topicReply_giochi":"فكرة عظيمة للحديث عن الألعاب! 🎮 باللغة الإيطالية يمكنك نطق \"gioco\" (لعبة)، \"giocare\" (لللعب)، \"videogioco\" (لعبة فيديو). أنا أيضًا أحب لعب الاختبارات والألعاب الموجودة في هذا التطبيق! ما نوع الألعاب التي تستمتع بها: ألعاب الطاولة، ألعاب الفيديو، أو الرياضة؟","topicReply_sport":"الكثير من الطاقة! ⚽ في الإيطالية يمكنك قول \"pallone\" (كرة)، \"nuotare\" (للسباحة)، \"squadra\" (فريق). أقوم بتمارين تمديد الأقدام: ما هي الرياضة التي تحبها؟","topicReply_musica":"وقت الموسيقى! 🎵 باللغة الإيطالية يمكنك نطق \"canzone\" (أغنية)، \"chitarra\" (جيتار)، \"concerto\" (حفلة موسيقية). ما هي الموسيقى التي تستمع إليها أثناء الدراسة أو الاسترخاء؟","topicReply_animali":"يا لها من فكرة جميلة أن نتحدث عن الحيوانات! 🐾 باللغة الإيطالية يمكنك أن تقول \"قصب\" (كلب)، \"جاتو\" (قطة)، \"أوسيلينو\" (طائر صغير). أنا، على سبيل المثال، \"كريسيتو\" (الهامستر)! ما هو حيوانك المفضل؟","topicReply_cibo":"دعونا نتحدث عن الطعام! 🍕 في الإيطالية يمكنك أن تقول \"بانيه\" (خبز)، \"معكرونة\" (معكرونة)، \"جيلاتو\" (آيس كريم). عبارتي المفضلة هي \"semi di girasole\" (بذور عباد الشمس)! ما هو الطبق المفضل لديك؟","topicReply_viaggi":"أنا مستعد لرحلة! ✈️ بالإيطالية يمكنك قول \"treno\" (قطار)، \"aereo\" (طائرة)، \"valigia\" (حقيبة سفر). إلى أين تريد الذهاب: روما، أو فلورنسا، أو... جحرتي المريحة المليئة بالبذور؟","topicReply_scuola_lavoro":"دعونا نتحدث عن المدرسة والعمل! 📚 بالإيطالية يمكنك أن تقول \"libro\" (كتاب)، \"compito\" (واجب منزلي)، \"ufficio\" (مكتب). ماذا تدرس، أو ما هي الوظيفة التي ترغب في القيام بها؟","topicReply_famiglia_amici":"يا له من موضوع جميل! 💛 في الإيطالية يمكنك قول \"amico\" (صديق)، \"famiglia\" (عائلة)، \"fratello\" (أخ). أخبرني عن شخص تهتم به: كيف تصفه باللغة الإيطالية؟"},
  "de": {"ready":"Wählen Sie eine Antwort!","correct1":"Rechts! Meine kleinen Pfoten klatschen!","correct2":"Perfekt! Diese Übersetzung verdient eine Umdrehung!","correct3":"Genial! Sogar mein linker Backenbart ist beeindruckt.","correct4":"Genau richtig! Ohren hoch, ruft die Musik an!","continue1":"Weitermachen! Ihre nächste Lektion wartet.","continue2":"Weiter! Jede Antwort ist ein weiterer Schritt vorwärts.","continue3":"Hören Sie jetzt nicht auf – Sie sind bereit für die nächste Herausforderung!","wrong1":"Nein! Diese Antwort war falsch. Versuchen Sie es erneut!","wrong2":"Hoppla! Sogar mein Sonnenblumenkern hat es besser erraten.","wrong3":"Diese Übersetzung ging verloren. Versuchen wir es noch einmal!","wrong4":"Mein rechter Bart verlangt nach einer zweiten Meinung.","wrong5":"Nah dran... irgendwie. Versuchen Sie es noch einmal, bevor ich Schluckauf bekomme.","wrong6":"Hoppla! Diese Antwort ist auf einen Samenkorn gerutscht.","joke1":"Warum brachte der Hamster eine Leiter auf die Wiese? Um die Samen hoch oben zu erreichen!","joke2":"Ich bat darum, das Samenglas zu öffnen. Es hat mich hängen lassen!","joke3":"Mein Lieblingssport ist Seed Racing. Ich gewinne immer, besonders wenn ich an der Schüssel anfange!","eating":"Crunch, ein Samen! 🌻","mistake":"Sie haben einen Fehler gemacht: Sie haben „%1$s“ gewählt, aber „%2$s“ ist auf Italienisch „%3$s“. Die richtige Antwort ist „%3$s“.","restart":"Du hast %1$s Fehler gemacht – mehr als 5! Das Kapitel beginnt von vorne.","errorTitle":"Fehler zur Überprüfung","errorTranslation":"Italienische Übersetzung","errorYourAnswer":"Deine Antwort","errorMore":"…und %1$s frühere Fehler","quizQuestion":"Schnelles Quiz! Wie sagt man „%1$s“ auf Italienisch? Geben Sie unten Ihre Antwort ein. Sie können um einen „Hinweis“ bitten, „Überspringen“ oder „Quiz abbrechen“ sagen.","quizHint":"Hinweis: Die Antwort beginnt mit „%1$s“ und hat %2$s Zeichen. Versuchen Sie es erneut!","quizWrong":"Nicht ganz, aber Sie sind auf dem richtigen Weg! Die Antwort beginnt mit „%1$s“ und endet mit „%2$s“... Versuchen Sie es erneut!","quizReveal":"Die richtige Antwort war „%1$s“ (für „%2$s“). Keine Sorge – Fehler helfen uns, uns zu erinnern! Möchten Sie noch eine Frage? Sagen Sie „Befrage mich“.","quizCorrect":"Genau richtig! „%1$s“ ist auf Italienisch „%2$s“. 🎉 Noch eine Frage gefällig? Sagen Sie „Befrage mich“.","quizCancelled":"Kein Problem, das Quiz wurde pausiert. Wann immer Sie bereit sind, sagen Sie „Quiz me“!","wordOfDay":"Neues Wort: „%1$s“. Auf Englisch ist es „%2$s“. Sagen Sie es laut und versuchen Sie, es in einem Satz zu verwenden!","translationWithEnglish":"Italienisch: „%1$s“ · Englisch: „%2$s“. Versuchen Sie es laut auszusprechen und verwenden Sie es dann in einem Satz!","translationSingle":"„%1$s“ ist ein italienisches Wort. Versuchen Sie es in einem Satz!","notFoundCandidate":"Ich konnte „%1$s“ unter den Wörtern in den Lektionen und Büchern nicht finden. Versuchen Sie es mit einem einfachen Wort wie „gatto“, „acqua“ oder „grazie“ oder sagen Sie „Bring mir ein Wort bei“!","notFoundEmpty":"Ich konnte dieses Wort in den Lektionen und Büchern nicht finden. Versuchen Sie es mit einem einfachen Wort wie „gatto“, „acqua“ oder „grazie“ oder sagen Sie „Bring mir ein Wort bei“!","topicMenu":"Sicher! Hier ist, worüber wir reden können: %1$s. Wählen Sie unten ein Thema aus oder geben Sie es selbst ein!","fallback":"Ich bin ganz Ohr! Wir können über Filme, Spiele, Sport, Musik und mehr sprechen, Wörter und Sätze übersetzen, ein Quiz spielen oder einen Hamsterwitz teilen. Versuchen Sie es mit „Worüber können wir reden?“, „Wie sagt man „Gatto““ oder „Quiz mich“.","welcome":"Hallo%1$s! Ich bin Hammy 🐹. Wir können über Filme, Spiele, Sport, Musik und mehr chatten, Wörter übersetzen oder ein Quiz spielen: Wählen Sie unten einen Vorschlag aus oder schreiben Sie mir einfach!","greeting":"Hallo%1$s! Ich bin Hammy, dein Studienfreund. Wir können chatten, ein Wort übersetzen oder ein Quiz spielen: Womit möchten Sie beginnen?","thanks":"Gern geschehen! Es macht mir Spaß, mit dir zu lernen. Jedes neue Wort ist ein weiterer Sonnenblumenkern in unserem kleinen Fortschrittsglas.","goal":"Ihr Ziel ist: %1$s. Meine Lektionen und Antworten werden offline vorbereitet und bleiben innerhalb dieser Themen.","suggestionTopics":"Worüber können wir reden?","suggestionQuiz":"Befragen Sie mich","suggestionWord":"Bring mir ein Wort bei","suggestionJoke":"Erzähl mir einen Witz","suggestionHint":"Hinweis","suggestionSkip":"Überspringen","suggestionCancel":"Quiz abbrechen","backToSuggestions":"↩︎ Zurück zu den Vorschlägen","placeholderAnswer":"Geben Sie Ihre Antwort ein ...","placeholderChat":"Schreiben Sie an Hammy…","statusOffline":"Offline · fertige Antworten","statusBackendMissing":"Offline · AI-Backend nicht eingestellt","statusAiOnline":"KI online","noticeMissingUrl":"Die AI-Backend-URL fehlt: Ich antworte vorerst offline.","noticeFailure":"Entschuldigung, ich konnte gerade keine Antwort finden. Versuchen Sie es mit einer anderen Frage oder wählen Sie einen Vorschlag aus.","statusThinking":"Hammy denkt ...","noticeOfflineFallback":"Ich antworte vorerst offline.","gameNudgeTitle":"Hammy hat eine Idee!","gameNudgeText":"Wie wäre es mit einem schnellen Minispiel? Zwei Minuten, um Ihre Wörter zu üben und dabei Spaß zu haben!","gameNudgePlay":"Jetzt spielen","gameNudgeLater":"Später","cat_film":"Filme und Serien","cat_giochi":"Spiele","cat_sport":"Sport","cat_musica":"Musik","cat_animali":"Tiere","cat_cibo":"Essen","cat_viaggi":"reisen","cat_scuola_lavoro":"Schule und Arbeit","cat_famiglia_amici":"Familie und Freunde","topicLabel_film":"Filme und Fernsehen","topicLabel_giochi":"Spiele","topicLabel_sport":"Sport","topicLabel_musica":"Musik","topicLabel_animali":"Tiere","topicLabel_cibo":"Essen","topicLabel_viaggi":"Reisen","topicLabel_scuola_lavoro":"Schule & Arbeit","topicLabel_famiglia_amici":"Familie und Freunde","topicReply_film":"Licht, Kamera, Action! 🎬 Auf Italienisch kann man „film“ (Film), „attore“ (Schauspieler), „episodio“ (Folge) sagen. Welchen Film oder welche Serie schaust du derzeit? Ich kann Ihnen helfen, es auf Italienisch zu beschreiben!","topicReply_giochi":"Tolle Idee, über Spiele zu reden! 🎮 Auf Italienisch kann man „gioco“ (Spiel), „giocare“ (spielen), „videogioco“ (Videospiel) sagen. Ich liebe auch Quizze und die Spiele in dieser App! Welche Art von Spielen mögen Sie: Brettspiele, Videospiele oder Sport?","topicReply_sport":"So viel Energie! ⚽ Auf Italienisch kann man „pallone“ (Ball), „nuotare“ (schwimmen), „squadra“ (Team) sagen. Ich mache Pfotendehnungen: Welchen Sport liebst du?","topicReply_musica":"Musikzeit! 🎵 Auf Italienisch kann man „Canzone“ (Lied), „Chitarra“ (Gitarre) und „Concerto“ (Konzert) sagen. Welche Musik hörst du, wenn du lernst oder entspannst?","topicReply_animali":"Was für eine schöne Idee, über Tiere zu sprechen! 🐾 Auf Italienisch kann man „cane“ (Hund), „gatto“ (Katze) und „uccellino“ (kleiner Vogel) sagen. Ich zum Beispiel bin ein „Criceto“ (Hamster)! Was ist dein Lieblingstier?","topicReply_cibo":"Reden wir über Essen! 🍕 Auf Italienisch kann man „pane“ (Brot), „pasta“ (Nudeln), „gelato“ (Eis) sagen. Mein Lieblingssatz ist „semi di girasole“ (Sonnenblumenkerne)! Was ist dein Lieblingsgericht?","topicReply_viaggi":"Ich bin bereit für eine Reise! ✈️ Auf Italienisch kann man „treno“ (Zug), „aereo“ (Flugzeug) und „valigia“ (Koffer) sagen. Wohin möchtest du gehen: Rom, Florenz oder... meinen gemütlichen Bau voller Samen?","topicReply_scuola_lavoro":"Lass uns über Schule und Arbeit reden! 📚 Auf Italienisch kann man „libro“ (Buch), „compito“ (Hausaufgabe) und „ufficio“ (Büro) sagen. Was studieren Sie bzw. welchen Beruf würden Sie gerne ausüben?","topicReply_famiglia_amici":"Was für ein schönes Thema! 💛 Auf Italienisch kann man „amico“ (Freund), „famiglia“ (Familie), „fratello“ (Bruder) sagen. Erzählen Sie mir von jemandem, der Ihnen am Herzen liegt: Wie würden Sie ihn auf Italienisch beschreiben?"},
  "fr": {"ready":"Choisissez une réponse !","correct1":"Droite! Mes petites pattes applaudissent !","correct2":"Parfait! Cette traduction mérite un détour !","correct3":"Brillant! Même ma moustache gauche est impressionnée.","correct4":"Exactement vrai ! Écoutez, écoutez la musique !","continue1":"Continue! Votre prochaine leçon vous attend.","continue2":"En avant! Chaque réponse est un autre pas en avant.","continue3":"Ne vous arrêtez pas maintenant, vous êtes prêt pour le prochain défi !","wrong1":"Non! Cette réponse a pris une mauvaise tournure. Essayer à nouveau!","wrong2":"Oups ! Même mes graines de tournesol ont deviné mieux.","wrong3":"Cette traduction s'est égarée. Essayons encore !","wrong4":"Ma moustache droite demande un deuxième avis.","wrong5":"Fermer... en quelque sorte. Réessayez avant que j'aie le hoquet.","wrong6":"Oups ! Cette réponse a glissé sur une graine.","joke1":"Pourquoi le hamster a-t-il apporté une échelle dans le pré ? Pour atteindre les graines en hauteur !","joke2":"J'ai demandé au pot de graines de s'ouvrir. Cela m'a laissé en suspens !","joke3":"Mon sport préféré est la course de graines. Je gagne toujours, surtout quand je commence par le bol !","eating":"Crunch, une graine ! 🌻","mistake":"Vous avez fait une erreur : vous avez choisi « %1$s », mais « %2$s » en italien est « %3$s ». La bonne réponse est « %3$s ».","restart":"Vous avez commis %1$s erreurs : plus de 5 ! Le chapitre recommence depuis le début.","errorTitle":"Erreurs à revoir","errorTranslation":"Traduction italienne","errorYourAnswer":"votre réponse","errorMore":"…et %1$s erreurs précédentes","quizQuestion":"Quiz rapide ! Comment dit-on « %1$s » en italien ? Tapez votre réponse ci-dessous. Vous pouvez demander un « indice », dire « sauter » ou « annuler le quiz ».","quizHint":"Indice : la réponse commence par « %1$s » et comporte %2$s caractères. Essayer à nouveau!","quizWrong":"Pas tout à fait, mais vous êtes sur la bonne voie ! La réponse commence par « %1$s » et se termine par « %2$s »... Réessayez !","quizReveal":"La bonne réponse était « %1$s » (pour « %2$s »). Ne vous inquiétez pas, les erreurs nous aident à nous souvenir ! Vous voulez une autre question ? Dites « interrogez-moi ».","quizCorrect":"Exactement vrai ! « %1$s » en italien se dit « %2$s ». 🎉 Vous voulez une autre question ? Dites « interrogez-moi ».","quizCancelled":"Pas de problème, le quiz est en pause. Chaque fois que vous êtes prêt, dites « interrogez-moi » !","wordOfDay":"Nouveau mot : « %1$s ». En anglais, c'est « %2$s ». Dites-le à voix haute et essayez de l'utiliser dans une phrase !","translationWithEnglish":"Italien : « %1$s » · Anglais : « %2$s ». Essayez de le dire à voix haute, puis utilisez-le dans une phrase !","translationSingle":"« %1$s » est un mot italien. Essayez de l'utiliser dans une phrase !","notFoundCandidate":"Je n'ai pas trouvé « %1$s » parmi les mots dans les leçons et les livres. Essayez un mot simple comme « gatto », « acqua » ou « grazie », ou dites « apprends-moi un mot » !","notFoundEmpty":"Je n'ai pas trouvé ce mot dans les leçons et les livres. Essayez un mot simple comme « gatto », « acqua » ou « grazie », ou dites « apprends-moi un mot » !","topicMenu":"Bien sûr! Voici de quoi nous pouvons parler : %1$s. Choisissez un sujet ci-dessous ou saisissez-le vous-même !","fallback":"Je suis toute ouïe ! Nous pouvons parler de films, de jeux, de sport, de musique et bien plus encore, traduire des mots et des phrases, jouer à un quiz ou partager une blague sur le hamster. Essayez « de quoi pouvons-nous parler ? », « comment dit-on gatto » ou « interrogez-moi ».","welcome":"Bonjour%1$s ! Je m'appelle Hammy 🐹. Nous pouvons discuter de films, de jeux, de sport, de musique et bien plus encore, traduire des mots ou jouer à un quiz : choisissez une suggestion ci-dessous ou écrivez-moi simplement !","greeting":"Bonjour%1$s ! Je m'appelle Hammy, ton copain d'étude. Nous pouvons discuter, traduire un mot ou jouer à un quiz : par quoi aimeriez-vous commencer ?","thanks":"Vous êtes les bienvenus! J'aime apprendre avec toi. Chaque nouveau mot est une autre graine de tournesol dans notre petit pot de progrès.","goal":"Votre objectif est : %1$s. Mes leçons et réponses sont préparées hors ligne et restent dans ces sujets.","suggestionTopics":"De quoi peut-on parler ?","suggestionQuiz":"Quiz-moi","suggestionWord":"Apprends-moi un mot","suggestionJoke":"Raconte-moi une blague","suggestionHint":"Indice","suggestionSkip":"Sauter","suggestionCancel":"Annuler le quiz","backToSuggestions":"↩︎ Retour aux suggestions","placeholderAnswer":"Tapez votre réponse…","placeholderChat":"Écrivez à Hammy…","statusOffline":"Hors ligne · réponses prêtes","statusBackendMissing":"Hors ligne  · Le backend IA n'est pas défini","statusAiOnline":"IA en ligne","noticeMissingUrl":"L'URL du backend AI est manquante : réponse hors ligne pour le moment.","noticeFailure":"Désolé, je n'ai pas trouvé de réponse pour l'instant. Essayez une autre question ou choisissez une suggestion.","statusThinking":"Hammy réfléchit…","noticeOfflineFallback":"Je réponds hors ligne pour l'instant.","gameNudgeTitle":"Hammy a une idée !","gameNudgeText":"Que diriez-vous d'un mini-jeu rapide ? Deux minutes pour pratiquer vos mots tout en vous amusant !","gameNudgePlay":"Jouez maintenant","gameNudgeLater":"Plus tard","cat_film":"films et séries","cat_giochi":"jeux","cat_sport":"sport","cat_musica":"musique","cat_animali":"animaux","cat_cibo":"nourriture","cat_viaggi":"voyage","cat_scuola_lavoro":"école et travail","cat_famiglia_amici":"famille et amis","topicLabel_film":"Films et télévision","topicLabel_giochi":"Jeux","topicLabel_sport":"Sport","topicLabel_musica":"Musique","topicLabel_animali":"Animaux","topicLabel_cibo":"Nourriture","topicLabel_viaggi":"Voyage","topicLabel_scuola_lavoro":"École et travail","topicLabel_famiglia_amici":"Famille et amis","topicReply_film":"Lumières, caméra, action ! 🎬 En italien, vous pouvez dire « film » (film), « attore » (acteur), « episodio » (épisode). Quel film ou série regardez-vous ces jours-ci ? Je peux vous aider à le décrire en italien !","topicReply_giochi":"Excellente idée de parler de jeux ! 🎮 En italien, on peut dire « gioco » (jeu), « giocare » (jouer), « videogioco » (jeu vidéo). J'aime aussi jouer aux quiz et aux jeux de cette application ! Quel genre de jeux aimez-vous : les jeux de société, les jeux vidéo ou le sport ?","topicReply_sport":"Tant d'énergie ! ⚽ En italien, on peut dire « pallone » (ballon), « nuotare » (nager), « squadra » (équipe). Je fais des étirements de pattes : quel sport aimes-tu ?","topicReply_musica":"C'est l'heure de la musique ! 🎵 En italien, on peut dire « canzone » (chanson), « chitarra » (guitare), « concerto » (concert). Quelle musique écoutez-vous lorsque vous étudiez ou vous détendez ?","topicReply_animali":"Quelle belle idée de parler des animaux ! 🐾 En italien, on peut dire « canne » (chien), « gatto » (chat), « uccellino » (petit oiseau). Moi, par exemple, je suis un « criceto » (hamster) ! Quel est votre animal préféré ?","topicReply_cibo":"Parlons de nourriture ! 🍕 En italien, on peut dire « pane » (pain), « pasta » (pâtes), « gelato » (glace). Mon expression préférée est « semi di girasole » (graines de tournesol) ! Quel est votre plat préféré ?","topicReply_viaggi":"Je suis prêt pour un voyage ! ✈️ En italien, on peut dire « treno » (train), « aereo » (avion), « valigia » (valise). Où aimerais-tu aller : Rome, Florence ou... mon terrier douillet plein de graines ?","topicReply_scuola_lavoro":"Parlons école et travail ! 📚 En italien, on peut dire « libro » (livre), « compito » (devoirs), « ufficio » (bureau). Qu’étudiez-vous ou quel métier aimeriez-vous faire ?","topicReply_famiglia_amici":"Quel joli sujet ! 💛 En italien, on peut dire « amico » (ami), « famiglia » (famille), « fratello » (frère). Parlez-moi d’une personne qui vous est chère : comment la décririez-vous en italien ?"},
  "pt": {"ready":"Escolha uma resposta!","correct1":"Certo! Minhas patinhas estão batendo palmas!","correct2":"Perfeito! Essa tradução merece um giro!","correct3":"Brilhante! Até meu bigode esquerdo está impressionado.","correct4":"Exatamente certo! Ouvidos, deixe a música!","continue1":"Continue! Sua próxima lição está esperando.","continue2":"Avante! Cada resposta é mais um passo em frente.","continue3":"Não pare agora – você está pronto para o próximo desafio!","wrong1":"Não! Essa resposta tomou o caminho errado. Tente novamente!","wrong2":"Ops! Até minha semente de girassol adivinhou melhor.","wrong3":"Essa tradução vagou. Vamos tentar de novo!","wrong4":"Meu bigode direito está pedindo uma segunda opinião.","wrong5":"Perto... mais ou menos. Tente novamente antes que eu tenha soluços.","wrong6":"Opa! Essa resposta escorregou em uma semente.","joke1":"Por que o hamster trouxe uma escada para a campina? Para alcançar as sementes lá no alto!","joke2":"Pedi para o pote de sementes abrir. Isso me deixou pendurado!","joke3":"Meu esporte favorito é corrida de sementes. Eu sempre ganho, principalmente quando começo pelo bowl!","eating":"Crunch, uma semente! 🌻","mistake":"Você cometeu um erro: escolheu “%1$s”, mas “%2$s” em italiano é “%3$s”. A resposta correta é “%3$s”.","restart":"Você cometeu %1$s erros — mais de 5! O capítulo recomeça desde o início.","errorTitle":"Erros para revisar","errorTranslation":"Tradução italiana","errorYourAnswer":"sua resposta","errorMore":"…e %1$s erros anteriores","quizQuestion":"Teste rápido! Como se diz “%1$s” em italiano? Digite sua resposta abaixo. Você pode pedir uma “dica”, dizer “pular” ou “cancelar teste”.","quizHint":"Dica: a resposta começa com “%1$s” e possui %2$s caracteres. Tente novamente!","quizWrong":"Não exatamente, mas você está no caminho certo! A resposta começa com “%1$s” e termina com “%2$s”... Tente novamente!","quizReveal":"A resposta certa foi “%1$s” (para “%2$s”). Não se preocupe – os erros nos ajudam a lembrar! Quer outra pergunta? Diga “me questione”.","quizCorrect":"Exatamente certo! “%1$s” em italiano é “%2$s”. 🎉 Quer outra pergunta? Diga “me questione”.","quizCancelled":"Não tem problema, o teste foi pausado. Quando estiver pronto, diga “me questione”!","wordOfDay":"Nova palavra: “%1$s”. Em inglês é “%2$s”. Diga em voz alta e tente usá-lo em uma frase!","translationWithEnglish":"Italiano: “%1$s” · Inglês: “%2$s”. Tente dizer isso em voz alta e depois use em uma frase!","translationSingle":"“%1$s” é uma palavra italiana. Tente usá-lo em uma frase!","notFoundCandidate":"Não consegui encontrar “%1$s” entre as palavras das lições e dos livros. Experimente uma palavra fácil como “gatto”, “acqua” ou “grazie”, ou diga “me ensine uma palavra”!","notFoundEmpty":"Não consegui encontrar essa palavra nas lições e nos livros. Experimente uma palavra fácil como “gatto”, “acqua” ou “grazie”, ou diga “me ensine uma palavra”!","topicMenu":"Claro! Aqui está o que podemos conversar: %1$s. Escolha um tópico abaixo ou digite você mesmo!","fallback":"Sou todo ouvidos! Podemos conversar sobre filmes, jogos, esportes, música e muito mais, traduzir palavras e frases, fazer um quiz ou contar uma piada sobre hamster. Experimente “sobre o que podemos conversar?”, “como se diz gatto” ou “me questione”.","welcome":"Olá%1$s! Eu sou o Hammy 🐹. Podemos conversar sobre filmes, jogos, esportes, música e muito mais, traduzir palavras ou fazer um quiz: escolha uma sugestão abaixo ou simplesmente escreva para mim!","greeting":"Olá%1$s! Sou Hammy, seu colega de estudo. Podemos conversar, traduzir uma palavra ou fazer um quiz: por onde você gostaria de começar?","thanks":"De nada! Eu gosto de aprender com você. Cada nova palavra é mais uma semente de girassol em nosso pequeno pote de progresso.","goal":"Sua meta é: %1$s. Minhas lições e respostas são preparadas off-line e permanecem dentro desses tópicos.","suggestionTopics":"Sobre o que podemos conversar?","suggestionQuiz":"Teste-me","suggestionWord":"Ensine-me uma palavra","suggestionJoke":"Conte-me uma piada","suggestionHint":"Dica","suggestionSkip":"Pular","suggestionCancel":"Cancelar teste","backToSuggestions":"↩︎ Voltar às sugestões","placeholderAnswer":"Digite sua resposta…","placeholderChat":"Escreva para Hammy…","statusOffline":"Off-line · respostas prontas","statusBackendMissing":"Off-line · Back-end de IA não definido","statusAiOnline":"IA on-line","noticeMissingUrl":"O URL de back-end da IA ​​está faltando: respondendo off-line por enquanto.","noticeFailure":"Desculpe, não consegui encontrar uma resposta agora. Tente outra pergunta ou escolha uma sugestão.","statusThinking":"Hammy está pensando…","noticeOfflineFallback":"Respondendo off-line por enquanto.","gameNudgeTitle":"Hammy tem uma ideia!","gameNudgeText":"Que tal um minijogo rápido? Dois minutos para praticar suas palavras enquanto se diverte!","gameNudgePlay":"Jogue agora","gameNudgeLater":"Mais tarde","cat_film":"filmes e séries","cat_giochi":"jogos","cat_sport":"esporte","cat_musica":"música","cat_animali":"animais","cat_cibo":"comida","cat_viaggi":"viajar","cat_scuola_lavoro":"escola e trabalho","cat_famiglia_amici":"família e amigos","topicLabel_film":"Filmes e TV","topicLabel_giochi":"Jogos","topicLabel_sport":"Esporte","topicLabel_musica":"Música","topicLabel_animali":"Animais","topicLabel_cibo":"Comida","topicLabel_viaggi":"Viajar","topicLabel_scuola_lavoro":"Escola e trabalho","topicLabel_famiglia_amici":"Família e amigos","topicReply_film":"Luzes, câmera, ação! 🎬 Em italiano você pode dizer “film” (filme), “attore” (ator), “episodio” (episódio). Que filme ou série você está assistindo atualmente? Posso ajudá-lo a descrevê-lo em italiano!","topicReply_giochi":"Ótima ideia para falar sobre jogos! 🎮 Em italiano você pode dizer “gioco” (jogo), “giocare” (jogar), “videogioco” (videogame). Também adoro jogar quizzes e jogos neste app! Que tipo de jogos você gosta: jogos de tabuleiro, videogames ou esportes?","topicReply_sport":"Tanta energia! ⚽ Em italiano você pode dizer “pallone” (bola), “nuotare” (nadar), “squadra” (equipe). Faço alongamentos de patas: qual esporte você adora?","topicReply_musica":"Hora da música! 🎵 Em italiano você pode dizer “canzone” (música), “chitarra” (guitarra), “concerto” (concerto). Que música você ouve quando estuda ou relaxa?","topicReply_animali":"Que ideia linda para falar sobre animais! 🐾 Em italiano você pode dizer “cane” (cachorro), “gatto” (gato), “uccellino” (passarinho). Eu, por exemplo, sou um “criceto” (hamster)! Qual é o seu animal favorito?","topicReply_cibo":"Vamos falar sobre comida! 🍕 Em italiano você pode dizer “pane” (pão), “pasta” (macarrão), “gelato” (sorvete). Minha frase favorita é “semi di girasole” (sementes de girassol)! Qual é o seu prato favorito?","topicReply_viaggi":"Estou pronto para uma viagem! ✈️ Em italiano você pode dizer “treno” (trem), “aereo” (avião), “valigia” (mala). Aonde você gostaria de ir: Roma, Florença ou... minha aconchegante toca cheia de sementes?","topicReply_scuola_lavoro":"Vamos falar sobre escola e trabalho! 📚 Em italiano você pode dizer “libro” (livro), “compito” (lição de casa), “ufficio” (escritório). O que você estuda ou que trabalho gostaria de fazer?","topicReply_famiglia_amici":"Que tema lindo! 💛 Em italiano você pode dizer “amico” (amigo), “famiglia” (família), “fratello” (irmão). Conte-me sobre alguém de quem você gosta: como você o descreveria em italiano?"},
  "ru": {"ready":"Выберите ответ!","correct1":"Верно! Мои лапочки хлопают!","correct2":"Идеальный! Этот перевод заслуживает внимания!","correct3":"Великолепно! Даже мой левый ус впечатлён.","correct4":"Совершенно верно! Уши вверх, включайте музыку!","continue1":"Продолжать идти! Ваш следующий урок ждет.","continue2":"Вперед! Каждый ответ – это еще один шаг вперед.","continue3":"Не останавливайтесь сейчас — вы готовы к следующему испытанию!","wrong1":"Неа! Этот ответ принял неверный оборот. Попробуйте еще раз!","wrong2":"Упс! Даже моя семечка угадала лучше.","wrong3":"Этот перевод затерялся. Давайте попробуем еще раз!","wrong4":"Мой правый ус просит второго мнения.","wrong5":"Близко... вроде того. Попробуй еще раз, пока у меня не началась икота.","wrong6":"Упс! Этот ответ проскользнул на семя.","joke1":"Зачем хомяк принес на луг лестницу? Достичь семян высоко!","joke2":"Я попросил банку с семенами открыть. Это оставило меня в подвешенном состоянии!","joke3":"Мой любимый вид спорта — семенные гонки. Я всегда выигрываю, особенно когда начинаю с миски!","eating":"Хруст, семечко! 🌻","mistake":"Вы допустили ошибку: выбрали «%1$s», но «%2$s» по-итальянски звучит как «%3$s». Правильный ответ: «%3$s».","restart":"Вы допустили %1$s ошибок — более 5! Глава начинается сначала.","errorTitle":"Ошибки, которые стоит рассмотреть","errorTranslation":"Итальянский перевод","errorYourAnswer":"твой ответ","errorMore":"…и предыдущие ошибки %1$s","quizQuestion":"Быстрая викторина! Как сказать «%1$s» по-итальянски? Введите ответ ниже. Вы можете попросить «подсказку», сказать «пропустить» или «отменить тест».","quizHint":"Подсказка: ответ начинается с «%1$s» и содержит %2$s символов. Попробуйте еще раз!","quizWrong":"Не совсем, но вы на правильном пути! Ответ начинается с «%1$s» и заканчивается на «%2$s». Попробуйте еще раз!","quizReveal":"Правильный ответ: «%1$s» (для «%2$s»). Не беспокойтесь — ошибки помогают нам помнить! Хотите еще вопрос? Скажите «проверь меня».","quizCorrect":"Совершенно верно! «%1$s» по-итальянски — «%2$s». 🎉 Хотите еще вопрос? Скажите «проверь меня».","quizCancelled":"Хорошо, тест приостановлен. Когда будете готовы, скажите «проверь меня»!","wordOfDay":"Новое слово: «%1$s». По-английски это «%2$s». Произнесите это вслух и попробуйте использовать в предложении!","translationWithEnglish":"Итальянский: «%1$s» · Английский: «%2$s». Попробуйте произнести это вслух, а затем использовать в предложении!","translationSingle":"«%1$s» — итальянское слово. Попробуйте использовать это слово в предложении!","notFoundCandidate":"Я не смог найти «%1$s» среди слов в уроках и книгах. Попробуйте произнести простое слово, например «gatto», «acqua» или «grazie», или скажите «научите меня слову»!","notFoundEmpty":"Я не мог найти это слово в уроках и книгах. Попробуйте произнести простое слово, например «gatto», «acqua» или «grazie», или скажите «научите меня слову»!","topicMenu":"Конечно! Вот о чем мы можем поговорить: %1$s. Выберите тему ниже или напишите ее сами!","fallback":"Я весь в ушах! Мы можем поговорить о фильмах, играх, спорте, музыке и многом другом, перевести слова и фразы, сыграть в викторину или поделиться шуткой о хомяке. Попробуйте «О чем мы можем поговорить?», «Как сказать гатто» или «Задайте мне вопрос».","welcome":"Привет%1$s! Я Хэмми 🐹. Мы можем поговорить о фильмах, играх, спорте, музыке и многом другом, перевести слова или сыграть в викторину: выберите вариант ниже или просто напишите мне!","greeting":"Привет%1$s! Я Хэмми, твой приятель по учебе. Мы можем пообщаться, перевести слово или сыграть в викторину: с чего бы вы хотели начать?","thanks":"Пожалуйста! Мне нравится учиться с вами. Каждое новое слово — это еще одно семечко в нашей маленькой баночке прогресса.","goal":"Ваша цель: %1$s. Мои уроки и ответы готовятся офлайн и остаются в рамках этих тем.","suggestionTopics":"О чем мы можем поговорить?","suggestionQuiz":"Проверь меня","suggestionWord":"Научи меня слову","suggestionJoke":"Расскажи мне анекдот","suggestionHint":"Подсказка","suggestionSkip":"Пропустить","suggestionCancel":"Отменить тест","backToSuggestions":"↩︎ Вернуться к предложениям","placeholderAnswer":"Введите ответ…","placeholderChat":"Напишите Хэмми…","statusOffline":"Оффлайн · готовые ответы","statusBackendMissing":"Офлайн · Серверная часть AI не настроена","statusAiOnline":"ИИ онлайн","noticeMissingUrl":"URL-адрес серверной части AI отсутствует: пока отвечаю в автономном режиме.","noticeFailure":"Извините, сейчас не нашел ответа. Попробуйте другой вопрос или выберите предложение.","statusThinking":"Хэмми думает…","noticeOfflineFallback":"Отвечаю пока офлайн.","gameNudgeTitle":"У Хэмми есть идея!","gameNudgeText":"Как насчет быстрой мини-игры? Две минуты, чтобы попрактиковаться в словах и весело провести время!","gameNudgePlay":"Играть сейчас","gameNudgeLater":"Позже","cat_film":"фильмы и сериалы","cat_giochi":"игры","cat_sport":"спорт","cat_musica":"музыка","cat_animali":"животные","cat_cibo":"еда","cat_viaggi":"путешествовать","cat_scuola_lavoro":"школа и работа","cat_famiglia_amici":"семья и друзья","topicLabel_film":"Кино и ТВ","topicLabel_giochi":"Игры","topicLabel_sport":"Спорт","topicLabel_musica":"Музыка","topicLabel_animali":"Животные","topicLabel_cibo":"Еда","topicLabel_viaggi":"Путешествия","topicLabel_scuola_lavoro":"Школа и работа","topicLabel_famiglia_amici":"Семья и друзья","topicReply_film":"Свет, камера, экшен! 🎬 По-итальянски можно сказать «film» (кино), «attore» (актер), «episodio» (эпизод). Какой фильм или сериал вы смотрите сейчас? Я могу помочь вам описать это по-итальянски!","topicReply_giochi":"Отличная идея поговорить об играх! 🎮 По-итальянски можно сказать «gioco» (игра), «giocare» (играть), «videogioco» (видеоигра). Я также люблю играть в викторины и игры в этом приложении! Какие игры тебе нравятся: настольные, видеоигры или спорт?","topicReply_sport":"Столько энергии! ⚽ По-итальянски можно сказать «паллоне» (мяч), «нуотаре» (плавать), «squadra» (команда). Я занимаюсь растяжкой лап: какой вид спорта ты любишь?","topicReply_musica":"Время музыки! 🎵 По-итальянски можно сказать «canzone» (песня), «chitarra» (гитара), «concerto» (концерт). Какую музыку вы слушаете, когда учитесь или отдыхаете?","topicReply_animali":"Какая прекрасная идея поговорить о животных! 🐾 По-итальянски можно сказать «cane» (собака), «gatto» (кошка), «uccellino» (маленькая птичка). Я, например, «criceto» (хомяк)! Какое твое любимое животное?","topicReply_cibo":"Давайте поговорим о еде! 🍕По-итальянски можно сказать «pane» (хлеб), «pasta» (паста), «gelato» (мороженое). Моя любимая фраза – «semi di girasole» (семена подсолнечника)! Какое твое любимое блюдо?","topicReply_viaggi":"Я готов к путешествию! ✈️ По-итальянски можно сказать «treno» (поезд), «aereo» (самолет), «valigia» (чемодан). Куда бы вы хотели отправиться: в Рим, Флоренцию или... в мою уютную нору, полную семян?","topicReply_scuola_lavoro":"Давайте поговорим о школе и работе! 📚 По-итальянски можно сказать «libro» (книга), «compito» (домашнее задание), «ufficio» (офис). Чему вы учитесь или какую работу хотели бы выполнять?","topicReply_famiglia_amici":"Какая прекрасная тема! 💛 По-итальянски можно сказать «amico» (друг), «famiglia» (семья), «fratello» (брат). Расскажите мне о ком-то, кто вам дорог: как бы вы описали его по-итальянски?"},
  "zh": {"ready":"选择一个答案！","correct1":"正确的！我的小爪子在鼓掌！","correct2":"完美的！这个翻译值得一试！","correct3":"杰出的！就连我左边的胡须也留下了深刻的印象。","correct4":"完全正确！竖起耳朵，听音乐！","continue1":"继续前进！您的下一课正在等待。","continue2":"向前！每一个答案都是向前迈出的一步。","continue3":"现在不要停止——你已经准备好迎接下一个挑战了！","wrong1":"没有！这个答案走错了方向。再试一次！","wrong2":"哎呀！就连我的葵花籽也猜得更好。","wrong3":"那个翻译跑偏了。让我们再试一次！","wrong4":"我右边的胡须正在寻求第二意见。","wrong5":"关闭...有点。在我打嗝之前再试一次。","wrong6":"哎呀！这个答案落在了一颗种子上。","joke1":"仓鼠为什么要把梯子带到草地上？才能到达高处的种子！","joke2":"我要求打开种子罐。它让我悬而未决！","joke3":"我最喜欢的运动是种子赛跑。我总是赢，尤其是当我从碗开始时！","eating":"嘎吱嘎吱，一粒种子！ 🌻","mistake":"您犯了一个错误：您选择了“%1$s”，但“%2$s”在意大利语中是“%3$s”。正确答案是“%3$s”。","restart":"您犯了%1$s 个错误——超过 5 个！本章从头开始。","errorTitle":"需要审查的错误","errorTranslation":"意大利语翻译","errorYourAnswer":"你的答案","errorMore":"…以及 %1$s 之前的错误","quizQuestion":"快速测验！意大利语“%1$s”怎么说？在下面输入您的答案。您可以要求“提示”、说“跳过”或“取消测验”。","quizHint":"提示：答案以“%1$s”开头，有 %2$s 个字符。再试一次！","quizWrong":"不完全是，但你走在正确的道路上！答案以“%1$s”开始，以“%2$s”结束...再试一次！","quizReveal":"正确答案是“%1$s”（代表“%2$s”）。不用担心——错误可以帮助我们记住！还想问另一个问题吗？说“考我”。","quizCorrect":"完全正确！ “%1$s”在意大利语中是“%2$s”。 🎉还想问另一个问题吗？说“考我”。","quizCancelled":"没问题，测验暂停。当你准备好时，说“测验我”！","wordOfDay":"新词：“%1$s”。英文是“%2$s”。大声说出来并尝试在句子中使用它！","translationWithEnglish":"意大利语：“%1$s” · 英语：“%2$s”。试着大声说出来，然后用它造句！","translationSingle":"“%1$s”是一个意大利语单词。尝试在句子中使用它！","notFoundCandidate":"我在课程和书籍中找不到“%1$s”的单词。尝试使用简单的单词，如“gatto”、“acqua”或“grazie”，或者说“教我一个单词”！","notFoundEmpty":"我在课程和书本上找不到这个词。尝试使用简单的单词，如“gatto”、“acqua”或“grazie”，或者说“教我一个单词”！","topicMenu":"当然！这是我们可以讨论的内容：%1$s。在下面选择一个主题或自己输入！","fallback":"我洗耳恭听！我们可以谈论电影、游戏、体育、音乐等，翻译单词和短语，玩测验或分享仓鼠笑话。尝试“我们能聊什么？”、“gatto 怎么说”或“测验我”。","welcome":"你好%1$s！我是哈米🐹。我们可以讨论电影、游戏、体育、音乐等，翻译单词或玩测验：在下面选择一个建议或直接写信给我！","greeting":"你好%1$s！我是哈米，你的学习伙伴。我们可以聊天、翻译单词或进行测验：您想从什么开始？","thanks":"不客气！我喜欢和你一起学习。每个新单词都是我们进步小罐子里的一颗葵花籽。","goal":"您的目标是：%1$s。我的课程和回复是离线准备的，并停留在这些主题范围内。","suggestionTopics":"我们能聊什么？","suggestionQuiz":"测验我","suggestionWord":"教我一句话","suggestionJoke":"给我讲个笑话","suggestionHint":"提示","suggestionSkip":"跳过","suggestionCancel":"取消测验","backToSuggestions":"↩︎ 返回建议","placeholderAnswer":"输入您的答案...","placeholderChat":"写信给哈米……","statusOffline":"离线·准备好回复","statusBackendMissing":"离线·AI后台未设置","statusAiOnline":"人工智能在线","noticeMissingUrl":"AI后端URL缺失：暂时离线回复。","noticeFailure":"抱歉，我刚才找不到回复。尝试另一个问题或选择一个建议。","statusThinking":"哈米正在想……","noticeOfflineFallback":"暂时离线回复。","gameNudgeTitle":"哈米有一个主意！","gameNudgeText":"来一场快速的小游戏怎么样？两分钟，边玩边练习单词！","gameNudgePlay":"立即播放","gameNudgeLater":"后来","cat_film":"电影和连续剧","cat_giochi":"游戏","cat_sport":"运动","cat_musica":"音乐","cat_animali":"动物","cat_cibo":"食物","cat_viaggi":"旅行","cat_scuola_lavoro":"学校和工作","cat_famiglia_amici":"家人和朋友","topicLabel_film":"电影和电视","topicLabel_giochi":"游戏","topicLabel_sport":"运动","topicLabel_musica":"音乐","topicLabel_animali":"动物","topicLabel_cibo":"食品","topicLabel_viaggi":"旅行","topicLabel_scuola_lavoro":"学校和工作","topicLabel_famiglia_amici":"家人和朋友","topicReply_film":"灯光、相机、动作！ 🎬 在意大利语中，你可以说“film”（电影）、“attore”（演员）、“episodio”（剧集）。您最近在看什么电影或连续剧？我可以帮你用意大利语描述它！","topicReply_giochi":"谈论游戏的好主意！ 🎮 在意大利语中，你可以说“gioco”（游戏）、“giocare”（玩）、“videogioco”（视频游戏）。我也喜欢玩这个应用程序中的测验和游戏！您喜欢哪种游戏：棋盘游戏、视频游戏还是运动？","topicReply_sport":"这么多能量！ ⚽ 在意大利语中，您可以说“pallone”（球）、“nuotare”（游泳）、“squadra”（团队）。我做爪子伸展运动：你喜欢什么运动？","topicReply_musica":"音乐时间！ 🎵 在意大利语中，你可以说“canzone”（歌曲）、“chitarra”（吉他）、“concerto”（音乐会）。你学习或放松时听什么音乐？","topicReply_animali":"谈论动物真是个好主意！ 🐾 在意大利语中，你可以说“cane”（狗）、“gatto”（猫）、“uccellino”（小鸟）。例如，我是一只“criceto”（仓鼠）！你最喜欢的动物是什么？","topicReply_cibo":"我们来谈谈食物吧！ 🍕 在意大利语中你可以说“pane”（面包），“pasta”（意大利面），“gelato”（冰淇淋）。我最喜欢的短语是“semi di girasole”（葵花籽）！你最喜欢的菜是什么？","topicReply_viaggi":"我准备好去旅行了！ ✈️ 在意大利语中，您可以说“treno”（火车）、“aereo”（飞机）、“valigia”（手提箱）。你想去哪里：罗马、佛罗伦萨还是……我装满种子的舒适洞穴？","topicReply_scuola_lavoro":"我们来谈谈学校和工作吧！ 📚 在意大利语中，你可以说“libro”（书本）、“compito”（家庭作业）、“ufficio”（办公室）。你学什么，或者你想做什么工作？","topicReply_famiglia_amici":"多么可爱的话题啊！ 💛 在意大利语中，你可以说“amico”（朋友）、“famiglia”（家庭）、“fratello”（兄弟）。告诉我你关心的人：你会如何用意大利语描述他们？"},
  "ja": {"ready":"答えを選んでください！","correct1":"右！私の小さな足がカタカタ鳴っています！","correct2":"完璧！この翻訳は一考の価値があります。","correct3":"素晴らしい！私の左ひげも感動しています。","correct4":"まさにその通りです！耳を立てて、音楽を合図してください！","continue1":"続けて！次のレッスンが待っています。","continue2":"先へ！すべての答えは新たな一歩です。","continue3":"今はやめないでください。次の課題に取り組む準備はできています。","wrong1":"いいえ！その答えは間違った方向に進みました。もう一度やり直してください！","wrong2":"おっと！私のヒマワリの種でも、より正確に推測できました。","wrong3":"その翻訳は逸れました。もう一度試してみましょう!","wrong4":"私の右のひげはセカンドオピニオンを求めています。","wrong5":"近い…みたいな。しゃっくりする前にもう一度試してください。","wrong6":"おっと！その答えは種の上に滑り落ちました。","joke1":"なぜハムスターは牧草地にはしごを持ってきたのですか?種子を高みに到達させるために！","joke2":"種瓶を開けてもらいました。それは私をぶら下げたままにしておきました！","joke3":"私の好きなスポーツはシードレースです。私はいつも勝ちます、特にボウルからスタートしたときは！","eating":"クランチ、シード！ 🌻","mistake":"間違いです。「%1$s」を選択しましたが、「%2$s」はイタリア語では「%3$s」です。正解は「%3$s」です。","restart":"%1$s の間違いを 5 つ以上犯しました。この章は最初からやり直します。","errorTitle":"見直すべき間違い","errorTranslation":"イタリア語翻訳","errorYourAnswer":"あなたの答え","errorMore":"…そして %1$s の以前の間違い","quizQuestion":"簡単なクイズ！ 「%1$s」はイタリア語で何と言いますか?以下に答えを入力してください。 「ヒント」を求めたり、「スキップ」と言ったり、「クイズをキャンセル」したりすることができます。","quizHint":"ヒント: 答えは「%1$s」で始まり、%2$s 文字で構成されています。もう一度やり直してください！","quizWrong":"完全ではありませんが、正しい方向に進んでいます。答えは「%1$s」で始まり「%2$s」で終わります...もう一度試してください。","quizReveal":"正解は「%1$s」(「%2$s」の場合)でした。心配はいりません。間違いは記憶に残ります。別の質問が必要ですか? 「クイズして」と言ってください。","quizCorrect":"まさにその通りです！ 「%1$s」はイタリア語で「%2$s」です。 🎉 別の質問がありますか? 「クイズして」と言ってください。","quizCancelled":"問題ありません。クイズは一時停止されました。準備ができたら、「クイズしてください」と言いましょう。","wordOfDay":"新しい単語: 「%1$s」。英語では「%2$s」です。声に出して文の中で使ってみてください！","translationWithEnglish":"イタリア語: “%1$s” · 英語: “%2$s”。声に出して言ってから文の中で使ってみてください。","translationSingle":"「%1$s」はイタリア語です。文の中で使ってみてください！","notFoundCandidate":"レッスンや書籍の単語の中に「%1$s」が見つかりませんでした。 「ガット」「アクア」「グラツィエ」などの簡単な単語を試してみたり、「単語を教えて」と言ってみましょう。","notFoundEmpty":"レッスンや本ではその単語を見つけることができませんでした。 「ガット」「アクア」「グラツィエ」などの簡単な単語を試してみたり、「単語を教えて」と言ってみましょう。","topicMenu":"もちろん！話すべき内容は次のとおりです: %1$s。以下のトピックを選択するか、自分で入力してください。","fallback":"私はすべての耳を持っています！映画、ゲーム、スポーツ、音楽などについて話したり、単語やフレーズを翻訳したり、クイズをしたり、ハムスターのジョークを共有したりできます。 「何について話しましょうか？」「ガットって何て言うの？」「クイズしてみましょう」などを試してみてください。","welcome":"こんにちは%1$s!ハミィ🐹です。映画、ゲーム、スポーツ、音楽などについてチャットしたり、単語を翻訳したり、クイズをしたりできます。以下から提案を選択するか、私に手紙を書いてください。","greeting":"こんにちは%1$s!私はハミィ、あなたの勉強仲間です。チャットしたり、単語を翻訳したり、クイズをしたりできます。何から始めたいですか?","thanks":"どういたしまして！皆さんと一緒に学ぶのが楽しいです。すべての新しい単語は、私たちの小さな進歩の瓶の中のもう一つのヒマワリの種です。","goal":"あなたの目標は %1$s です。私のレッスンと返信はオフラインで準備され、これらのトピックの範囲内に留まります。","suggestionTopics":"何を話しましょうか？","suggestionQuiz":"クイズしてください","suggestionWord":"一言教えて","suggestionJoke":"冗談を言ってください","suggestionHint":"ヒント","suggestionSkip":"スキップ","suggestionCancel":"クイズをキャンセルする","backToSuggestions":"↩︎ 提案に戻る","placeholderAnswer":"答えを入力してください…","placeholderChat":"ハミィに手紙を…","statusOffline":"オフライン - すぐに返信可能","statusBackendMissing":"オフライン・AI バックエンドが設定されていません","statusAiOnline":"AIオンライン","noticeMissingUrl":"AI バックエンド URL がありません。今のところオフラインで返信しています。","noticeFailure":"申し訳ありませんが、今返信が見つかりませんでした。別の質問を試すか、提案を選択してください。","statusThinking":"ハミィは考え中…","noticeOfflineFallback":"今のところオフラインで返信しています。","gameNudgeTitle":"ハミィにはアイデアがある！","gameNudgeText":"簡単なミニゲームはいかがですか？楽しみながら単語を練習する 2 分間!","gameNudgePlay":"今すぐプレイ","gameNudgeLater":"後で","cat_film":"映画とシリーズ","cat_giochi":"ゲーム","cat_sport":"スポーツ","cat_musica":"音楽","cat_animali":"動物","cat_cibo":"食べ物","cat_viaggi":"旅行","cat_scuola_lavoro":"学校と仕事","cat_famiglia_amici":"家族と友達","topicLabel_film":"映画とテレビ","topicLabel_giochi":"ゲーム","topicLabel_sport":"スポーツ","topicLabel_musica":"音楽","topicLabel_animali":"動物","topicLabel_cibo":"食べ物","topicLabel_viaggi":"旅行","topicLabel_scuola_lavoro":"学校と仕事","topicLabel_famiglia_amici":"家族＆友人","topicReply_film":"ライト、カメラ、アクション！ 🎬 イタリア語では、「film」（映画）、「attore」（俳優）、「episodio」（エピソード）と言います。最近どのような映画やシリーズを見ていますか?イタリア語でそれを説明するのを手伝ってください！","topicReply_giochi":"ゲームについて話すのは素晴らしいアイデアです! 🎮 イタリア語では、「gioco」（ゲーム）、「giocare」（遊ぶ）、「videogioco」（ビデオゲーム）と言います。このアプリのクイズやゲームも大好きです。ボードゲーム、ビデオゲーム、スポーツのうち、どのようなゲームが好きですか?","topicReply_sport":"とてもエネルギーがあります！ ⚽ イタリア語では、「pallone」（ボール）、「nuotare」（泳ぐ）、「squadra」（チーム）と言います。私は足のストレッチをします。どのスポーツが好きですか?","topicReply_musica":"音楽の時間！ 🎵 イタリア語では、「カンツォーネ」（歌）、「キタッラ」（ギター）、「コンチェルト」（コンサート）と言います。勉強したりリラックスしたりするときにどんな音楽を聴きますか?","topicReply_animali":"動物について話すなんて素敵なアイデアですね！ 🐾 イタリア語では、「cane」（犬）、「gatto」（猫）、「uccellino」（小鳥）と言います。たとえば、私は「クリセト」（ハムスター）です。あなたの好きな動物は何ですか?","topicReply_cibo":"食べ物について話しましょう！ 🍕 イタリア語では、「パーネ」（パン）、「パスタ」（パスタ）、「ジェラート」（アイスクリーム）と言います。私の好きな言葉は「セミ・ディ・ジラソーレ（ヒマワリの種）」です！あなたの好きな料理は何ですか？","topicReply_viaggi":"旅行の準備はできています！ ✈️ イタリア語では、「treno」（電車）、「aereo」（飛行機）、「valigia」（スーツケース）と言います。どこに行きたいですか？ローマ、フィレンツェ、それとも...種子でいっぱいの私の居心地の良い巣穴?","topicReply_scuola_lavoro":"学校や仕事のことについて話しましょう！ 📚 イタリア語では、「libro」（本）、「compito」（宿題）、「ufficio」（オフィス）と言います。何を勉強していますか、またはどんな仕事に就きたいですか？","topicReply_famiglia_amici":"なんて素敵な話題でしょう！ 💛 イタリア語では、「amico」（友人）、「famiglia」（家族）、「fratello」（兄弟）と言います。あなたが気にかけている人のことを教えてください。イタリア語でその人のことをどう表現しますか?"},
  "bn": {"ready":"একটি উত্তর চয়ন করুন!","correct1":"ঠিক! আমার ছোট থাবা হাততালি দিচ্ছে!","correct2":"নিখুঁত! যে অনুবাদ একটি ঘূর্ণায়মান প্রাপ্য!","correct3":"উজ্জ্বল ! এমনকি আমার বাম হুইকার মুগ্ধ হয়।","correct4":"একদম ঠিক! কান আপ, সঙ্গীত কিউ!","continue1":"চালিয়ে যান! আপনার পরবর্তী পাঠ অপেক্ষা করছে.","continue2":"অগ্রগামী ! প্রতিটি উত্তর আরেকটি ধাপ এগিয়ে।","continue3":"এখন থামবেন না—আপনি পরবর্তী চ্যালেঞ্জের জন্য প্রস্তুত!","wrong1":"না! যে উত্তর ভুল মোড় নিয়েছে. আবার চেষ্টা করুন!","wrong2":"উফ! এমনকি আমার সূর্যমুখী বীজ ভাল অনুমান.","wrong3":"যে অনুবাদ বন্ধ ঘোরা. আবার চেষ্টা করা যাক!","wrong4":"আমার ডান হুইকার একটি দ্বিতীয় মতামত জিজ্ঞাসা করা হয়.","wrong5":"বন্ধ ... সাজানোর. আমি হেঁচকি পেতে আগে আবার চেষ্টা করুন.","wrong6":"উফফফ! যে উত্তর একটি বীজ স্খলিত.","joke1":"কেন হ্যামস্টার তৃণভূমিতে একটি মই এনেছিল? উচ্চ বীজ পৌঁছানোর জন্য!","joke2":"আমি বীজের পাত্র খুলতে বললাম। এটা আমাকে ঝুলন্ত ছেড়ে!","joke3":"আমার প্রিয় খেলা বীজ দৌড়। আমি সবসময় জিতেছি, বিশেষ করে যখন আমি বোল দিয়ে শুরু করি!","eating":"ক্রাঞ্চ, একটি বীজ! 🌻","mistake":"আপনি একটি ভুল করেছেন: আপনি \"%1$s\" বেছে নিয়েছেন, কিন্তু ইতালীয় ভাষায় \"%2$s\" হল \"%3$s\"৷ সঠিক উত্তর হল \"%3$s\"।","restart":"আপনি %1$s ভুল করেছেন—৫টির বেশি! অধ্যায়টি শুরু থেকেই শুরু হয়।","errorTitle":"পর্যালোচনা করতে ভুল","errorTranslation":"ইতালীয় অনুবাদ","errorYourAnswer":"আপনার উত্তর","errorMore":"…এবং %1$s আগের ভুল","quizQuestion":"দ্রুত কুইজ! আপনি কীভাবে ইতালীয় ভাষায় \"%1$s\" বলবেন? নিচে আপনার উত্তর টাইপ করুন. আপনি একটি \"ইঙ্গিত\" চাইতে পারেন, বলুন \"এড়িয়ে যান\", বা \"ক্যুইজ বাতিল করুন\"।","quizHint":"ইঙ্গিত: উত্তরটি \"%1$s\" দিয়ে শুরু হয় এবং এতে %2$s অক্ষর রয়েছে৷ আবার চেষ্টা করুন!","quizWrong":"পুরোপুরি না, কিন্তু আপনি সঠিক পথে আছেন! উত্তরটি \"%1$s\" দিয়ে শুরু হয় এবং \"%2$s\" দিয়ে শেষ হয়... আবার চেষ্টা করুন!","quizReveal":"সঠিক উত্তর ছিল \"%1$s\" (\"%2$s\" এর জন্য)। কোন চিন্তা নেই-ভুল আমাদের মনে রাখতে সাহায্য করে! অন্য প্রশ্ন চান? বলুন \"আমাকে প্রশ্ন করুন\"।","quizCorrect":"একদম ঠিক! ইতালীয় ভাষায় \"%1$s\" হল \"%2$s\"। 🎉 অন্য প্রশ্ন চান? বলুন \"আমাকে প্রশ্ন করুন\"।","quizCancelled":"কোন সমস্যা নেই, কুইজ পজ করা হয়েছে। যখনই আপনি প্রস্তুত হন, বলুন \"আমাকে প্রশ্ন করুন\"!","wordOfDay":"নতুন শব্দ: \"%1$s\"৷ ইংরেজিতে এটি \"%2$s\"। এটি জোরে বলুন এবং একটি বাক্যে এটি ব্যবহার করার চেষ্টা করুন!","translationWithEnglish":"ইতালীয়: “%1$s” · ইংরেজি: “%2$s”। এটি জোরে বলার চেষ্টা করুন, তারপর একটি বাক্যে এটি ব্যবহার করুন!","translationSingle":"\"%1$s\" একটি ইতালীয় শব্দ। একটি বাক্যে এটি ব্যবহার করার চেষ্টা করুন!","notFoundCandidate":"আমি পাঠ এবং বইয়ের শব্দগুলির মধ্যে \"%1$s\" খুঁজে পাইনি৷ একটি সহজ শব্দ ব্যবহার করে দেখুন যেমন \"গ্যাটো\", \"অ্যাকুয়া\" বা \"গ্রাজি\", অথবা বলুন \"আমাকে একটি শব্দ শেখান\"!","notFoundEmpty":"আমি পাঠ এবং বইয়ে সেই শব্দটি খুঁজে পাইনি। একটি সহজ শব্দ ব্যবহার করে দেখুন যেমন \"গ্যাটো\", \"অ্যাকুয়া\" বা \"গ্র্যাজি\" বা \"আমাকে একটি শব্দ শেখান\" বলুন!","topicMenu":"নিশ্চিত! এখানে আমরা যে বিষয়ে কথা বলতে পারি: %1$s৷ নীচের একটি বিষয় বাছাই করুন বা এটি নিজেই টাইপ করুন!","fallback":"আমি সব কান! আমরা চলচ্চিত্র, গেমস, খেলাধুলা, সঙ্গীত এবং আরও অনেক কিছু সম্পর্কে কথা বলতে পারি, শব্দ এবং বাক্যাংশ অনুবাদ করতে পারি, একটি কুইজ খেলতে পারি বা হ্যামস্টার জোক শেয়ার করতে পারি। \"আমরা কি বিষয়ে কথা বলতে পারি?\", \"আপনি কিভাবে গাট্টো বলেন\" বা \"আমাকে প্রশ্নোত্তর\" চেষ্টা করুন।","welcome":"হ্যালো%1$s! আমি হ্যামি 🐹 আমরা ফিল্ম, গেমস, খেলাধুলা, সঙ্গীত এবং আরও অনেক কিছু সম্পর্কে চ্যাট করতে পারি, শব্দ অনুবাদ করতে পারি বা একটি কুইজ খেলতে পারি: নীচে একটি পরামর্শ বাছুন বা শুধু আমাকে লিখুন!","greeting":"হ্যালো%1$s! আমি হ্যামি, তোমার অধ্যয়নের বন্ধু। আমরা চ্যাট করতে পারি, একটি শব্দ অনুবাদ করতে পারি বা একটি কুইজ খেলতে পারি: আপনি কী দিয়ে শুরু করতে চান?","thanks":"আপনাকে স্বাগতম! আমি আপনার সাথে শিখতে উপভোগ করি। প্রতিটি নতুন শব্দ আমাদের সামান্য অগ্রগতির বয়ামে আরেকটি সূর্যমুখী বীজ।","goal":"আপনার লক্ষ্য হল: %1$s। আমার পাঠ এবং উত্তরগুলি অফলাইনে প্রস্তুত করা হয় এবং এই বিষয়গুলির মধ্যেই থাকি৷","suggestionTopics":"আমরা কি সম্পর্কে কথা বলতে পারি?","suggestionQuiz":"আমাকে প্রশ্ন করুন","suggestionWord":"আমাকে একটি শব্দ শেখান","suggestionJoke":"আমাকে একটি কৌতুক বলুন","suggestionHint":"ইঙ্গিত","suggestionSkip":"এড়িয়ে যান","suggestionCancel":"কুইজ বাতিল করুন","backToSuggestions":"↩︎ পরামর্শে ফিরে যান","placeholderAnswer":"আপনার উত্তর টাইপ করুন...","placeholderChat":"হ্যামিকে লিখুন...","statusOffline":"অফলাইন · প্রস্তুত উত্তর","statusBackendMissing":"অফলাইন · AI ব্যাকএন্ড সেট করা হয়নি","statusAiOnline":"এআই অনলাইন","noticeMissingUrl":"AI ব্যাকএন্ড URL অনুপস্থিত: আপাতত অফলাইনে উত্তর দেওয়া হচ্ছে।","noticeFailure":"দুঃখিত, আমি এই মুহূর্তে একটি উত্তর খুঁজে পাচ্ছি না. অন্য প্রশ্ন চেষ্টা করুন বা একটি পরামর্শ চয়ন করুন.","statusThinking":"হ্যামি ভাবছে...","noticeOfflineFallback":"আপাতত অফলাইনে উত্তর দেওয়া হচ্ছে।","gameNudgeTitle":"হ্যামির একটা ধারণা আছে!","gameNudgeText":"কিভাবে একটি দ্রুত মিনি খেলা সম্পর্কে? মজা করার সময় আপনার শব্দ অনুশীলন করতে দুই মিনিট!","gameNudgePlay":"এখন খেলা","gameNudgeLater":"পরে","cat_film":"চলচ্চিত্র এবং সিরিজ","cat_giochi":"গেম","cat_sport":"খেলাধুলা","cat_musica":"সঙ্গীত","cat_animali":"প্রাণী","cat_cibo":"খাদ্য","cat_viaggi":"ভ্রমণ","cat_scuola_lavoro":"স্কুল এবং কাজ","cat_famiglia_amici":"পরিবার এবং বন্ধুদের","topicLabel_film":"সিনেমা ও টিভি","topicLabel_giochi":"গেমস","topicLabel_sport":"খেলাধুলা","topicLabel_musica":"সঙ্গীত","topicLabel_animali":"প্রাণী","topicLabel_cibo":"খাদ্য","topicLabel_viaggi":"ভ্রমণ","topicLabel_scuola_lavoro":"স্কুল এবং কাজ","topicLabel_famiglia_amici":"পরিবার এবং বন্ধুদের","topicReply_film":"লাইট, ক্যামেরা, অ্যাকশন! 🎬 ইতালীয় ভাষায় আপনি বলতে পারেন \"চলচ্চিত্র\" (চলচ্চিত্র), \"অটোরে\" (অভিনেতা), \"পর্ব\" (পর্ব)। আজকাল কোন সিনেমা বা সিরিজ দেখছেন? আমি আপনাকে ইতালীয় ভাষায় বর্ণনা করতে সাহায্য করতে পারি!","topicReply_giochi":"গেম সম্পর্কে কথা বলার জন্য দুর্দান্ত ধারণা! 🎮 ইতালীয় ভাষায় আপনি বলতে পারেন \"জিওকো\" (গেম), \"জিওকেয়ার\" (খেলতে), \"ভিডিওজিওকো\" (ভিডিও গেম)। আমি এই অ্যাপে কুইজ এবং গেম খেলতেও ভালোবাসি! আপনি কি ধরনের গেম উপভোগ করেন: বোর্ড গেম, ভিডিও গেম বা খেলাধুলা?","topicReply_sport":"এত শক্তি! ⚽ ইতালীয় ভাষায় আপনি বলতে পারেন \"প্যালোন\" (বল), \"নুওটারে\" (সাঁতার কাটতে), \"স্কোয়াড্রা\" (দল)। আমি থাবা প্রসারিত করি: আপনি কোন খেলা পছন্দ করেন?","topicReply_musica":"সঙ্গীত সময়! 🎵 ইতালীয় ভাষায় আপনি বলতে পারেন \"ক্যানজোন\" (গান), \"চিতাররা\" (গিটার), \"কনসার্টো\" (কনসার্ট)। আপনি যখন অধ্যয়ন করেন বা শিথিল হন তখন আপনি কোন সঙ্গীত শোনেন?","topicReply_animali":"প্রাণীদের সম্পর্কে কথা বলার কী সুন্দর ধারণা! 🐾 ইতালীয় ভাষায় আপনি বলতে পারেন \"বেত\" (কুকুর), \"গ্যাটো\" (বিড়াল), \"উকেলিনো\" (ছোট পাখি)। আমি, উদাহরণস্বরূপ, একজন \"ক্রিসেটো\" (হ্যামস্টার)! আপনার প্রিয় প্রাণী কি?","topicReply_cibo":"খাবারের কথা বলি! 🍕 ইতালীয় ভাষায় আপনি বলতে পারেন \"প্যান\" (রুটি), \"পাস্তা\" (পাস্তা), \"জেলাটো\" (আইসক্রিম)। আমার প্রিয় শব্দগুচ্ছ হল \"সেমি ডি গিরাসোল\" (সূর্যমুখী বীজ)! আপনার প্রিয় খাবার কি?","topicReply_viaggi":"আমি একটি ট্রিপ জন্য প্রস্তুত! ✈️ ইতালীয় ভাষায় আপনি বলতে পারেন \"ট্রেনো\" (ট্রেন), \"অ্যারিও\" (বিমান), \"ভালিজিয়া\" (স্যুটকেস)। আপনি কোথায় যেতে চান: রোম, ফ্লোরেন্স বা... বীজে ভরা আমার আরামদায়ক গর্ত?","topicReply_scuola_lavoro":"স্কুল এবং কাজের কথা বলা যাক! 📚 ইতালীয় ভাষায় আপনি বলতে পারেন \"লিব্রো\" (বই), \"কম্পিটো\" (হোমওয়ার্ক), \"উফিসিও\" (অফিস)। আপনি কি পড়াশুনা করেন, বা কোন কাজ করতে চান?","topicReply_famiglia_amici":"কি একটি সুন্দর বিষয়! 💛 ইতালীয় ভাষায় আপনি বলতে পারেন “amico” (বন্ধু), “famiglia” (পরিবার), “fratello” (ভাই)। আপনার যত্নশীল কারো সম্পর্কে আমাকে বলুন: আপনি কীভাবে তাদের ইতালীয় ভাষায় বর্ণনা করবেন?"},
  "ur": {"ready":"ایک جواب منتخب کریں!","correct1":"ٹھیک ہے! میرے چھوٹے پنجے تالیاں بجا رہے ہیں!","correct2":"کامل! وہ ترجمہ ایک چکر کا مستحق ہے!","correct3":"شاندار! یہاں تک کہ میرا بائیں سرگوشی بھی متاثر ہے۔","correct4":"بالکل درست! کان اٹھاؤ، موسیقی سنو!","continue1":"جاری رکھیں! آپ کے اگلے سبق کا انتظار ہے۔","continue2":"آگے! ہر جواب ایک اور قدم آگے ہے۔","continue3":"ابھی مت روکیں—آپ اگلے چیلنج کے لیے تیار ہیں!","wrong1":"نہیں! اس جواب نے غلط موڑ لیا۔ دوبارہ کوشش کریں!","wrong2":"افوہ! یہاں تک کہ میرے سورج مکھی کے بیج نے بھی بہتر اندازہ لگایا۔","wrong3":"وہ ترجمہ بھٹک گیا۔ آئیے دوبارہ کوشش کریں!","wrong4":"میری دائیں سرگوشی دوسری رائے مانگ رہی ہے۔","wrong5":"بند کریں... طرح کی. مجھے ہچکی آنے سے پہلے دوبارہ کوشش کریں۔","wrong6":"افوہ! وہ جواب ایک بیج پر پھسل گیا۔","joke1":"ہیمسٹر گھاس کے میدان میں سیڑھی کیوں لایا؟ بیجوں کو اوپر تک پہنچنے کے لیے!","joke2":"میں نے بیج کا برتن کھولنے کو کہا۔ اس نے مجھے لٹکا دیا!","joke3":"میرا پسندیدہ کھیل سیڈ ریسنگ ہے۔ میں ہمیشہ جیتتا ہوں، خاص طور پر جب میں پیالے سے آغاز کرتا ہوں!","eating":"کرنچ، ایک بیج! 🌻","mistake":"آپ سے غلطی ہوئی: آپ نے \"%1$s\" کا انتخاب کیا، لیکن اطالوی میں \"%2$s\" ہے \"%3$s\"۔ درست جواب \"%3$s\" ہے۔","restart":"آپ نے %1$s غلطیاں کی ہیں—5 سے زیادہ! باب شروع سے شروع ہوتا ہے۔","errorTitle":"جائزہ لینے کے لیے غلطیاں","errorTranslation":"اطالوی ترجمہ","errorYourAnswer":"آپ کا جواب","errorMore":"…اور %1$s پہلے کی غلطیاں","quizQuestion":"فوری کوئز! آپ اطالوی میں \"%1$s\" کیسے کہتے ہیں؟ اپنا جواب نیچے ٹائپ کریں۔ آپ \"اشارہ\" مانگ سکتے ہیں، \"چھوڑ دیں\" یا \"کوئز منسوخ کریں\" کہہ سکتے ہیں۔","quizHint":"اشارہ: جواب \"%1$s\" سے شروع ہوتا ہے اور اس میں %2$s حروف ہیں۔ دوبارہ کوشش کریں!","quizWrong":"بالکل نہیں، لیکن آپ صحیح راستے پر ہیں! جواب \"%1$s\" سے شروع ہوتا ہے اور \"%2$s\" پر ختم ہوتا ہے... دوبارہ کوشش کریں!","quizReveal":"صحیح جواب تھا \"%1$s\" (\"%2$s\" کے لیے)۔ پریشان ہونے کی کوئی بات نہیں — غلطیاں ہمیں یاد رکھنے میں مدد کرتی ہیں! ایک اور سوال چاہتے ہیں؟ \"مجھ سے کوئز\" بولیں۔","quizCorrect":"بالکل درست! \"%1$s\" اطالوی میں \"%2$s\" ہے۔ 🎉 ایک اور سوال کرنا چاہتے ہیں؟ \"مجھ سے کوئز\" بولیں۔","quizCancelled":"کوئی مسئلہ نہیں، کوئز روک دیا گیا ہے۔ جب بھی آپ تیار ہوں، \"مجھ سے کوئز کریں\" کہیے!","wordOfDay":"نیا لفظ: \"%1$s\"۔ انگریزی میں یہ \"%2$s\" ہے۔ اسے اونچی آواز میں کہیں اور اسے ایک جملے میں استعمال کرنے کی کوشش کریں!","translationWithEnglish":"اطالوی: \"%1$s\" · انگریزی: \"%2$s\"۔ اسے بلند آواز میں کہنے کی کوشش کریں، پھر اسے ایک جملے میں استعمال کریں!","translationSingle":"\"%1$s\" ایک اطالوی لفظ ہے۔ اسے ایک جملے میں استعمال کرنے کی کوشش کریں!","notFoundCandidate":"مجھے اسباق اور کتابوں کے الفاظ میں سے \"%1$s\" نہیں مل سکا۔ ایک آسان لفظ جیسے \"gatto\"، \"acqua\" یا \"grazie\" کو آزمائیں، یا کہیں \"مجھے ایک لفظ سکھاؤ\"!","notFoundEmpty":"مجھے اسباق اور کتابوں میں وہ لفظ نہیں ملا۔ ایک آسان لفظ جیسے \"gatto\"، \"acqua\" یا \"grazie\" کو آزمائیں، یا کہیں \"مجھے ایک لفظ سکھاؤ\"!","topicMenu":"ضرور! یہ ہے جس کے بارے میں ہم بات کر سکتے ہیں: %1$s۔ ذیل میں کوئی موضوع منتخب کریں یا خود ٹائپ کریں!","fallback":"میں سب کان ہوں! ہم فلموں، کھیلوں، کھیلوں، موسیقی اور مزید کے بارے میں بات کر سکتے ہیں، الفاظ اور فقروں کا ترجمہ کر سکتے ہیں، کوئز کھیل سکتے ہیں یا ہیمسٹر لطیفہ کا اشتراک کر سکتے ہیں۔ \"ہم کس چیز کے بارے میں بات کر سکتے ہیں؟\"، \"آپ گیٹو کیسے کہتے ہیں\" یا \"مجھ سے کوئز کریں\" کو آزمائیں۔","welcome":"ہیلو%1$s! میں ہیمی ہوں 🐹 ہم فلموں، کھیلوں، کھیلوں، موسیقی اور بہت کچھ کے بارے میں بات کر سکتے ہیں، الفاظ کا ترجمہ کر سکتے ہیں یا کوئز کھیل سکتے ہیں: ذیل میں کوئی تجویز منتخب کریں یا صرف مجھے لکھیں!","greeting":"ہیلو%1$s! میں ہیمی ہوں، تمہارا مطالعہ دوست۔ ہم چیٹ کر سکتے ہیں، کسی لفظ کا ترجمہ کر سکتے ہیں یا کوئز کھیل سکتے ہیں: آپ کس چیز سے شروعات کرنا چاہیں گے؟","thanks":"آپ کا استقبال ہے! مجھے آپ کے ساتھ سیکھنے میں مزہ آتا ہے۔ ہر نیا لفظ ہماری چھوٹی پروگریس جار میں سورج مکھی کا ایک اور بیج ہے۔","goal":"آپ کا مقصد ہے: %1$s۔ میرے اسباق اور جوابات آف لائن تیار کیے جاتے ہیں اور ان عنوانات کے اندر رہتے ہیں۔","suggestionTopics":"ہم کیا بات کر سکتے ہیں؟","suggestionQuiz":"مجھ سے سوال کریں۔","suggestionWord":"مجھے ایک لفظ سکھاؤ","suggestionJoke":"ایک لطیفہ سناؤ","suggestionHint":"اشارہ","suggestionSkip":"چھوڑیں۔","suggestionCancel":"کوئز منسوخ کریں۔","backToSuggestions":"↩︎ تجاویز پر واپس جائیں۔","placeholderAnswer":"اپنا جواب ٹائپ کریں…","placeholderChat":"ہیمی کو لکھیں…","statusOffline":"آف لائن · تیار جوابات","statusBackendMissing":"آف لائن · AI بیک اینڈ سیٹ نہیں ہے۔","statusAiOnline":"AI آن لائن","noticeMissingUrl":"AI بیک اینڈ یو آر ایل غائب ہے: ابھی کے لیے آف لائن جواب دے رہا ہے۔","noticeFailure":"معذرت، مجھے ابھی کوئی جواب نہیں مل سکا۔ دوسرا سوال آزمائیں یا کوئی تجویز منتخب کریں۔","statusThinking":"حمی سوچ رہی ہے...","noticeOfflineFallback":"ابھی کے لیے آف لائن جواب دے رہا ہے۔","gameNudgeTitle":"Hammy ایک خیال ہے!","gameNudgeText":"ایک فوری منی گیم کے بارے میں کیا خیال ہے؟ مزہ کرتے ہوئے اپنے الفاظ پر عمل کرنے کے لیے دو منٹ!","gameNudgePlay":"اب کھیلیں","gameNudgeLater":"بعد میں","cat_film":"فلمیں اور سیریز","cat_giochi":"کھیل","cat_sport":"کھیل","cat_musica":"موسیقی","cat_animali":"جانور","cat_cibo":"کھانا","cat_viaggi":"سفر","cat_scuola_lavoro":"اسکول اور کام","cat_famiglia_amici":"خاندان اور دوست","topicLabel_film":"موویز اور ٹی وی","topicLabel_giochi":"گیمز","topicLabel_sport":"کھیل","topicLabel_musica":"موسیقی","topicLabel_animali":"جانور","topicLabel_cibo":"کھانا","topicLabel_viaggi":"سفر","topicLabel_scuola_lavoro":"اسکول اور کام","topicLabel_famiglia_amici":"خاندان اور دوست","topicReply_film":"لائٹس، کیمرہ، ایکشن! 🎬 اطالوی میں آپ \"فلم\" (فلم)، \"اٹور\" (اداکار)، \"ایپیسوڈیو\" (قسط) کہہ سکتے ہیں۔ آپ ان دنوں کون سی فلم یا سیریز دیکھ رہے ہیں؟ میں اسے اطالوی میں بیان کرنے میں آپ کی مدد کر سکتا ہوں!","topicReply_giochi":"گیمز کے بارے میں بات کرنے کا بہت اچھا خیال! 🎮 اطالوی میں آپ \"gioco\" (گیم)، \"giocare\" (کھیلنے کے لیے)، \"videogioco\" (ویڈیو گیم) کہہ سکتے ہیں۔ مجھے اس ایپ میں کوئز اور گیمز کھیلنا بھی پسند ہے! آپ کس قسم کے کھیلوں سے لطف اندوز ہوتے ہیں: بورڈ گیمز، ویڈیو گیمز یا کھیل؟","topicReply_sport":"اتنی توانائی! ⚽ اطالوی میں آپ کہہ سکتے ہیں \"پیلون\" (گیند)، \"نوٹارے\" (تیرنا)، \"اسکواڈرا\" (ٹیم)۔ میں پنجا پھیلاتا ہوں: آپ کو کون سا کھیل پسند ہے؟","topicReply_musica":"موسیقی کا وقت! 🎵 اطالوی میں آپ کہہ سکتے ہیں \"کینزون\" (گانا)، \"چتررا\" (گٹار)، \"کنسرٹو\" (کنسرٹ)۔ جب آپ پڑھتے ہیں یا آرام کرتے ہیں تو آپ کون سی موسیقی سنتے ہیں؟","topicReply_animali":"جانوروں کے بارے میں بات کرنے کا کتنا خوبصورت خیال ہے! 🐾 اطالوی میں آپ \"کین\" (کتا)، \"گیٹو\" (بلی)، \"uccellino\" (چھوٹا پرندہ) کہہ سکتے ہیں۔ میں، مثال کے طور پر، ایک \"کریسیٹو\" (ہیمسٹر) ہوں! آپ کا پسندیدہ جانور کون سا ہے؟","topicReply_cibo":"آئیے کھانے کے بارے میں بات کرتے ہیں! 🍕 اطالوی میں آپ \"پین\" (روٹی)، \"پاستا\" (پاستا)، \"جیلیٹو\" (آئس کریم) کہہ سکتے ہیں۔ میرا پسندیدہ جملہ ہے \"semi di girasole\" (سورج مکھی کے بیج)! آپ کی پسندیدہ ڈش کون سی ہے؟","topicReply_viaggi":"میں ایک سفر کے لیے تیار ہوں! ✈️ اطالوی میں آپ کہہ سکتے ہیں \"ٹرینو\" (ٹرین)، \"ایریو\" (ہوائی جہاز)، \"ویلیجیا\" (سوٹ کیس)۔ آپ کہاں جانا چاہیں گے: روم، فلورنس یا... بیجوں سے بھرا میرا آرام دہ بل؟","topicReply_scuola_lavoro":"چلو اسکول اور کام کے بارے میں بات کرتے ہیں! 📚 اطالوی میں آپ \"لائبرو\" (کتاب)، \"کمپیٹو\" (ہوم ​​ورک)، \"اففیو\" (آفس) کہہ سکتے ہیں۔ آپ کیا پڑھتے ہیں، یا آپ کونسی نوکری کرنا پسند کریں گے؟","topicReply_famiglia_amici":"کیا خوبصورت موضوع ہے! 💛 اطالوی میں آپ کہہ سکتے ہیں \"امیکو\" (دوست)، \"فیمگلیا\" (خاندان)، \"فریٹیلو\" (بھائی)۔ مجھے کسی ایسے شخص کے بارے میں بتائیں جس کا آپ کو خیال ہے: آپ انہیں اطالوی میں کیسے بیان کریں گے؟"},
  "id": {"ready":"Pilihlah sebuah jawaban!","correct1":"Benar! Cakar kecilku bertepuk tangan!","correct2":"Sempurna! Terjemahan itu layak untuk diubah!","correct3":"Cemerlang! Bahkan kumis kiriku pun terkesan.","correct4":"Benar sekali! Dengarkan, beri isyarat pada musiknya!","continue1":"Terus berlanjut! Pelajaran Anda berikutnya sedang menunggu.","continue2":"Maju! Setiap jawaban adalah satu langkah maju.","continue3":"Jangan berhenti sekarang—Anda siap menghadapi tantangan berikutnya!","wrong1":"Tidak! Jawaban itu mengambil arah yang salah. Coba lagi!","wrong2":"Ups! Bahkan biji bunga matahariku bisa menebak dengan lebih baik.","wrong3":"Terjemahan itu hilang. Ayo coba lagi!","wrong4":"Kumis kananku meminta pendapat kedua.","wrong5":"Tutup... semacam itu. Coba lagi sebelum saya cegukan.","wrong6":"Ups! Jawaban itu tergelincir begitu saja.","joke1":"Mengapa hamster membawa tangga ke padang rumput? Untuk mencapai benih di tempat yang tinggi!","joke2":"Saya meminta toples benih untuk dibuka. Itu membuatku tergantung!","joke3":"Olahraga favorit saya adalah balap benih. Saya selalu menang, terutama saat saya memulai dengan bowl!","eating":"Crunch, sebutir benih! 🌻","mistake":"Anda melakukan kesalahan: Anda memilih “%1$s”, tetapi “%2$s” dalam bahasa Italia adalah “%3$s”. Jawaban yang benar adalah “%3$s”.","restart":"Anda membuat %1$s kesalahan—lebih dari 5! Bab ini dimulai dari awal.","errorTitle":"Kesalahan untuk ditinjau","errorTranslation":"Terjemahan Italia","errorYourAnswer":"jawabanmu","errorMore":"…dan %1$s kesalahan sebelumnya","quizQuestion":"Kuis cepat! Bagaimana Anda mengucapkan “%1$s” dalam bahasa Italia? Ketik jawaban Anda di bawah ini. Anda dapat meminta “petunjuk”, mengatakan “lewati”, atau “batalkan kuis”.","quizHint":"Petunjuk: jawabannya dimulai dengan “%1$s” dan memiliki %2$s karakter. Coba lagi!","quizWrong":"Kurang tepat, tetapi Anda berada di jalur yang benar! Jawabannya dimulai dengan “%1$s” dan diakhiri dengan “%2$s”... Coba lagi!","quizReveal":"Jawaban yang benar adalah “%1$s” (untuk “%2$s”). Jangan khawatir—kesalahan membantu kita mengingat! Ingin pertanyaan lain? Ucapkan “kuis aku”.","quizCorrect":"Benar sekali! “%1$s” dalam bahasa Italia adalah “%2$s”. 🎉 Ingin pertanyaan lain? Ucapkan “kuis aku”.","quizCancelled":"Tidak masalah, kuis dijeda. Kapan pun Anda siap, ucapkan “kuis saya”!","wordOfDay":"Kata baru: “%1$s”. Dalam bahasa Inggris adalah “%2$s”. Ucapkan dengan lantang dan coba gunakan dalam sebuah kalimat!","translationWithEnglish":"Italia: “%1$s” · Bahasa Inggris: “%2$s”. Coba ucapkan dengan lantang, lalu gunakan dalam kalimat!","translationSingle":"“%1$s” adalah kata dalam bahasa Italia. Coba gunakan dalam sebuah kalimat!","notFoundCandidate":"Saya tidak dapat menemukan “%1$s” di antara kata-kata dalam pelajaran dan buku. Cobalah kata yang mudah seperti “gatto”, “acqua” atau “grazie”, atau ucapkan “ajari aku satu kata”!","notFoundEmpty":"Saya tidak dapat menemukan kata itu dalam pelajaran dan buku. Cobalah kata yang mudah seperti “gatto”, “acqua” atau “grazie”, atau ucapkan “ajari aku satu kata”!","topicMenu":"Tentu! Inilah yang dapat kita bicarakan: %1$s. Pilih topik di bawah atau ketik sendiri!","fallback":"Saya mendengarkan! Kita dapat berbicara tentang film, permainan, olah raga, musik dan banyak lagi, menerjemahkan kata dan frasa, bermain kuis atau berbagi lelucon tentang hamster. Coba “apa yang bisa kita bicarakan?”, “bagaimana kamu mengucapkan gatto” atau “kuis aku”.","welcome":"Halo%1$s! Saya Hammy 🐹. Kita dapat ngobrol tentang film, permainan, olah raga, musik, dan lainnya, menerjemahkan kata atau memainkan kuis: pilih saran di bawah ini atau tulis saja ke saya!","greeting":"Halo%1$s! Saya Hammy, teman belajarmu. Kita bisa ngobrol, menerjemahkan kata, atau memainkan kuis: Anda ingin memulai dengan apa?","thanks":"Terima kasih kembali! Saya senang belajar bersama Anda. Setiap kata baru adalah benih bunga matahari dalam toples kecil kemajuan kita.","goal":"Sasaran Anda adalah: %1$s. Pelajaran dan balasan saya disiapkan secara offline dan tetap sesuai dengan topik ini.","suggestionTopics":"Apa yang bisa kita bicarakan?","suggestionQuiz":"Tanyakan padaku","suggestionWord":"Ajari aku satu kata","suggestionJoke":"Ceritakan padaku sebuah lelucon","suggestionHint":"Petunjuk","suggestionSkip":"Lewati","suggestionCancel":"Batalkan kuis","backToSuggestions":"↩︎ Kembali ke saran","placeholderAnswer":"Ketik jawaban Anda…","placeholderChat":"Menulis ke Hammy…","statusOffline":"Offline · balasan siap","statusBackendMissing":"Offline · Backend AI tidak disetel","statusAiOnline":"AI daring","noticeMissingUrl":"URL backend AI tidak ada: membalas secara offline untuk saat ini.","noticeFailure":"Maaf, saya tidak dapat menemukan balasan sekarang. Coba pertanyaan lain atau pilih saran.","statusThinking":"Hammy sedang berpikir…","noticeOfflineFallback":"Membalas offline untuk saat ini.","gameNudgeTitle":"Hammy punya ide!","gameNudgeText":"Bagaimana dengan mini-game cepat? Dua menit untuk melatih kata-kata Anda sambil bersenang-senang!","gameNudgePlay":"Mainkan sekarang","gameNudgeLater":"Nanti","cat_film":"film dan serial","cat_giochi":"permainan","cat_sport":"olahraga","cat_musica":"musik","cat_animali":"binatang","cat_cibo":"makanan","cat_viaggi":"perjalanan","cat_scuola_lavoro":"sekolah dan bekerja","cat_famiglia_amici":"keluarga dan teman","topicLabel_film":"Film & TV","topicLabel_giochi":"Permainan","topicLabel_sport":"Olahraga","topicLabel_musica":"Musik","topicLabel_animali":"Hewan","topicLabel_cibo":"Makanan","topicLabel_viaggi":"Perjalanan","topicLabel_scuola_lavoro":"Sekolah & bekerja","topicLabel_famiglia_amici":"Keluarga & teman","topicReply_film":"Lampu, kamera, aksi! 🎬 Dalam bahasa Italia Anda bisa mengucapkan “film” (film), “attore” (aktor), “episodio” (episode). Film atau serial apa yang Anda tonton hari ini? Saya dapat membantu Anda menjelaskannya dalam bahasa Italia!","topicReply_giochi":"Ide bagus untuk membicarakan game! 🎮 Dalam bahasa Italia Anda bisa mengucapkan “gioco” (permainan), “giocare” (bermain), “videogioco” (video game). Saya juga suka bermain kuis dan permainan di aplikasi ini! Jenis permainan apa yang Anda sukai: permainan papan, video game, atau olahraga?","topicReply_sport":"Begitu banyak energi! ⚽ Dalam bahasa Italia Anda bisa mengucapkan “pallone” (bola), “nuotare” (berenang), “squadra” (tim). Saya melakukan peregangan kaki: olahraga apa yang Anda sukai?","topicReply_musica":"Waktunya musik! 🎵 Dalam bahasa Italia Anda bisa mengucapkan “canzone” (lagu), “chitarra” (gitar), “concerto” (konser). Musik apa yang Anda dengarkan saat belajar atau bersantai?","topicReply_animali":"Sungguh ide yang bagus untuk berbicara tentang binatang! 🐾 Dalam bahasa Italia kamu bisa mengucapkan “cane” (anjing), “gatto” (kucing), “uccellino” (burung kecil). Saya, misalnya, adalah seekor “criceto” (hamster)! Apa hewan favoritmu?","topicReply_cibo":"Mari kita bicara tentang makanan! 🍕 Dalam bahasa Italia Anda bisa mengucapkan “pane” (roti), “pasta” (pasta), “gelato” (es krim). Ungkapan favorit saya adalah “semi di girasole” (biji bunga matahari)! Apa hidangan favoritmu?","topicReply_viaggi":"Saya siap untuk perjalanan! ✈️ Dalam bahasa Italia Anda bisa mengucapkan “treno” (kereta api), “aereo” (pesawat), “valigia” (koper). Ke mana Anda ingin pergi: Roma, Florence atau... liang nyaman saya yang penuh dengan benih?","topicReply_scuola_lavoro":"Mari kita bicara tentang sekolah dan pekerjaan! 📚 Dalam bahasa Italia Anda bisa mengucapkan “libro” (buku), “compito” (pekerjaan rumah), “ufficio” (kantor). Apa yang Anda pelajari, atau pekerjaan apa yang ingin Anda lakukan?","topicReply_famiglia_amici":"Topik yang sangat bagus! 💛 Dalam bahasa Italia Anda bisa mengucapkan “amico” (teman), “famiglia” (keluarga), “fratello” (saudara laki-laki). Ceritakan tentang seseorang yang Anda sayangi: bagaimana Anda mendeskripsikannya dalam bahasa Italia?"},
  "tr": {"ready":"Bir cevap seçin!","correct1":"Sağ! Küçük patilerim alkışlıyor!","correct2":"Mükemmel! Bu çeviri bir dönüşü hak ediyor!","correct3":"Muhteşem! Sol bıyıklarım bile etkilendi.","correct4":"Kesinlikle doğru! Kulaklarınızı kaldırın, müziği açın!","continue1":"Devam etmek! Bir sonraki dersiniz sizi bekliyor.","continue2":"İleri! Her cevap ileriye doğru bir adımdır.","continue3":"Şimdi durmayın; bir sonraki mücadeleye hazırsınız!","wrong1":"Hayır! Bu cevap yanlış yola saptı. Tekrar deneyin!","wrong2":"Hata! Ayçiçeği tohumum bile daha iyi tahmin etti.","wrong3":"O çeviri uçup gitti. Tekrar deneyelim!","wrong4":"Sağ bıyıklarım ikinci bir görüş istiyor.","wrong5":"Yakın... bir nevi. Ben hıçkırık tutmadan önce tekrar dene.","wrong6":"Hata! Bu cevap bir tohumun üzerinde kaydı.","joke1":"Hamster neden çayıra bir merdiven getirdi? Yükseklerdeki tohumlara ulaşmak için!","joke2":"Tohum kavanozunun açılmasını istedim. Beni asılı bıraktı!","joke3":"En sevdiğim spor tohum yarışıdır. Her zaman kazanırım, özellikle de kaseyle başladığımda!","eating":"Crunch, bir tohum! 🌻","mistake":"Bir hata yaptınız: “%1$s” seçtiniz, ancak İtalyanca'da “%2$s” “%3$s”. Doğru cevap “%3$s”.","restart":"%1$s hata yaptınız; 5'ten fazla! Bölüm baştan başlıyor.","errorTitle":"İncelenecek hatalar","errorTranslation":"İtalyanca çeviri","errorYourAnswer":"cevabın","errorMore":"…ve %1$s önceki hatalar","quizQuestion":"Hızlı sınav! İtalyancada “%1$s” nasıl denir? Cevabınızı aşağıya yazın. Bir \"ipucu\" isteyebilir, \"atla\" diyebilir veya \"testi iptal et\" diyebilirsiniz.","quizHint":"İpucu: Cevap “%1$s” ile başlıyor ve %2$s karakterden oluşuyor. Tekrar deneyin!","quizWrong":"Tam olarak değil ama doğru yoldasın! Cevap “%1$s” ile başlıyor ve “%2$s” ile bitiyor... Tekrar deneyin!","quizReveal":"Doğru cevap “%1$s” idi (“%2$s” için). Endişeye gerek yok; hatalar hatırlamamıza yardımcı olur! Başka bir soru ister misin? \"Beni test et\" deyin.","quizCorrect":"Kesinlikle doğru! İtalyancada “%1$s” “%2$s”dir. 🎉Başka bir soru ister misin? \"Beni test et\" deyin.","quizCancelled":"Sorun değil, sınav duraklatıldı. Hazır olduğunuzda \"beni test edin\" deyin!","wordOfDay":"Yeni kelime: “%1$s”. İngilizce'de “%2$s”. Yüksek sesle söyleyin ve bir cümle içinde kullanmayı deneyin!","translationWithEnglish":"İtalyanca: “%1$s” · İngilizce: “%2$s”. Yüksek sesle söylemeyi deneyin, ardından bir cümle içinde kullanın!","translationSingle":"“%1$s” İtalyanca bir kelimedir. Bir cümle içinde kullanmayı deneyin!","notFoundCandidate":"Derslerdeki ve kitaplardaki kelimeler arasında “%1$s” kelimesini bulamadım. \"Gatto\", \"acqua\" veya \"grazie\" gibi kolay bir kelimeyi deneyin veya \"bana bir kelime öğret\" deyin!","notFoundEmpty":"Derslerde ve kitaplarda bu kelimeyi bulamadım. \"Gatto\", \"acqua\" veya \"grazie\" gibi kolay bir kelimeyi deneyin veya \"bana bir kelime öğret\" deyin!","topicMenu":"Elbette! İşte konuşabileceğimiz şeyler: %1$s. Aşağıdan bir konu seçin veya kendiniz yazın!","fallback":"Tamamen kulaklarım! Filmler, oyunlar, spor, müzik ve daha fazlası hakkında konuşabilir, kelimeleri ve cümleleri tercüme edebilir, test oynayabilir veya hamster şakası paylaşabiliriz. \"Ne hakkında konuşabiliriz?\", \"nasıl gatto dersin\" veya \"beni test et\" gibi soruları deneyin.","welcome":"Merhaba %1$s! Ben Hammy 🐹. Filmler, oyunlar, spor, müzik ve daha fazlası hakkında sohbet edebilir, kelimeleri tercüme edebilir veya test çözebiliriz: aşağıdan bir öneri seçin veya bana yazın!","greeting":"Merhaba %1$s! Ben Hammy, çalışma arkadaşın. Sohbet edebiliriz, bir kelimeyi tercüme edebiliriz veya bir test yapabiliriz: Neyle başlamak istersin?","thanks":"Rica ederim! Seninle öğrenmekten keyif alıyorum. Her yeni kelime, küçük ilerleme kavanozumuzda bir başka ayçiçeği tohumudur.","goal":"Hedefiniz: %1$s. Derslerim ve cevaplarım çevrimdışı olarak hazırlanmakta ve bu konular dahilinde kalmaktadır.","suggestionTopics":"Ne hakkında konuşabiliriz?","suggestionQuiz":"Beni test et","suggestionWord":"Bana bir kelime öğret","suggestionJoke":"Bana bir şaka söyle","suggestionHint":"İpucu","suggestionSkip":"Atla","suggestionCancel":"Testi iptal et","backToSuggestions":"↩︎ Önerilere geri dön","placeholderAnswer":"Cevabınızı yazın…","placeholderChat":"Hammy'ye yaz…","statusOffline":"Çevrimdışı · hazır yanıtlar","statusBackendMissing":"Çevrimdışı · AI arka ucu ayarlanmadı","statusAiOnline":"yapay zeka çevrimiçi","noticeMissingUrl":"AI arka uç URL'si eksik: şimdilik çevrimdışı yanıtlanıyor.","noticeFailure":"Üzgünüm, şu anda bir yanıt bulamadım. Başka bir soru deneyin veya bir öneri seçin.","statusThinking":"Hammy düşünüyor...","noticeOfflineFallback":"Şimdilik çevrimdışı yanıtlıyorum.","gameNudgeTitle":"Hammy'nin bir fikri var!","gameNudgeText":"Hızlı bir mini oyuna ne dersiniz? Eğlenirken kelime pratiği yapmak için iki dakika!","gameNudgePlay":"Şimdi oyna","gameNudgeLater":"Daha sonra","cat_film":"filmler ve diziler","cat_giochi":"oyunlar","cat_sport":"spor","cat_musica":"müzik","cat_animali":"hayvanlar","cat_cibo":"yiyecek","cat_viaggi":"seyahat","cat_scuola_lavoro":"okul ve iş","cat_famiglia_amici":"aile ve arkadaşlar","topicLabel_film":"Filmler ve TV","topicLabel_giochi":"Oyunlar","topicLabel_sport":"Spor","topicLabel_musica":"Müzik","topicLabel_animali":"Hayvanlar","topicLabel_cibo":"Gıda","topicLabel_viaggi":"Seyahat","topicLabel_scuola_lavoro":"Okul ve iş","topicLabel_famiglia_amici":"Aile ve arkadaşlar","topicReply_film":"Işıklar, kamera, aksiyon! 🎬 İtalyancada “film” (film), “attore” (aktör), “episodio” (bölüm) diyebilirsiniz. Bu aralar hangi filmi veya diziyi izliyorsunuz? İtalyanca olarak tarif etmenize yardımcı olabilirim!","topicReply_giochi":"Oyunlar hakkında konuşmak harika bir fikir! 🎮 İtalyancada “gioco” (oyun), “giocare” (oynamak), “videogioco” (video oyunu) diyebilirsiniz. Ayrıca bu uygulamadaki sınavları ve oyunları oynamayı da seviyorum! Ne tür oyunlardan hoşlanırsınız: masa oyunları, video oyunları veya spor?","topicReply_sport":"Çok fazla enerji! ⚽ İtalyancada “pallone” (top), “nuotare” (yüzmek), “squadra” (takım) diyebilirsiniz. Pençe esnemeleri yapıyorum: hangi sporu seviyorsunuz?","topicReply_musica":"Müzik zamanı! 🎵 İtalyancada “canzone” (şarkı), “chitarra” (gitar), “konçerto” (konser) diyebilirsiniz. Ders çalışırken veya dinlenirken hangi müziği dinlersiniz?","topicReply_animali":"Hayvanlar hakkında konuşmak ne güzel bir fikir! 🐾 İtalyancada “baston” (köpek), “gatto” (kedi), “uccellino” (küçük kuş) diyebilirsiniz. Mesela ben bir “criceto”yum (hamster)! En sevdiğiniz hayvan hangisi?","topicReply_cibo":"Hadi yemek hakkında konuşalım! 🍕İtalyanca'da “pane” (ekmek), “makarna” (makarna), “gelato” (dondurma) diyebilirsiniz. En sevdiğim tabir “semi di girasole” (ayçiçeği çekirdeği)! En sevdiğiniz yemek hangisi?","topicReply_viaggi":"Bir yolculuğa hazırım! ✈️İtalyanca'da “treno” (tren), “aereo” (uçak), “valigia” (valiz) diyebilirsiniz. Nereye gitmek istersin: Roma'ya mı, Floransa'ya mı, yoksa tohumlarla dolu rahat yuvama mı?","topicReply_scuola_lavoro":"Hadi okul ve iş hakkında konuşalım! 📚İtalyanca'da “libro” (kitap), “compito” (ev ödevi), “ufficio” (ofis) diyebilirsiniz. Ne okuyorsunuz veya hangi işi yapmak istiyorsunuz?","topicReply_famiglia_amici":"Ne güzel bir konu! 💛 İtalyancada “amico” (arkadaş), “famiglia” (aile), “fratello” (kardeş) diyebilirsiniz. Bana değer verdiğin birinden bahset: Onu İtalyancada nasıl tanımlarsın?"},
  "ko": {"ready":"답변을 선택하세요!","correct1":"오른쪽! 내 작은 발이 박수를 치고 있어요!","correct2":"완벽한! 그 번역은 살펴볼 가치가 있습니다!","correct3":"멋진! 왼쪽 수염도 감동이네요.","correct4":"정확히 맞아요! 귀를 기울이고 음악에 신호를 보내세요!","continue1":"계속하세요! 다음 수업이 기다리고 있습니다.","continue2":"앞으로! 모든 대답은 또 다른 진전입니다.","continue3":"지금 멈추지 마세요. 다음 도전을 위한 준비가 되었습니다!","wrong1":"아니요! 그 대답은 잘못된 방향으로 바뀌었습니다. 다시 시도해 보세요!","wrong2":"이런! 내 해바라기 씨조차도 더 나은 추측이었습니다.","wrong3":"그 번역은 방황했습니다. 다시 시도해 봅시다!","wrong4":"내 오른쪽 수염이 두 번째 의견을 구하고 있습니다.","wrong5":"닫기... 일종의. 딸꾹질이 일어나기 전에 다시 시도하세요.","wrong6":"앗! 그 대답은 씨앗에 떨어졌습니다.","joke1":"햄스터는 왜 사다리를 초원으로 가져왔나요? 높은 곳의 씨앗에 닿으려면!","joke2":"나는 씨앗 항아리를 열어달라고 요청했습니다. 그것은 나를 매달리게 만들었다!","joke3":"내가 가장 좋아하는 스포츠는 종자 경주입니다. 나는 항상 승리합니다. 특히 볼로 시작할 때 더욱 그렇습니다!","eating":"크런치, 씨앗! 🌻","mistake":"실수를 했습니다. \"%1$s\"를 선택했지만 이탈리아어로 \"%2$s\"는 \"%3$s\"입니다. 정답은 \"%3$s\"입니다.","restart":"%1$s개의 실수를 저질렀습니다. 5개 이상입니다! 장은 처음부터 다시 시작됩니다.","errorTitle":"검토 실수","errorTranslation":"이탈리아어 번역","errorYourAnswer":"당신의 대답","errorMore":"...그리고 %1$s 이전 실수","quizQuestion":"빠른 퀴즈! 이탈리아어로 \"%1$s\"을 어떻게 말하나요? 아래에 답을 입력하세요. \"힌트\"를 요청하거나 \"건너뛰기\" 또는 \"퀴즈 취소\"라고 말할 수 있습니다.","quizHint":"힌트: 답은 \"%1$s\"로 시작하고 %2$s 문자로 구성됩니다. 다시 시도해 보세요!","quizWrong":"정확하지는 않지만 올바른 방향으로 가고 있습니다! 대답은 \"%1$s\"로 시작하고 \"%2$s\"로 끝납니다... 다시 시도하세요!","quizReveal":"정답은 \"%1$s\"(\"%2$s\"에 대해)였습니다. 걱정하지 마세요. 실수는 기억하는 데 도움이 됩니다! 다른 질문을 원하시나요? \"퀴즈해줘\"라고 말하세요.","quizCorrect":"정확히 맞아요! 이탈리아어로 \"%1$s\"는 \"%2$s\"입니다. 🎉 다른 질문을 원하시나요? \"퀴즈해줘\"라고 말하세요.","quizCancelled":"문제없습니다. 퀴즈가 일시중지되었습니다. 준비가 되면 언제든지 \"퀴즈 미(quiz me)\"라고 말하세요!","wordOfDay":"새 단어: “%1$s”. 영어로는 “%2$s”입니다. 큰 소리로 말하고 문장에 사용해 보세요!","translationWithEnglish":"이탈리아어: “%1$s” · 영어: “%2$s”. 큰 소리로 말한 다음 문장에서 사용해 보세요!","translationSingle":"\"%1$s\"는 이탈리아어입니다. 문장에 사용해 보세요!","notFoundCandidate":"수업이나 책에 나오는 단어 중 \"%1$s\"를 찾을 수 없습니다. \"gatto\", \"acqua\" 또는 \"grazie\"와 같은 쉬운 단어를 사용하거나 \"한 단어 가르쳐 주세요\"라고 말해보세요!","notFoundEmpty":"나는 수업이나 책에서 그 단어를 찾을 수 없었습니다. \"gatto\", \"acqua\" 또는 \"grazie\"와 같은 쉬운 단어를 사용하거나 \"한 단어 가르쳐 주세요\"라고 말해보세요!","topicMenu":"확신하는! 우리가 이야기할 수 있는 내용은 다음과 같습니다: %1$s. 아래에서 주제를 선택하거나 직접 입력하세요!","fallback":"나는 모두 귀입니다! 영화, 게임, 스포츠, 음악 등에 관해 이야기하고, 단어와 구문을 번역하고, 퀴즈를 풀고, 햄스터 농담을 공유할 수 있습니다. “우리 무슨 얘기하면 되지?”, “가토는 어떻게 말해요?”, “퀴즈하기”를 시도해 보세요.","welcome":"안녕하세요%1$s! 저는 해미🐹입니다. 우리는 영화, 게임, 스포츠, 음악 등에 관해 이야기를 나누고, 단어를 번역하거나 퀴즈를 풀 수 있습니다. 아래에서 제안 사항을 선택하거나 저에게 편지를 보내주세요!","greeting":"안녕하세요%1$s! 저는 여러분의 공부 친구 Hammy입니다. 우리는 채팅하고, 단어를 번역하고, 퀴즈를 풀 수 있습니다. 무엇부터 시작하시겠습니까?","thanks":"천만에요! 나는 당신과 함께 배우는 것을 좋아합니다. 모든 새로운 단어는 우리의 작은 발전 항아리에 담긴 또 다른 해바라기 씨입니다.","goal":"귀하의 목표는 %1$s입니다. 내 강의와 답변은 오프라인으로 준비되며 이러한 주제를 따릅니다.","suggestionTopics":"우리는 무엇에 대해 이야기 할 수 있습니까?","suggestionQuiz":"퀴즈를 내보세요","suggestionWord":"나에게 한마디 가르쳐주세요","suggestionJoke":"농담 하나 들려줘","suggestionHint":"힌트","suggestionSkip":"건너뛰기","suggestionCancel":"퀴즈 취소","backToSuggestions":"↩︎ 제안으로 돌아가기","placeholderAnswer":"답을 입력하세요…","placeholderChat":"Hammy에게 편지를 보내세요…","statusOffline":"오프라인 · 답장 준비됨","statusBackendMissing":"오프라인 · AI 백엔드가 설정되지 않음","statusAiOnline":"AI 온라인","noticeMissingUrl":"AI 백엔드 URL이 누락되었습니다. 지금은 오프라인으로 응답 중입니다.","noticeFailure":"죄송합니다. 지금은 답장을 찾을 수 없습니다. 다른 질문을 시도하거나 제안을 선택하세요.","statusThinking":"해미는 생각하고 있어요…","noticeOfflineFallback":"지금은 오프라인으로 답장합니다.","gameNudgeTitle":"해미에게 아이디어가 있어요!","gameNudgeText":"간단한 미니게임 어때요? 즐기면서 단어 연습을 하는 2분!","gameNudgePlay":"지금 플레이","gameNudgeLater":"나중에","cat_film":"영화와 시리즈","cat_giochi":"게임","cat_sport":"스포츠","cat_musica":"음악","cat_animali":"동물","cat_cibo":"음식","cat_viaggi":"여행","cat_scuola_lavoro":"학교와 직장","cat_famiglia_amici":"가족과 친구들","topicLabel_film":"영화 및 TV","topicLabel_giochi":"게임","topicLabel_sport":"스포츠","topicLabel_musica":"음악","topicLabel_animali":"동물","topicLabel_cibo":"음식","topicLabel_viaggi":"여행","topicLabel_scuola_lavoro":"학교 및 직장","topicLabel_famiglia_amici":"가족 및 친구","topicReply_film":"조명, 카메라, 액션! 🎬 이탈리아어로 \"film\"(영화), \"attore\"(배우), \"episodio\"(에피소드)를 말할 수 있습니다. 요즘 어떤 영화나 시리즈를 보고 있나요? 이탈리아어로 설명하는 것을 도와드릴 수 있습니다!","topicReply_giochi":"게임에 대해 이야기하는 좋은 아이디어입니다! 🎮 이탈리아어에서는 \"gioco\"(게임), \"giocare\"(놀이), \"videogioco\"(비디오 게임)를 말할 수 있습니다. 나는 또한 이 앱에서 퀴즈와 게임을 하는 것을 좋아합니다! 보드 게임, 비디오 게임, 스포츠 중 어떤 종류의 게임을 즐기시나요?","topicReply_sport":"너무 많은 에너지! ⚽ 이탈리아어에서는 “pallone”(공), “nuotare”(수영하다), “squadra”(팀)라고 말할 수 있습니다. 저는 발 스트레칭을 합니다. 당신은 어떤 스포츠를 좋아하나요?","topicReply_musica":"음악 시간! 🎵 이탈리아어에서는 \"canzone\"(노래), \"chitarra\"(기타), \"concerto\"(콘서트)라고 말할 수 있습니다. 공부할 때나 휴식할 때 어떤 음악을 듣나요?","topicReply_animali":"동물에 대해 이야기하는 것은 정말 멋진 아이디어입니다! 🐾 이탈리아어에서는 “cane”(개), “gatto”(고양이), “uccellino”(작은 새)라고 말할 수 있습니다. 예를 들어 나는 \"criceto\"(햄스터)입니다! 당신이 가장 좋아하는 동물은 무엇입니까?","topicReply_cibo":"음식에 대해 이야기해보자! 🍕 이탈리아어로 '파네'(빵), '파스타'(파스타), '젤라토'(아이스크림)라고 말할 수 있습니다. 제가 가장 좋아하는 문구는 \"semi di girasole\"(해바라기 씨)입니다! 당신이 가장 좋아하는 요리는 무엇입니까?","topicReply_viaggi":"여행갈 준비가 됐어요! ✈️ 이탈리아어로 “treno”(기차), “aereo”(비행기), “valigia”(여행 가방)라고 말할 수 있습니다. 어디로 가고 싶나요? 로마, 피렌체, 아니면... 씨앗이 가득한 아늑한 굴?","topicReply_scuola_lavoro":"학교와 직장에 대해 이야기합시다! 📚 이탈리아어에서는 “libro”(책), “compito”(숙제), “ufficio”(사무실)라고 말할 수 있습니다. 어떤 공부를 하고 싶나요, 아니면 어떤 직업을 하고 싶나요?","topicReply_famiglia_amici":"정말 사랑스러운 주제입니다! 💛 이탈리아어로 “amico”(친구), “famiglia”(가족), “fratello”(형제)라고 말할 수 있습니다. 당신이 아끼는 사람에 대해 말해주세요. 이탈리아어로 어떻게 설명하시겠습니까?"},
  "vi": {"ready":"Hãy chọn một câu trả lời!","correct1":"Phải! Bàn chân nhỏ của tôi đang vỗ tay!","correct2":"Hoàn hảo! Bản dịch đó xứng đáng được chỉnh sửa!","correct3":"Xuất sắc! Ngay cả râu trái của tôi cũng rất ấn tượng.","correct4":"Hoàn toàn đúng! Hãy nhấc tai lên, theo điệu nhạc!","continue1":"Tiếp tục đi! Bài học tiếp theo của bạn đang chờ đợi.","continue2":"Trở đi! Mỗi câu trả lời là một bước tiến về phía trước.","continue3":"Đừng dừng lại ngay bây giờ—bạn đã sẵn sàng cho thử thách tiếp theo!","wrong1":"Không! Câu trả lời đó đã rẽ sai hướng. Hãy thử lại!","wrong2":"Ối! Ngay cả hạt hướng dương của tôi cũng đoán tốt hơn.","wrong3":"Bản dịch đó đã đi lang thang. Hãy thử lại!","wrong4":"Râu bên phải của tôi đang hỏi ý kiến ​​​​thứ hai.","wrong5":"Đóng... đại loại thế. Hãy thử lại trước khi tôi bị nấc.","wrong6":"Rất tiếc! Câu trả lời đó đã rơi trúng hạt giống.","joke1":"Tại sao chuột hamster lại mang thang lên đồng cỏ? Để đạt được hạt giống lên cao!","joke2":"Tôi yêu cầu mở lọ hạt giống. Nó khiến tôi bị treo cổ!","joke3":"Môn thể thao yêu thích của tôi là đua hạt giống. Tôi luôn thắng, đặc biệt là khi tôi bắt đầu bằng bát!","eating":"Crunch, một hạt giống! 🌻","mistake":"Bạn đã nhầm lẫn: bạn đã chọn “%1$s”, nhưng “%2$s” trong tiếng Ý là “%3$s”. Câu trả lời đúng là “%3$s”.","restart":"Bạn đã mắc %1$s lỗi—nhiều hơn 5 lỗi! Chương này bắt đầu lại từ đầu.","errorTitle":"Những sai lầm cần xem lại","errorTranslation":"Bản dịch tiếng Ý","errorYourAnswer":"câu trả lời của bạn","errorMore":"…và %1$s lỗi trước đó","quizQuestion":"Câu đố nhanh! Bạn nói “%1$s” bằng tiếng Ý như thế nào? Nhập câu trả lời của bạn dưới đây. Bạn có thể yêu cầu một “gợi ý”, nói “bỏ qua” hoặc “hủy bài kiểm tra”.","quizHint":"Gợi ý: câu trả lời bắt đầu bằng “%1$s” và có %2$s ký tự. Hãy thử lại!","quizWrong":"Không hẳn, nhưng bạn đang đi đúng hướng! Câu trả lời bắt đầu bằng “%1$s” và kết thúc bằng “%2$s”... Hãy thử lại!","quizReveal":"Câu trả lời đúng là “%1$s” (cho “%2$s”). Đừng lo lắng—những sai lầm giúp chúng ta ghi nhớ! Bạn muốn một câu hỏi khác? Nói “đố tôi xem”.","quizCorrect":"Hoàn toàn đúng! “%1$s” trong tiếng Ý là “%2$s”. 🎉 Bạn muốn có một câu hỏi khác? Nói “đố tôi xem”.","quizCancelled":"Không vấn đề gì, bài kiểm tra đã tạm dừng. Bất cứ khi nào bạn sẵn sàng, hãy nói \"đố tôi\"!","wordOfDay":"Từ mới: “%1$s”. Trong tiếng Anh là “%2$s”. Hãy nói to và thử sử dụng nó trong một câu!","translationWithEnglish":"Tiếng Ý: “%1$s” · Tiếng Anh: “%2$s”. Hãy thử nói to lên rồi sử dụng nó trong câu!","translationSingle":"“%1$s” là một từ tiếng Ý. Hãy thử sử dụng nó trong một câu!","notFoundCandidate":"Tôi không thể tìm thấy “%1$s” trong số các từ trong bài học và sách. Hãy thử một từ dễ dàng như “gatto”, “acqua” hoặc “grazie” hoặc nói “dạy tôi một từ”!","notFoundEmpty":"Tôi không thể tìm thấy từ đó trong các bài học và sách. Hãy thử một từ dễ dàng như “gatto”, “acqua” hoặc “grazie” hoặc nói “dạy tôi một từ”!","topicMenu":"Chắc chắn! Đây là những gì chúng ta có thể nói về: %1$s. Chọn một chủ đề bên dưới hoặc tự gõ nó!","fallback":"Tôi nghe hết rồi! Chúng ta có thể nói chuyện về phim ảnh, trò chơi, thể thao, âm nhạc, v.v., dịch các từ và cụm từ, chơi câu đố hoặc chia sẻ một trò đùa về chuột hamster. Hãy thử “chúng ta có thể nói về điều gì?”, “bạn nói gatto như thế nào” hoặc “đố hỏi tôi”.","welcome":"Xin chào%1$s! Tôi là Hammy 🐹. Chúng ta có thể trò chuyện về phim ảnh, trò chơi, thể thao, âm nhạc và hơn thế nữa, dịch từ hoặc chơi câu đố: chọn một gợi ý bên dưới hoặc chỉ viết thư cho tôi!","greeting":"Xin chào%1$s! Tôi là Hammy, bạn học của bạn. Chúng ta có thể trò chuyện, dịch một từ hoặc chơi một câu đố: bạn muốn bắt đầu với điều gì?","thanks":"Không có gì! Tôi thích học với bạn. Mỗi từ mới là một hạt hướng dương khác trong lọ tiến bộ nhỏ bé của chúng ta.","goal":"Mục tiêu của bạn là: %1$s. Các bài học và câu trả lời của tôi được chuẩn bị ngoại tuyến và nằm trong các chủ đề này.","suggestionTopics":"Chúng ta có thể nói về điều gì?","suggestionQuiz":"Đố tôi","suggestionWord":"Dạy tôi một lời","suggestionJoke":"Kể cho tôi nghe một câu chuyện cười","suggestionHint":"gợi ý","suggestionSkip":"Bỏ qua","suggestionCancel":"Hủy bài kiểm tra","backToSuggestions":"↩︎ Quay lại đề xuất","placeholderAnswer":"Nhập câu trả lời của bạn…","placeholderChat":"Viết cho Hammy…","statusOffline":"Ngoại tuyến · trả lời sẵn sàng","statusBackendMissing":"Ngoại tuyến · Chưa đặt phần phụ trợ AI","statusAiOnline":"AI trực tuyến","noticeMissingUrl":"Thiếu URL phụ trợ AI: hiện đang trả lời ngoại tuyến.","noticeFailure":"Xin lỗi, tôi không thể tìm thấy câu trả lời ngay bây giờ. Hãy thử một câu hỏi khác hoặc chọn một gợi ý.","statusThinking":"Hami đang suy nghĩ…","noticeOfflineFallback":"Trả lời ngoại tuyến bây giờ.","gameNudgeTitle":"Hammy có một ý tưởng!","gameNudgeText":"Làm thế nào về một trò chơi nhỏ nhanh chóng? Hai phút để thực hành từ ngữ của bạn trong khi vui chơi!","gameNudgePlay":"Chơi ngay","gameNudgeLater":"sau này","cat_film":"phim và loạt phim","cat_giochi":"trò chơi","cat_sport":"thể thao","cat_musica":"âm nhạc","cat_animali":"động vật","cat_cibo":"thức ăn","cat_viaggi":"du lịch","cat_scuola_lavoro":"trường học và nơi làm việc","cat_famiglia_amici":"gia đình và bạn bè","topicLabel_film":"Phim & Truyền hình","topicLabel_giochi":"Trò chơi","topicLabel_sport":"thể thao","topicLabel_musica":"Âm nhạc","topicLabel_animali":"Động vật","topicLabel_cibo":"Thức ăn","topicLabel_viaggi":"du lịch","topicLabel_scuola_lavoro":"Trường học & nơi làm việc","topicLabel_famiglia_amici":"Gia đình và bạn bè","topicReply_film":"Ánh sáng, máy ảnh, hành động! 🎬 Trong tiếng Ý bạn có thể nói “phim” (phim), “attore” (diễn viên), “episodio” (tập). Những bộ phim hoặc bộ phim nào bạn đang xem những ngày này? Tôi có thể giúp bạn mô tả nó bằng tiếng Ý!","topicReply_giochi":"Ý tưởng tuyệt vời để nói về trò chơi! 🎮 Trong tiếng Ý, bạn có thể nói “gioco” (trò chơi), “giocare” (chơi), “videogioco” (trò chơi điện tử). Tôi cũng thích chơi các câu đố và trò chơi trong ứng dụng này! Bạn thích loại trò chơi nào: trò chơi board game, trò chơi điện tử hay thể thao?","topicReply_sport":"Thật nhiều năng lượng! ⚽ Trong tiếng Ý bạn có thể nói “pallone” (bóng), “nuotare” (bơi), “squadra” (đội). Tôi tập duỗi chân: bạn yêu thích môn thể thao nào?","topicReply_musica":"Giờ âm nhạc! 🎵 Trong tiếng Ý, bạn có thể nói “canzone” (bài hát), “chitarra” (guitar), “concerto” (buổi hòa nhạc). Bạn nghe nhạc gì khi học tập hoặc thư giãn?","topicReply_animali":"Thật là một ý tưởng thú vị khi nói về động vật! 🐾 Trong tiếng Ý bạn có thể nói “cane” (con chó), “gatto” (mèo), “uccellino” (con chim nhỏ). Ví dụ: tôi là một “criceto” (hamster)! Con vật yêu thích của bạn là gì?","topicReply_cibo":"Hãy nói về thực phẩm! 🍕 Trong tiếng Ý bạn có thể nói “pane” (bánh mì), “pasta” (mì ống), “gelato” (kem). Cụm từ yêu thích của tôi là “semi di girasole” (hạt hướng dương)! Món ăn yêu thích của bạn là gì?","topicReply_viaggi":"Tôi đã sẵn sàng cho một chuyến đi! ✈️ Trong tiếng Ý bạn có thể nói “treno” (tàu hỏa), “aereo” (máy bay), “valigia” (va li). Bạn muốn đi đâu: Rome, Florence hay... cái hang ấm cúng đầy hạt giống của tôi?","topicReply_scuola_lavoro":"Hãy nói về trường học và công việc! 📚 Trong tiếng Ý, bạn có thể nói “libro” (sách), “compito” (bài tập về nhà), “ufficio” (văn phòng). Bạn đang học ngành gì, muốn làm công việc gì?","topicReply_famiglia_amici":"Thật là một chủ đề đáng yêu! 💛 Trong tiếng Ý bạn có thể nói “amico” (bạn bè), “famiglia” (gia đình), “fratello” (anh trai). Hãy kể cho tôi nghe về người mà bạn quan tâm: bạn sẽ mô tả họ bằng tiếng Ý như thế nào?"},
  "fa": {"ready":"پاسخی را انتخاب کنید!","correct1":"درسته! پنجه های کوچکم کف می زنند!","correct2":"کامل! آن ترجمه سزاوار یک چرخش است!","correct3":"درخشان! حتی سبیل چپم هم تحت تاثیر قرار گرفته است.","correct4":"دقیقا درسته! گوش ها بالا، موسیقی را انتخاب کنید!","continue1":"ادامه بده! درس بعدی شما منتظر است.","continue2":"رو به جلو! هر پاسخ یک گام دیگر به جلو است.","continue3":"اکنون متوقف نشوید - شما برای چالش بعدی آماده هستید!","wrong1":"نه! آن پاسخ مسیر اشتباه را گرفت. دوباره امتحان کنید!","wrong2":"اوه! حتی تخمه آفتابگردان من هم بهتر حدس زد.","wrong3":"آن ترجمه سرگردان شد. بیایید دوباره تلاش کنیم!","wrong4":"سبیل سمت راست من نظر دوم را می خواهد.","wrong5":"ببند... یه جورایی. قبل از اینکه دچار سکسکه شوم دوباره امتحان کنید.","wrong6":"اوف این پاسخ بر روی یک دانه لغزید.","joke1":"چرا همستر یک نردبان به علفزار آورد؟ برای رسیدن به دانه های بالا!","joke2":"از شیشه بذر خواستم باز شود. مرا معلق گذاشت!","joke3":"ورزش مورد علاقه من مسابقه بذر است. من همیشه برنده می شوم، مخصوصاً وقتی با کاسه شروع می کنم!","eating":"کرانچ، یک دانه! 🌻","mistake":"شما اشتباه کردید: «%1$s» را انتخاب کردید، اما «%2$s» در ایتالیایی «%3$s» است. پاسخ صحیح «%3$s» است.","restart":"شما %1$s اشتباه کردید—بیش از 5! فصل از ابتدا دوباره شروع می شود.","errorTitle":"اشتباهات برای بررسی","errorTranslation":"ترجمه ایتالیایی","errorYourAnswer":"پاسخ شما","errorMore":"…و %1$s اشتباهات قبلی","quizQuestion":"مسابقه سریع! چگونه به ایتالیایی می‌گویید «%1$s»؟ پاسخ خود را در زیر تایپ کنید می‌توانید یک «اشاره» بخواهید، بگویید «رد کردن» یا «لغو امتحان».","quizHint":"نکته: پاسخ با «%1$s» شروع می‌شود و %2$s نویسه دارد. دوباره امتحان کنید!","quizWrong":"نه کاملاً، اما شما در مسیر درستی هستید! پاسخ با \"%1$s\" شروع می شود و با \"%2$s\" پایان می یابد... دوباره امتحان کنید!","quizReveal":"پاسخ درست «%1$s» (برای «%2$s») بود. نگران نباشید - اشتباهات به ما کمک می کنند به یاد بیاوریم! سوال دیگری می خواهید؟ بگویید \"مسئله من\".","quizCorrect":"دقیقا درسته! «%1$s» در ایتالیایی «%2$s» است. 🎉 سوال دیگری می خواهید؟ بگویید \"مسئله من\".","quizCancelled":"مشکلی نیست، امتحان متوقف شد. هر زمان که آماده بودید، بگویید \"کوئیز من\"!","wordOfDay":"کلمه جدید: \"%1$s\". در انگلیسی \"%2$s\" است. آن را با صدای بلند بگویید و سعی کنید از آن در یک جمله استفاده کنید!","translationWithEnglish":"ایتالیایی: \"%1$s\" · انگلیسی: \"%2$s\". سعی کنید آن را با صدای بلند بگویید، سپس آن را در یک جمله استفاده کنید!","translationSingle":"«%1$s» یک کلمه ایتالیایی است. سعی کنید از آن در یک جمله استفاده کنید!","notFoundCandidate":"من نتوانستم \"%1$s\" را در بین کلمات درس ها و کتاب ها پیدا کنم. یک کلمه آسان مانند \"gatto\"، \"acqua\" یا \"grazie\" را امتحان کنید، یا بگویید \"یک کلمه به من بیاموز\"!","notFoundEmpty":"من نتوانستم آن کلمه را در درس ها و کتاب ها پیدا کنم. یک کلمه آسان مانند \"gatto\"، \"acqua\" یا \"grazie\" را امتحان کنید، یا بگویید \"یک کلمه به من بیاموز\"!","topicMenu":"مطمئنا! در اینجا چیزی است که می توانیم در مورد آن صحبت کنیم: %1$s. موضوعی را در زیر انتخاب کنید یا خودتان آن را تایپ کنید!","fallback":"من همه گوش هستم! ما می‌توانیم درباره فیلم‌ها، بازی‌ها، ورزش، موسیقی و موارد دیگر صحبت کنیم، کلمات و عبارات را ترجمه کنیم، مسابقه بازی کنیم یا یک شوخی همستری به اشتراک بگذاریم. سعی کنید «درباره چه چیزی صحبت کنیم؟»، «چگونه می گویید گاتو» یا «من را امتحان کنیم».","welcome":"سلام%1$s! من هامی هستم 🐹. ما می‌توانیم درباره فیلم‌ها، بازی‌ها، ورزش، موسیقی و موارد دیگر چت کنیم، کلمات را ترجمه کنیم یا یک مسابقه بازی کنیم: پیشنهادی را در زیر انتخاب کنید یا فقط برای من بنویسید!","greeting":"سلام%1$s! من همی هستم، رفیق مطالعه شما. ما می توانیم چت کنیم، یک کلمه را ترجمه کنیم یا یک مسابقه بازی کنیم: دوست دارید با چه چیزی شروع کنید؟","thanks":"شما خوش آمدید! من از یادگیری با شما لذت می برم. هر کلمه جدید یک دانه آفتابگردان دیگر در کوزه کوچک پیشرفت ماست.","goal":"هدف شما این است: %1$s. درس ها و پاسخ های من به صورت آفلاین آماده می شوند و در این موضوعات باقی می مانند.","suggestionTopics":"در مورد چه چیزی می توانیم صحبت کنیم؟","suggestionQuiz":"من را امتحان کن","suggestionWord":"یک کلمه به من یاد بده","suggestionJoke":"یه جوک بگو","suggestionHint":"اشاره","suggestionSkip":"پرش کنید","suggestionCancel":"لغو مسابقه","backToSuggestions":"↩︎ بازگشت به پیشنهادات","placeholderAnswer":"پاسخ خود را تایپ کنید…","placeholderChat":"برای هامی بنویس…","statusOffline":"آفلاین · پاسخ های آماده","statusBackendMissing":"آفلاین · AI backend تنظیم نشده است","statusAiOnline":"هوش مصنوعی آنلاین","noticeMissingUrl":"URL پشتیبان هوش مصنوعی وجود ندارد: در حال حاضر پاسخ آفلاین.","noticeFailure":"با عرض پوزش، من نتوانستم پاسخی در حال حاضر پیدا کنم. سوال دیگری را امتحان کنید یا پیشنهادی را انتخاب کنید.","statusThinking":"هامی داره فکر میکنه…","noticeOfflineFallback":"در حال حاضر به صورت آفلاین پاسخ داده می شود.","gameNudgeTitle":"هامی یک ایده دارد!","gameNudgeText":"یک مینی بازی سریع چطور؟ دو دقیقه برای تمرین کلمات خود در حالی که سرگرم هستید!","gameNudgePlay":"اکنون بازی کنید","gameNudgeLater":"بعدا","cat_film":"فیلم ها و سریال ها","cat_giochi":"بازی ها","cat_sport":"ورزش","cat_musica":"موسیقی","cat_animali":"حیوانات","cat_cibo":"غذا","cat_viaggi":"سفر","cat_scuola_lavoro":"مدرسه و کار","cat_famiglia_amici":"خانواده و دوستان","topicLabel_film":"فیلم و تلویزیون","topicLabel_giochi":"بازی ها","topicLabel_sport":"ورزش","topicLabel_musica":"موسیقی","topicLabel_animali":"حیوانات","topicLabel_cibo":"غذا","topicLabel_viaggi":"سفر کنید","topicLabel_scuola_lavoro":"مدرسه و کار","topicLabel_famiglia_amici":"خانواده و دوستان","topicReply_film":"نور، دوربین، اکشن! 🎬 در ایتالیایی می توانید بگویید «فیلم» (فیلم)، «آتوره» (بازیگر)، «اپیزودیو» (اپیزود). این روزها چه فیلم یا سریالی را تماشا می کنید؟ من می توانم به شما کمک کنم آن را به ایتالیایی توصیف کنید!","topicReply_giochi":"ایده خوبی برای صحبت در مورد بازی ها! 🎮 در ایتالیایی می توانید بگویید \"gioco\" (بازی)، \"giocare\" (بازی کردن)، \"videogioco\" (بازی ویدئویی). من همچنین عاشق بازی کردن آزمون ها و بازی های موجود در این برنامه هستم! از چه نوع بازی هایی لذت می برید: بازی های رومیزی، بازی های ویدیویی یا ورزش؟","topicReply_sport":"خیلی انرژی! ⚽ در ایتالیایی می توانید بگویید \"pallone\" (توپ)، \"nuotare\" (شنا کردن)، \"squadra\" (تیم). کشش پنجه انجام می دهم: چه ورزشی را دوست داری؟","topicReply_musica":"زمان موسیقی! 🎵 در ایتالیایی می توانید بگویید \"canzone\" (آهنگ)، \"chitarra\" (گیتار)، \"concerto\" (کنسرت). هنگام مطالعه یا استراحت به چه موسیقی گوش می دهید؟","topicReply_animali":"چه ایده خوبی برای صحبت در مورد حیوانات! 🐾 در ایتالیایی می توانید بگویید \"عصا\" (سگ)، \"گاتو\" (گربه)، \"uccellino\" (پرنده کوچک). من، برای مثال، یک \"criceto\" (همستر) هستم! حیوان مورد علاقه شما چیست؟","topicReply_cibo":"بیایید در مورد غذا صحبت کنیم! 🍕 در ایتالیایی می توانید بگویید “pane” (نان)، “pasta” (پاستا)، “gelato” (بستنی). عبارت مورد علاقه من \"semi di girasole\" (تخم آفتابگردان) است! غذای مورد علاقه شما چیست؟","topicReply_viaggi":"من برای سفر آماده ام! ✈️ در ایتالیایی می توانید بگویید \"treno\" (قطار)، \"aereo\" (هواپیما)، \"valigia\" (چمدان). دوست داری کجا بروی: رم، فلورانس یا... لانه دنج من پر از دانه؟","topicReply_scuola_lavoro":"بیایید در مورد مدرسه و کار صحبت کنیم! 📚 در ایتالیایی می توانید بگویید \"libro\" (کتاب)، \"compito\" (تکالیف خانه)، \"ufficio\" (دفتر). در چه رشته ای تحصیل می کنید یا دوست دارید چه شغلی انجام دهید؟","topicReply_famiglia_amici":"چه موضوع دوست داشتنی! 💛 در ایتالیایی می توانید بگویید “amico” (دوست)، “famiglia” (خانواده)، “fratello” (برادر). در مورد کسی که دوستش دارید به من بگویید: چگونه او را به ایتالیایی توصیف می کنید؟"},
  "sw": {"ready":"Chagua jibu!","correct1":"Sawa! Miguu yangu ndogo inapiga makofi!","correct2":"Kamili! Tafsiri hiyo inastahili kutupwa!","correct3":"Kipaji! Hata whisker yangu ya kushoto imevutiwa.","correct4":"Sawa kabisa! Sikia juu, sikiliza muziki!","continue1":"Endelea! Somo lako linalofuata linasubiri.","continue2":"Endelea! Kila jibu ni hatua nyingine mbele.","continue3":"Usisimame sasa— uko tayari kwa changamoto inayofuata!","wrong1":"Hapana! Jibu hilo lilichukua mkondo mbaya. Jaribu tena!","wrong2":"Lo! Hata mbegu yangu ya alizeti ilikisia vizuri zaidi.","wrong3":"Tafsiri hiyo ilipotea. Hebu tujaribu tena!","wrong4":"Wivu wangu wa kulia unauliza maoni ya pili.","wrong5":"Funga... aina ya. Jaribu tena kabla sijapata usumbufu.","wrong6":"Lo! Jibu hilo liliteleza kwenye mbegu.","joke1":"Kwa nini hamster ilileta ngazi kwenye meadow? Ili kufikia mbegu juu!","joke2":"Niliuliza chupa ya mbegu kufungua. Iliniacha kunyongwa!","joke3":"Mchezo ninaoupenda zaidi ni mbio za mbegu. Mimi hushinda kila wakati, haswa ninapoanza kwa bakuli!","eating":"Koroga, mbegu! 🌻","mistake":"Ulifanya makosa: ulichagua “%1$s”, lakini “%2$s” kwa Kiitaliano ni “%3$s”. Jibu sahihi ni “%3$s”.","restart":"Ulifanya makosa %1$s—zaidi ya 5! Sura inaanza tena tangu mwanzo.","errorTitle":"Makosa ya kukagua","errorTranslation":"Tafsiri ya Kiitaliano","errorYourAnswer":"jibu lako","errorMore":"...na makosa %1$s ya awali","quizQuestion":"Jaribio la haraka! Unasemaje \"%1$s\" kwa Kiitaliano? Andika jibu lako hapa chini. Unaweza kuuliza \"dokezo\", sema \"ruka\", au \"ghairi jaribio\".","quizHint":"Kidokezo: jibu linaanza na \"%1$s\" na lina vibambo %2$s. Jaribu tena!","quizWrong":"Sio kabisa, lakini uko kwenye njia sahihi! Jibu linaanza na “%1$s” na kuishia na “%2$s”... Jaribu tena!","quizReveal":"Jibu sahihi lilikuwa “%1$s” (kwa “%2$s”). Hakuna wasiwasi—makosa hutusaidia kukumbuka! Unataka swali lingine? Sema \"nijaribu\".","quizCorrect":"Sawa kabisa! \"%1$s\" kwa Kiitaliano ni \"%2$s\". 🎉 Je, unataka swali lingine? Sema \"nijaribu\".","quizCancelled":"Hakuna tatizo, jaribio limesitishwa. Wakati wowote uko tayari, sema \"nijaribu\"!","wordOfDay":"Neno jipya: “%1$s”. Kwa Kiingereza ni “%2$s”. Iseme kwa sauti na ujaribu kuitumia katika sentensi!","translationWithEnglish":"Kiitaliano: “%1$s” · Kiingereza: “%2$s”. Jaribu kusema kwa sauti, kisha itumie katika sentensi!","translationSingle":"\"%1$s\" ni neno la Kiitaliano. Jaribu kuitumia katika sentensi!","notFoundCandidate":"Sikuweza kupata “%1$s” kati ya maneno katika masomo na vitabu. Jaribu neno rahisi kama \"gatto\", \"acqua\" au \"grazie\", au sema \"nifundishe neno\"!","notFoundEmpty":"Sikuweza kupata neno hilo katika masomo na vitabu. Jaribu neno rahisi kama \"gatto\", \"acqua\" au \"grazie\", au sema \"nifundishe neno\"!","topicMenu":"Hakika! Haya ndiyo tunayoweza kuzungumzia: %1$s. Chagua mada hapa chini au uandike mwenyewe!","fallback":"Mimi ni masikio yote! Tunaweza kuzungumza kuhusu filamu, michezo, michezo, muziki na zaidi, kutafsiri maneno na misemo, kucheza chemsha bongo au kushiriki utani wa hamster. Jaribu \"tunaweza kuzungumza nini?\", \"unasemaje gatto\" au \"nijaribu\".","welcome":"Hujambo%1$s! Mimi ni Hammy 🐹. Tunaweza kuzungumza kuhusu filamu, michezo, michezo, muziki na zaidi, kutafsiri maneno au kucheza chemsha bongo: chagua pendekezo hapa chini au niandikie tu!","greeting":"Hujambo%1$s! Mimi ni Hammy, rafiki yako wa kusoma. Tunaweza kuzungumza, kutafsiri neno au kucheza chemsha bongo: ungependa kuanza na nini?","thanks":"Unakaribishwa! Ninafurahia kujifunza na wewe. Kila neno jipya ni mbegu nyingine ya alizeti kwenye mtungi wetu mdogo wa maendeleo.","goal":"Lengo lako ni: %1$s. Masomo na majibu yangu yanatayarishwa nje ya mtandao na yatazingatia mada hizi.","suggestionTopics":"Tunaweza kuzungumzia nini?","suggestionQuiz":"Niulize maswali","suggestionWord":"Nifundishe neno","suggestionJoke":"Niambie mzaha","suggestionHint":"Kidokezo","suggestionSkip":"Ruka","suggestionCancel":"Ghairi chemsha bongo","backToSuggestions":"↩︎ Rudi kwa mapendekezo","placeholderAnswer":"Andika jibu lako...","placeholderChat":"Mwandikie Hammy...","statusOffline":"Nje ya mtandao · majibu tayari","statusBackendMissing":"Nje ya mtandao · Mazingira ya nyuma ya AI hayajawekwa","statusAiOnline":"AI mtandaoni","noticeMissingUrl":"URL ya nyuma ya AI haipo: kujibu nje ya mtandao kwa sasa.","noticeFailure":"Samahani, sikuweza kupata jibu sasa hivi. Jaribu swali lingine au chagua pendekezo.","statusThinking":"Hammy anawaza...","noticeOfflineFallback":"Unajibu nje ya mtandao kwa sasa.","gameNudgeTitle":"Hammy ana wazo!","gameNudgeText":"Vipi kuhusu mchezo mdogo wa haraka? Dakika mbili za kufanya mazoezi ya maneno yako huku ukiburudika!","gameNudgePlay":"Cheza sasa","gameNudgeLater":"Baadaye","cat_film":"filamu na mfululizo","cat_giochi":"michezo","cat_sport":"mchezo","cat_musica":"muziki","cat_animali":"wanyama","cat_cibo":"chakula","cat_viaggi":"kusafiri","cat_scuola_lavoro":"shule na kazi","cat_famiglia_amici":"familia na marafiki","topicLabel_film":"Filamu na TV","topicLabel_giochi":"Michezo","topicLabel_sport":"Michezo","topicLabel_musica":"Muziki","topicLabel_animali":"Wanyama","topicLabel_cibo":"Chakula","topicLabel_viaggi":"Safari","topicLabel_scuola_lavoro":"Shule na kazi","topicLabel_famiglia_amici":"Familia na marafiki","topicReply_film":"Taa, kamera, hatua! 🎬 Kwa Kiitaliano unaweza kusema \"filamu\" (filamu), \"mwanasheria\" (mwigizaji), \"episodio\" (kipindi). Je, unatazama filamu au mfululizo gani siku hizi? Ninaweza kukusaidia kuielezea kwa Kiitaliano!","topicReply_giochi":"Wazo nzuri kuzungumza juu ya michezo! 🎮 Kwa Kiitaliano unaweza kusema \"gioco\" (mchezo), \"giocare\" (kucheza), \"videogioco\" (mchezo wa video). Pia napenda kucheza maswali na michezo katika programu hii! Je, unafurahia michezo ya aina gani: michezo ya bodi, michezo ya video au michezo?","topicReply_sport":"Nishati nyingi sana! ⚽ Kwa Kiitaliano unaweza kusema \"pallone\" (mpira), \"nuotare\" (kuogelea), \"squadra\" (timu). Ninafanya kunyoosha miguu: unapenda mchezo gani?","topicReply_musica":"Wakati wa muziki! 🎵 Kwa Kiitaliano unaweza kusema \"canzone\" (wimbo), \"chitarra\" (gitaa), \"concerto\" (tamasha). Je, unasikiliza muziki gani unaposoma au kupumzika?","topicReply_animali":"Ni wazo zuri kama nini kuzungumza juu ya wanyama! 🐾 Kwa Kiitaliano unaweza kusema \"miwa\" (mbwa), \"gatto\" (paka), \"uccellino\" (ndege mdogo). Mimi, kwa mfano, ni \"criceto\" (hamster)! Je, ni mnyama gani unayempenda zaidi?","topicReply_cibo":"Wacha tuzungumze juu ya chakula! 🍕 Kwa Kiitaliano unaweza kusema \"pane\" (mkate), \"pasta\" (pasta), \"gelato\" (aiskrimu). Maneno ninayopenda zaidi ni \"semi di girasole\" (mbegu za alizeti)! Ni sahani gani unayopenda zaidi?","topicReply_viaggi":"Niko tayari kwa safari! ✈️ Kwa Kiitaliano unaweza kusema \"treno\" (treni), \"aereo\" (ndege), \"valigia\" (suitcase). Ungependa kwenda wapi: Roma, Florence au... shimo langu laini lililojaa mbegu?","topicReply_scuola_lavoro":"Wacha tuzungumze juu ya shule na kazi! 📚 Kwa Kiitaliano unaweza kusema \"libro\" (kitabu), \"compito\" (kazi ya nyumbani), \"ufficio\" (ofisi). Unasoma nini, au ungependa kufanya kazi gani?","topicReply_famiglia_amici":"Ni mada nzuri kama nini! 💛 Kwa Kiitaliano unaweza kusema \"amico\" (rafiki), \"famiglia\" (familia), \"fratello\" (kaka). Niambie kuhusu mtu unayejali: unawezaje kumfafanua kwa Kiitaliano?"},
  "tl": {"ready":"Pumili ng sagot!","correct1":"Tama! Pumapalakpak ang maliliit kong paa!","correct2":"Perpekto! Ang pagsasaling iyon ay karapat-dapat sa pag-ikot!","correct3":"Napakatalino! Pati ang kaliwang balbas ko ay humanga.","correct4":"Tamang tama! Taas tainga, i-cue ang musika!","continue1":"Ituloy mo! Ang iyong susunod na aralin ay naghihintay.","continue2":"Pasulong! Ang bawat sagot ay isa pang hakbang pasulong.","continue3":"Huwag tumigil ngayon—handa ka na para sa susunod na hamon!","wrong1":"Hindi! Nagkamali ang sagot na iyon. Subukan muli!","wrong2":"Oops! Kahit na ang sunflower seed ko ay mas nahulaan.","wrong3":"Nawala ang pagsasaling iyon. Subukan natin muli!","wrong4":"Ang kanang whisker ko ay humihingi ng pangalawang opinyon.","wrong5":"Close... medyo. Subukan muli bago ako makakuha ng hiccups.","wrong6":"Oops! Nadulas sa isang buto ang sagot na iyon.","joke1":"Bakit nagdala ng hagdan ang hamster sa parang? Upang maabot ang mga buto sa taas!","joke2":"Hiniling ko na buksan ang banga ng binhi. Iniwan akong nakabitin!","joke3":"Ang paborito kong isport ay karera ng binhi. Lagi akong panalo, lalo na kapag nagsisimula ako sa bowl!","eating":"Crunch, isang buto! 🌻","mistake":"Nagkamali ka: pinili mo ang “%1$s”, ngunit ang “%2$s” sa Italian ay “%3$s”. Ang tamang sagot ay “%3$s”.","restart":"Nakagawa ka ng %1$s na mga pagkakamali—higit sa 5! Ang kabanata ay magsisimula muli sa simula.","errorTitle":"Mga pagkakamali sa pagsusuri","errorTranslation":"pagsasalin ng Italyano","errorYourAnswer":"ang sagot mo","errorMore":"…at %1$s mga naunang pagkakamali","quizQuestion":"Mabilis na pagsusulit! Paano mo sasabihin ang “%1$s” sa Italyano? I-type ang iyong sagot sa ibaba. Maaari kang humingi ng \"pahiwatig\", sabihin ang \"laktawan\", o \"kanselahin ang pagsusulit\".","quizHint":"Hint: ang sagot ay nagsisimula sa “%1$s” at may %2$s na character. Subukan muli!","quizWrong":"Hindi pa, ngunit nasa tamang landas ka! Ang sagot ay nagsisimula sa “%1$s” at nagtatapos sa “%2$s”... Subukang muli!","quizReveal":"Ang tamang sagot ay “%1$s” (para sa “%2$s”). Huwag mag-alala—nakakatulong sa amin ang mga pagkakamali na matandaan! Gusto ng isa pang tanong? Sabihin ang \"quiz me\".","quizCorrect":"Tamang tama! Ang “%1$s” sa Italian ay “%2$s”. 🎉 Gusto mo ng isa pang tanong? Sabihin ang \"quiz me\".","quizCancelled":"Walang problema, naka-pause ang pagsusulit. Sa tuwing handa ka na, sabihin ang “quiz me”!","wordOfDay":"Bagong salita: “%1$s”. Sa English ito ay “%2$s”. Sabihin ito nang malakas at subukang gamitin ito sa isang pangungusap!","translationWithEnglish":"Italyano: “%1$s” · Ingles: “%2$s”. Subukang sabihin ito nang malakas, pagkatapos ay gamitin ito sa isang pangungusap!","translationSingle":"Ang \"%1$s\" ay isang salitang Italyano. Subukan mong gamitin ito sa isang pangungusap!","notFoundCandidate":"Hindi ko mahanap ang “%1$s” sa mga salita sa mga aralin at aklat. Subukan ang isang madaling salita tulad ng \"gatto\", \"acqua\" o \"grazie\", o sabihin ang \"turuan mo ako ng isang salita\"!","notFoundEmpty":"Hindi ko mahanap ang salitang iyon sa mga aralin at libro. Subukan ang isang madaling salita tulad ng \"gatto\", \"acqua\" o \"grazie\", o sabihin ang \"turuan mo ako ng isang salita\"!","topicMenu":"Oo naman! Narito ang maaari nating pag-usapan: %1$s. Pumili ng paksa sa ibaba o i-type mo ito!","fallback":"Todo tenga ako! Maaari tayong mag-usap tungkol sa mga pelikula, laro, sport, musika at higit pa, magsalin ng mga salita at parirala, maglaro ng pagsusulit o magbahagi ng hamster joke. Subukan ang \"ano ang pag-uusapan natin?\", \"paano mo sasabihin ang gatto\" o \"quiz me\".","welcome":"Hello%1$s! Ako si Hammy 🐹. Maaari tayong mag-chat tungkol sa mga pelikula, laro, sport, musika at higit pa, magsalin ng mga salita o maglaro ng pagsusulit: pumili ng mungkahi sa ibaba o sumulat lang sa akin!","greeting":"Hello%1$s! Ako si Hammy, iyong study buddy. Maaari tayong mag-chat, magsalin ng salita o maglaro ng pagsusulit: ano ang gusto mong simulan?","thanks":"Bahala ka! Nasisiyahan akong matuto kasama ka. Ang bawat bagong salita ay isa pang sunflower seed sa aming maliit na progress jar.","goal":"Ang iyong layunin ay: %1$s. Ang aking mga aralin at tugon ay inihanda offline at nananatili sa loob ng mga paksang ito.","suggestionTopics":"Ano ang maaari nating pag-usapan?","suggestionQuiz":"Pagsusulit sa akin","suggestionWord":"Turuan mo ako ng salita","suggestionJoke":"Sabihin mo sa akin ng isang biro","suggestionHint":"Pahiwatig","suggestionSkip":"Laktawan","suggestionCancel":"Kanselahin ang pagsusulit","backToSuggestions":"↩︎ Bumalik sa mga mungkahi","placeholderAnswer":"I-type ang iyong sagot…","placeholderChat":"Sumulat kay Hammy...","statusOffline":"Offline · handa na mga tugon","statusBackendMissing":"Offline · Hindi nakatakda ang backend ng AI","statusAiOnline":"AI online","noticeMissingUrl":"Ang AI backend URL ay nawawala: tumutugon offline sa ngayon.","noticeFailure":"Paumanhin, wala akong mahanap na tugon ngayon lang. Subukan ang isa pang tanong o pumili ng mungkahi.","statusThinking":"Nag-iisip si Hammy...","noticeOfflineFallback":"Tumutugon offline sa ngayon.","gameNudgeTitle":"May ideya si Hammy!","gameNudgeText":"Paano ang tungkol sa isang mabilis na mini-game? Dalawang minuto para sanayin ang iyong mga salita habang nagsasaya!","gameNudgePlay":"Maglaro ngayon","gameNudgeLater":"Mamaya","cat_film":"mga pelikula at serye","cat_giochi":"mga laro","cat_sport":"palakasan","cat_musica":"musika","cat_animali":"hayop","cat_cibo":"pagkain","cat_viaggi":"paglalakbay","cat_scuola_lavoro":"paaralan at trabaho","cat_famiglia_amici":"pamilya at mga kaibigan","topicLabel_film":"Mga pelikula at TV","topicLabel_giochi":"Mga laro","topicLabel_sport":"Palakasan","topicLabel_musica":"Musika","topicLabel_animali":"Mga hayop","topicLabel_cibo":"Pagkain","topicLabel_viaggi":"Paglalakbay","topicLabel_scuola_lavoro":"Paaralan at trabaho","topicLabel_famiglia_amici":"Pamilya at kaibigan","topicReply_film":"Mga ilaw, camera, aksyon! 🎬 Sa Italian maaari mong sabihin ang \"pelikula\" (pelikula), \"attore\" (artista), \"episodio\" (episode). Anong pelikula o serye ang pinapanood mo ngayon? Matutulungan kitang ilarawan ito sa Italyano!","topicReply_giochi":"Magandang ideya na pag-usapan ang tungkol sa mga laro! 🎮 Sa Italian maaari mong sabihin ang “gioco” (laro), “giocare” (to play), “videogioco” (video game). Mahilig din akong maglaro ng mga pagsusulit at mga laro sa app na ito! Anong uri ng mga laro ang gusto mo: mga board game, video game o sports?","topicReply_sport":"Sobrang lakas! ⚽ Sa Italian maaari mong sabihin ang “pallone” (bola), “nuotare” (to swim), “squadra” (team). I do paw stretches: anong sport ang gusto mo?","topicReply_musica":"Oras ng musika! 🎵 Sa Italian maaari mong sabihin ang “canzone” (kanta), “chitarra” (gitara), “concerto” (concert). Anong musika ang pinapakinggan mo kapag nag-aaral ka o nagpapahinga?","topicReply_animali":"Napakagandang ideya na pag-usapan ang tungkol sa mga hayop! 🐾 Sa Italyano, maaari mong sabihin ang “cane” (aso), “gatto” (cat), “uccellino” (little bird). Ako, halimbawa, ay isang \"criceto\" (hamster)! Ano ang paborito mong hayop?","topicReply_cibo":"Pag-usapan natin ang tungkol sa pagkain! 🍕 Sa Italian maaari mong sabihin ang “pane” (tinapay), “pasta” (pasta), “gelato” (ice cream). Ang paborito kong parirala ay \"semi di girasole\" (sunflower seeds)! Ano ang paborito mong ulam?","topicReply_viaggi":"Handa na ako para sa isang paglalakbay! ✈️ Sa Italian maaari mong sabihin ang “treno” (tren), “aereo” (eroplano), “valigia” ( maleta). Saan mo gustong pumunta: Rome, Florence o... ang maaliwalas kong lungga na puno ng mga buto?","topicReply_scuola_lavoro":"Pag-usapan natin ang tungkol sa paaralan at trabaho! 📚 Sa Italian maaari mong sabihin ang “libro” (libro), “compito” (homework), “ufficio” (opisina). Ano ang iyong pinag-aaralan, o anong trabaho ang gusto mong gawin?","topicReply_famiglia_amici":"Napakagandang paksa! 💛 Sa Italyano maaari mong sabihin ang \"amico\" (kaibigan), \"famiglia\" (pamilya), \"fratello\" (kapatid na lalaki). Sabihin sa akin ang tungkol sa isang taong pinapahalagahan mo: paano mo sila ilalarawan sa Italyano?"},
  "ms": {"ready":"Pilih jawapan!","correct1":"Betul! Cakar kecil saya bertepuk tangan!","correct2":"Sempurna! Terjemahan itu patut diputar!","correct3":"Cemerlang! Malah misai kiri saya kagum.","correct4":"Betul sekali! Angkat telinga, isyarat muzik!","continue1":"Teruskan! Pelajaran anda yang seterusnya sedang menunggu.","continue2":"Seterusnya! Setiap jawapan adalah satu lagi langkah ke hadapan.","continue3":"Jangan berhenti sekarang—anda sudah bersedia untuk cabaran seterusnya!","wrong1":"Tidak! Jawapan itu mengambil giliran yang salah. Cuba lagi!","wrong2":"Aduh! Malah biji bunga matahari saya meneka dengan lebih baik.","wrong3":"Terjemahan itu meleset. Jom cuba lagi!","wrong4":"Misai kanan saya meminta pendapat kedua.","wrong5":"Tutup... macam-macam. Cuba lagi sebelum saya cegukan.","wrong6":"Alamak! Jawapan itu tergelincir pada biji.","joke1":"Mengapa hamster membawa tangga ke padang rumput? Untuk mencapai benih yang tinggi!","joke2":"Saya meminta balang benih dibuka. Ia membuat saya tergantung!","joke3":"Sukan kegemaran saya ialah lumba benih. Saya sentiasa menang, terutamanya apabila saya bermula dengan mangkuk!","eating":"Crunch, sebiji! 🌻","mistake":"Anda telah membuat kesilapan: anda memilih “%1$s”, tetapi “%2$s” dalam bahasa Itali ialah “%3$s”. Jawapan yang betul ialah “%3$s”.","restart":"Anda membuat %1$s kesilapan—lebih daripada 5! Bab ini bermula semula dari awal.","errorTitle":"Kesilapan untuk menyemak","errorTranslation":"terjemahan Itali","errorYourAnswer":"jawapan anda","errorMore":"…dan %1$s kesilapan terdahulu","quizQuestion":"Kuiz cepat! Bagaimanakah anda menyebut “%1$s” dalam bahasa Itali? Taip jawapan anda di bawah. Anda boleh meminta \"petunjuk\", sebut \"langkau\" atau \"batalkan kuiz\".","quizHint":"Petunjuk: jawapan bermula dengan “%1$s” dan mempunyai %2$s aksara. Cuba lagi!","quizWrong":"Tidak cukup, tetapi anda berada di landasan yang betul! Jawapannya bermula dengan “%1$s” dan berakhir dengan “%2$s”... Cuba lagi!","quizReveal":"Jawapan yang betul ialah \"%1$s\" (untuk \"%2$s\"). Jangan risau—kesilapan membantu kami mengingati! Nak soalan lain? Katakan \"kuiz saya\".","quizCorrect":"Betul sekali! “%1$s” dalam bahasa Itali ialah “%2$s”. 🎉 Nak soalan lain? Katakan \"kuiz saya\".","quizCancelled":"Tiada masalah, kuiz dijeda. Apabila anda sudah bersedia, sebut \"kuiz saya\"!","wordOfDay":"Perkataan baharu: “%1$s”. Dalam bahasa Inggeris ialah “%2$s”. Sebut dengan kuat dan cuba gunakan dalam ayat!","translationWithEnglish":"Bahasa Itali: “%1$s” · Bahasa Inggeris: “%2$s”. Cuba sebut dengan kuat, kemudian gunakan dalam ayat!","translationSingle":"“%1$s” ialah perkataan Itali. Cuba gunakannya dalam ayat!","notFoundCandidate":"Saya tidak menemui “%1$s” antara perkataan dalam pelajaran dan buku. Cuba perkataan mudah seperti \"gatto\", \"acqua\" atau \"grazie\", atau sebut \"ajar saya perkataan\"!","notFoundEmpty":"Saya tidak dapat mencari perkataan itu dalam pelajaran dan buku. Cuba perkataan mudah seperti \"gatto\", \"acqua\" atau \"grazie\", atau sebut \"ajar saya perkataan\"!","topicMenu":"Pasti! Inilah yang boleh kita bincangkan: %1$s. Pilih topik di bawah atau taip sendiri!","fallback":"Saya semua telinga! Kita boleh bercakap tentang filem, permainan, sukan, muzik dan banyak lagi, menterjemah perkataan dan frasa, bermain kuiz atau berkongsi jenaka hamster. Cuba \"apa yang boleh kita bincangkan?\", \"bagaimana anda katakan gatto\" atau \"kuiz saya\".","welcome":"Hello%1$s! Saya Hammy 🐹. Kita boleh bersembang tentang filem, permainan, sukan, muzik dan banyak lagi, menterjemah perkataan atau bermain kuiz: pilih cadangan di bawah atau tulis sahaja kepada saya!","greeting":"Hello%1$s! Saya Hammy, kawan belajar awak. Kami boleh bersembang, menterjemah perkataan atau bermain kuiz: apa yang anda ingin mulakan?","thanks":"anda dialu-alukan! Saya seronok belajar dengan awak. Setiap perkataan baharu ialah satu lagi biji bunga matahari dalam balang kemajuan kecil kami.","goal":"Matlamat anda ialah: %1$s. Pelajaran dan balasan saya disediakan di luar talian dan kekal dalam topik ini.","suggestionTopics":"Apa yang boleh kita bincangkan?","suggestionQuiz":"Kuiz saya","suggestionWord":"Ajar saya satu perkataan","suggestionJoke":"Beritahu saya jenaka","suggestionHint":"Petunjuk","suggestionSkip":"Langkau","suggestionCancel":"Batalkan kuiz","backToSuggestions":"↩︎ Kembali kepada cadangan","placeholderAnswer":"Taip jawapan anda…","placeholderChat":"Tulis kepada Hammy…","statusOffline":"Luar talian · balasan sedia","statusBackendMissing":"Luar talian · Bahagian belakang AI tidak ditetapkan","statusAiOnline":"AI dalam talian","noticeMissingUrl":"URL belakang AI tiada: membalas di luar talian buat masa ini.","noticeFailure":"Maaf, saya tidak dapat mencari balasan sebentar tadi. Cuba soalan lain atau pilih cadangan.","statusThinking":"Hammy sedang berfikir…","noticeOfflineFallback":"Membalas di luar talian buat masa ini.","gameNudgeTitle":"Hammy ada idea!","gameNudgeText":"Bagaimana pula dengan permainan mini yang pantas? Dua minit untuk mengamalkan kata-kata anda sambil berseronok!","gameNudgePlay":"Main sekarang","gameNudgeLater":"Nanti","cat_film":"filem dan siri","cat_giochi":"permainan","cat_sport":"sukan","cat_musica":"muzik","cat_animali":"haiwan","cat_cibo":"makanan","cat_viaggi":"melancong","cat_scuola_lavoro":"sekolah dan kerja","cat_famiglia_amici":"keluarga dan rakan-rakan","topicLabel_film":"Filem & TV","topicLabel_giochi":"Permainan","topicLabel_sport":"Sukan","topicLabel_musica":"Muzik","topicLabel_animali":"Haiwan","topicLabel_cibo":"Makanan","topicLabel_viaggi":"Perjalanan","topicLabel_scuola_lavoro":"Sekolah & kerja","topicLabel_famiglia_amici":"Keluarga & kawan","topicReply_film":"Lampu, kamera, aksi! 🎬 Dalam bahasa Itali anda boleh menyebut “filem” (filem), “attore” (pelakon), “episodio” (episode). Filem atau siri apa yang anda tonton hari ini? Saya boleh membantu anda menerangkannya dalam bahasa Itali!","topicReply_giochi":"Idea yang bagus untuk bercakap tentang permainan! 🎮 Dalam bahasa Itali anda boleh menyebut “gioco” (permainan), “giocare” (untuk bermain), “videogioco” (permainan video). Saya juga suka bermain kuiz dan permainan dalam aplikasi ini! Apakah jenis permainan yang anda gemari: permainan papan, permainan video atau sukan?","topicReply_sport":"Banyak tenaga! ⚽ Dalam bahasa Itali anda boleh menyebut “pallone” (bola), “nuotare” (untuk berenang), “skuadra” (pasukan). Saya melakukan regangan kaki: sukan apa yang anda suka?","topicReply_musica":"Masa muzik! 🎵 Dalam bahasa Itali anda boleh menyebut “canzone” (lagu), “chitarra” (gitar), “konserto” (konsert). Apakah muzik yang anda dengar semasa belajar atau berehat?","topicReply_animali":"Idea yang bagus untuk bercakap tentang haiwan! 🐾 Dalam bahasa Itali anda boleh menyebut \"tongkat\" (anjing), \"gatto\" (kucing), \"uccellino\" (burung kecil). Saya, sebagai contoh, adalah \"criceto\" (hamster)! Apakah haiwan kegemaran anda?","topicReply_cibo":"Mari kita bercakap tentang makanan! 🍕 Dalam bahasa Itali anda boleh menyebut “pane” (roti), “pasta” (pasta), “gelato” (ais krim). Frasa kegemaran saya ialah \"semi di girasole\" (biji bunga matahari)! Apakah hidangan kegemaran anda?","topicReply_viaggi":"Saya bersedia untuk perjalanan! ✈️ Dalam bahasa Itali anda boleh menyebut “treno” (kereta api), “aereo” (pesawat), “valigia” (beg pakaian). Ke mana anda ingin pergi: Rom, Florence atau... liang saya yang selesa penuh dengan biji?","topicReply_scuola_lavoro":"Mari kita bercakap tentang sekolah dan kerja! 📚 Dalam bahasa Itali anda boleh menyebut “libro” (buku), “compito” (kerja rumah), “ufficio” (pejabat). Apa yang anda belajar, atau pekerjaan apa yang anda ingin lakukan?","topicReply_famiglia_amici":"Topik yang menarik! 💛 Dalam bahasa Itali anda boleh menyebut \"amico\" (kawan), \"famiglia\" (keluarga), \"fratello\" (saudara lelaki). Beritahu saya tentang seseorang yang anda sayangi: bagaimana anda menerangkannya dalam bahasa Itali?"},
  "ta": {"ready":"பதிலைத் தேர்ந்தெடுங்கள்!","correct1":"சரி! என் சிறிய பாதங்கள் கைதட்டுகின்றன!","correct2":"சரியானது! அந்த மொழிபெயர்ப்பு ஒரு திருப்பத்திற்கு தகுதியானது!","correct3":"புத்திசாலித்தனம்! என் இடது விஸ்கர் கூட ஈர்க்கப்பட்டது.","correct4":"சரியாக! காதுகளை உயர்த்துங்கள், இசையைக் கேளுங்கள்!","continue1":"தொடருங்கள்! உங்கள் அடுத்த பாடம் காத்திருக்கிறது.","continue2":"முன்னோக்கி! ஒவ்வொரு பதிலும் மற்றொரு படி முன்னேறும்.","continue3":"இப்போது நிறுத்த வேண்டாம் - அடுத்த சவாலுக்கு நீங்கள் தயாராக உள்ளீர்கள்!","wrong1":"இல்லை! அந்த பதில் தவறான திருப்பத்தை எடுத்தது. மீண்டும் முயற்சிக்கவும்!","wrong2":"அச்சச்சோ! என் சூரியகாந்தி விதை கூட நன்றாக யூகித்தது.","wrong3":"அந்த மொழிபெயர்ப்பு அலைந்து திரிந்தது. மீண்டும் முயற்சிப்போம்!","wrong4":"எனது வலது விஸ்கர் இரண்டாவது கருத்தைக் கேட்கிறது.","wrong5":"மூடு... ஒருவகை. எனக்கு விக்கல் வரும் முன் மீண்டும் முயற்சிக்கவும்.","wrong6":"அச்சச்சோ! அந்த பதில் ஒரு விதையில் விழுந்தது.","joke1":"வெள்ளெலி ஏன் புல்வெளிக்கு ஏணியைக் கொண்டு வந்தது? விதைகளை உயரமாக அடைய!","joke2":"விதைக் குடுவையைத் திறக்கச் சொன்னேன். அது என்னை தொங்க விட்டுவிட்டது!","joke3":"எனக்கு பிடித்த விளையாட்டு விதை பந்தயம். நான் எப்போதும் வெற்றி பெறுகிறேன், குறிப்பாக நான் கிண்ணத்தில் தொடங்கும் போது!","eating":"முறுக்கு, ஒரு விதை! 🌻","mistake":"நீங்கள் தவறு செய்துவிட்டீர்கள்: \"%1$s\" என்பதைத் தேர்ந்தெடுத்தீர்கள், ஆனால் இத்தாலிய மொழியில் \"%2$s\" என்பது \"%3$s\" ஆகும். சரியான பதில் “%3$s”.","restart":"நீங்கள் %1$s தவறுகளைச் செய்துள்ளீர்கள்—5க்கும் மேற்பட்டவை! அத்தியாயம் ஆரம்பத்தில் இருந்து தொடங்குகிறது.","errorTitle":"மதிப்பாய்வு செய்ய வேண்டிய தவறுகள்","errorTranslation":"இத்தாலிய மொழிபெயர்ப்பு","errorYourAnswer":"உங்கள் பதில்","errorMore":"…மற்றும் %1$s முந்தைய தவறுகள்","quizQuestion":"விரைவு வினாடி வினா! இத்தாலிய மொழியில் \"%1$s\" என்று எப்படிச் சொல்வது? உங்கள் பதிலை கீழே உள்ளிடவும். நீங்கள் \"குறிப்பை\" கேட்கலாம், \"தவிர்\" அல்லது \"வினாடி வினாவை ரத்துசெய்\" என்று கூறலாம்.","quizHint":"குறிப்பு: பதில் \"%1$s\" என்று தொடங்குகிறது மற்றும் %2$s எழுத்துக்களைக் கொண்டுள்ளது. மீண்டும் முயற்சிக்கவும்!","quizWrong":"சரியாக இல்லை, ஆனால் நீங்கள் சரியான பாதையில் செல்கிறீர்கள்! பதில் “%1$s” என்று தொடங்கி “%2$s” என்று முடிவடைகிறது... மீண்டும் முயற்சிக்கவும்!","quizReveal":"சரியான பதில் “%1$s” (“%2$s”க்கு). கவலைப்பட வேண்டாம் - தவறுகள் நமக்கு நினைவில் வைக்க உதவும்! இன்னொரு கேள்வி வேண்டுமா? \"என்னை வினாடி\" என்று சொல்லுங்கள்.","quizCorrect":"சரியாக! இத்தாலிய மொழியில் \"%1$s\" என்பது \"%2$s\" ஆகும். 🎉 இன்னொரு கேள்வி வேண்டுமா? \"என்னை வினாடி\" என்று சொல்லுங்கள்.","quizCancelled":"பரவாயில்லை, வினாடி வினா இடைநிறுத்தப்பட்டது. நீங்கள் தயாராக இருக்கும்போதெல்லாம், \"என்னை வினாடி வினா\" என்று சொல்லுங்கள்!","wordOfDay":"புதிய சொல்: “%1$s”. ஆங்கிலத்தில் அது “%2$s”. அதை உரக்கச் சொல்லி, வாக்கியத்தில் பயன்படுத்த முயற்சிக்கவும்!","translationWithEnglish":"இத்தாலியன்: “%1$s” · ஆங்கிலம்: “%2$s”. சத்தமாகச் சொல்ல முயற்சிக்கவும், பின்னர் அதை ஒரு வாக்கியத்தில் பயன்படுத்தவும்!","translationSingle":"“%1$s” என்பது இத்தாலிய வார்த்தை. ஒரு வாக்கியத்தில் பயன்படுத்த முயற்சிக்கவும்!","notFoundCandidate":"பாடங்கள் மற்றும் புத்தகங்களில் உள்ள வார்த்தைகளில் “%1$s” ஐக் கண்டுபிடிக்க முடியவில்லை. \"gatto\", \"acqua\" அல்லது \"grazie\" போன்ற எளிதான வார்த்தையை முயற்சிக்கவும் அல்லது \"எனக்கு ஒரு வார்த்தை கற்றுக்கொடுங்கள்\" என்று சொல்லவும்!","notFoundEmpty":"பாடங்கள் மற்றும் புத்தகங்களில் அந்த வார்த்தையை என்னால் கண்டுபிடிக்க முடியவில்லை. \"gatto\", \"acqua\" அல்லது \"grazie\" போன்ற எளிதான வார்த்தையை முயற்சிக்கவும் அல்லது \"எனக்கு ஒரு வார்த்தை கற்றுக்கொடுங்கள்\" என்று சொல்லவும்!","topicMenu":"நிச்சயமாக! இங்கே நாம் பேசலாம்: %1$s. கீழே ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும் அல்லது அதை நீங்களே தட்டச்சு செய்யவும்!","fallback":"நான் காதுகள் எல்லாம்! திரைப்படங்கள், விளையாட்டுகள், விளையாட்டு, இசை மற்றும் பலவற்றைப் பற்றி நாம் பேசலாம், வார்த்தைகள் மற்றும் சொற்றொடர்களை மொழிபெயர்க்கலாம், வினாடி வினா விளையாடலாம் அல்லது வெள்ளெலி நகைச்சுவையைப் பகிரலாம். \"நாம் எதைப் பற்றி பேசலாம்?\", \"நீங்கள் எப்படி கேட்டோ\" அல்லது \"என்னை வினாடி வினா\" என்று முயற்சிக்கவும்.","welcome":"வணக்கம்%1$s! நான் ஹம்மி 🐹. திரைப்படங்கள், விளையாட்டுகள், விளையாட்டு, இசை மற்றும் பலவற்றைப் பற்றி நாம் அரட்டையடிக்கலாம், வார்த்தைகளை மொழிபெயர்க்கலாம் அல்லது வினாடி வினா விளையாடலாம்: கீழே ஒரு பரிந்துரையைத் தேர்ந்தெடுக்கவும் அல்லது எனக்கு எழுதவும்!","greeting":"வணக்கம்%1$s! நான் ஹம்மி, உன் படிப்பு நண்பன். நாங்கள் அரட்டை அடிக்கலாம், ஒரு வார்த்தையை மொழிபெயர்க்கலாம் அல்லது வினாடி வினா விளையாடலாம்: நீங்கள் எதைத் தொடங்க விரும்புகிறீர்கள்?","thanks":"நீங்கள் வரவேற்கிறேன்! உங்களுடன் கற்றுக்கொள்வதில் மகிழ்ச்சி அடைகிறேன். ஒவ்வொரு புதிய வார்த்தையும் நமது சிறிய முன்னேற்ற ஜாடியில் மற்றொரு சூரியகாந்தி விதை.","goal":"உங்கள் இலக்கு: %1$s. எனது பாடங்களும் பதில்களும் ஆஃப்லைனில் தயாரிக்கப்பட்டு இந்தத் தலைப்புகளுக்குள்ளேயே இருக்கும்.","suggestionTopics":"நாம் எதைப் பற்றி பேசலாம்?","suggestionQuiz":"என்னிடம் வினாடி வினா","suggestionWord":"எனக்கு ஒரு வார்த்தை கற்றுக்கொடுங்கள்","suggestionJoke":"ஒரு ஜோக் சொல்லுங்க","suggestionHint":"குறிப்பு","suggestionSkip":"தவிர்க்கவும்","suggestionCancel":"வினாடி வினாவை ரத்துசெய்","backToSuggestions":"↩︎ பரிந்துரைகளுக்குத் திரும்பு","placeholderAnswer":"உங்கள் பதிலை உள்ளிடவும்…","placeholderChat":"ஹம்மிக்கு எழுது…","statusOffline":"ஆஃப்லைன் · தயாராக பதில்கள்","statusBackendMissing":"ஆஃப்லைன் · AI பின்தளம் அமைக்கப்படவில்லை","statusAiOnline":"AI ஆன்லைன்","noticeMissingUrl":"AI பின்தள URL இல்லை: இப்போதைக்கு ஆஃப்லைனில் பதிலளிக்கிறது.","noticeFailure":"மன்னிக்கவும், என்னால் இப்போது பதிலைக் கண்டுபிடிக்க முடியவில்லை. மற்றொரு கேள்வியை முயற்சிக்கவும் அல்லது பரிந்துரையைத் தேர்ந்தெடுக்கவும்.","statusThinking":"ஹம்மி யோசிக்கிறாள்...","noticeOfflineFallback":"இப்போதைக்கு ஆஃப்லைனில் பதிலளிக்கிறேன்.","gameNudgeTitle":"ஹம்மிக்கு ஒரு யோசனை!","gameNudgeText":"விரைவான மினி-கேம் எப்படி? வேடிக்கையாக இருக்கும்போது உங்கள் வார்த்தைகளைப் பயிற்சி செய்ய இரண்டு நிமிடங்கள்!","gameNudgePlay":"இப்போது விளையாடு","gameNudgeLater":"பின்னர்","cat_film":"திரைப்படங்கள் மற்றும் தொடர்கள்","cat_giochi":"விளையாட்டுகள்","cat_sport":"விளையாட்டு","cat_musica":"இசை","cat_animali":"விலங்குகள்","cat_cibo":"உணவு","cat_viaggi":"பயணம்","cat_scuola_lavoro":"பள்ளி மற்றும் வேலை","cat_famiglia_amici":"குடும்பம் மற்றும் நண்பர்கள்","topicLabel_film":"திரைப்படங்கள் & டிவி","topicLabel_giochi":"விளையாட்டுகள்","topicLabel_sport":"விளையாட்டு","topicLabel_musica":"இசை","topicLabel_animali":"விலங்குகள்","topicLabel_cibo":"உணவு","topicLabel_viaggi":"பயணம்","topicLabel_scuola_lavoro":"பள்ளி & வேலை","topicLabel_famiglia_amici":"குடும்பம் மற்றும் நண்பர்கள்","topicReply_film":"விளக்குகள், கேமரா, செயல்! 🎬 இத்தாலிய மொழியில் \"திரைப்படம்\" (திரைப்படம்), \"அட்டோர்\" (நடிகர்), \"எபிசோடியோ\" (எபிசோட்) என்று சொல்லலாம். இந்த நாட்களில் நீங்கள் என்ன படம் அல்லது தொடர் பார்க்கிறீர்கள்? இத்தாலிய மொழியில் விவரிக்க நான் உங்களுக்கு உதவ முடியும்!","topicReply_giochi":"விளையாட்டுகளைப் பற்றி பேச சிறந்த யோசனை! 🎮 இத்தாலிய மொழியில் “ஜியோகோ” (கேம்), “ஜியோகேர்” (விளையாட), “வீடியோஜியோகோ” (வீடியோ கேம்) என்று சொல்லலாம். இந்த பயன்பாட்டில் உள்ள வினாடி வினாக்கள் மற்றும் கேம்களை விளையாடுவதையும் விரும்புகிறேன்! நீங்கள் எந்த வகையான கேம்களை விரும்புகிறீர்கள்: போர்டு கேம்கள், வீடியோ கேம்கள் அல்லது விளையாட்டுகள்?","topicReply_sport":"இவ்வளவு ஆற்றல்! ⚽ இத்தாலிய மொழியில் நீங்கள் \"பலோன்\" (பந்து), \"நுடோரே\" (நீந்த), \"ஸ்குவாட்ரா\" (அணி) என்று சொல்லலாம். நான் பாவ் நீட்டிக்கிறேன்: நீங்கள் எந்த விளையாட்டை விரும்புகிறீர்கள்?","topicReply_musica":"இசை நேரம்! 🎵 இத்தாலிய மொழியில் \"கான்சோன்\" (பாடல்), \"சிட்டாரா\" (கிட்டார்), \"கச்சேரி\" (கச்சேரி) என்று சொல்லலாம். நீங்கள் படிக்கும்போது அல்லது ஓய்வெடுக்கும்போது என்ன இசையைக் கேட்கிறீர்கள்?","topicReply_animali":"விலங்குகளைப் பற்றி பேசுவது எவ்வளவு அழகான யோசனை! 🐾 இத்தாலிய மொழியில் \"கரும்பு\" (நாய்), \"காட்டோ\" (பூனை), \"உசெலினோ\" (சிறிய பறவை) என்று சொல்லலாம். உதாரணமாக, நான் ஒரு \"கிரிசெட்டோ\" (வெள்ளெலி)! உங்களுக்கு பிடித்த விலங்கு எது?","topicReply_cibo":"உணவைப் பற்றி பேசுவோம்! 🍕 இத்தாலிய மொழியில் \"பேன்\" (ரொட்டி), \"பாஸ்தா\" (பாஸ்தா), \"ஜெலாட்டோ\" (ஐஸ்கிரீம்) என்று சொல்லலாம். எனக்கு மிகவும் பிடித்த சொற்றொடர் \"செமி டி ஜிராசோல்\" (சூரியகாந்தி விதைகள்)! உங்களுக்கு பிடித்த உணவு எது?","topicReply_viaggi":"நான் ஒரு பயணத்திற்கு தயாராக இருக்கிறேன்! ✈️ இத்தாலிய மொழியில் \"ட்ரெனோ\" (ரயில்), \"ஏரியோ\" (விமானம்), \"வலிஜியா\" (சூட்கேஸ்) என்று சொல்லலாம். நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள்: ரோம், புளோரன்ஸ் அல்லது... விதைகள் நிறைந்த எனது வசதியான பர்ரோ?","topicReply_scuola_lavoro":"பள்ளி மற்றும் வேலை பற்றி பேசலாம்! 📚 இத்தாலிய மொழியில் \"libro\" (புத்தகம்), \"compito\" (Homework), \"ufficio\" (அலுவலகம்) என்று சொல்லலாம். நீங்கள் என்ன படிக்கிறீர்கள் அல்லது என்ன வேலை செய்ய விரும்புகிறீர்கள்?","topicReply_famiglia_amici":"என்ன ஒரு அழகான தலைப்பு! 💛 இத்தாலிய மொழியில் \"அமிகோ\" (நண்பர்), \"ஃபேமிக்லியா\" (குடும்பம்), \"ஃப்ரடெல்லோ\" (சகோதரர்) என்று சொல்லலாம். நீங்கள் விரும்பும் ஒருவரைப் பற்றி என்னிடம் கூறுங்கள்: இத்தாலியில் அவர்களை எப்படி விவரிப்பீர்கள்?"},
  "mr": {"ready":"एक उत्तर निवडा!","correct1":"बरोबर! माझे छोटे पंजे टाळ्या वाजवत आहेत!","correct2":"परिपूर्ण! ते भाषांतर वळण घेण्यास पात्र आहे!","correct3":"हुशार! माझ्या डाव्या व्हिस्करने देखील प्रभावित केले आहे.","correct4":"अगदी बरोबर! कान वर करा, संगीत ऐका!","continue1":"चालू ठेवा! तुमचा पुढचा धडा वाट पाहत आहे.","continue2":"पुढे! प्रत्येक उत्तर आणखी एक पाऊल पुढे आहे.","continue3":"आता थांबू नका - तुम्ही पुढील आव्हानासाठी तयार आहात!","wrong1":"नाही! त्या उत्तराने चुकीचे वळण घेतले. पुन्हा प्रयत्न करा!","wrong2":"अरेरे! माझ्या सूर्यफूल बियाणे देखील चांगले अंदाज.","wrong3":"ते भाषांतर भरकटले. चला पुन्हा प्रयत्न करूया!","wrong4":"माझे उजवे व्हिस्कर दुसरे मत विचारत आहे.","wrong5":"बंद... क्रमवारी. मला हिचकी येण्यापूर्वी पुन्हा प्रयत्न करा.","wrong6":"अरेरे! ते उत्तर एका बीजावर घसरले.","joke1":"हॅमस्टरने कुरणात शिडी का आणली? बियाणे वर पोहोचण्यासाठी!","joke2":"मी बियांची भांडी उघडायला सांगितली. मला लटकून सोडले!","joke3":"माझा आवडता खेळ सीड रेसिंग आहे. मी नेहमी जिंकतो, विशेषत: जेव्हा मी वाडग्याने सुरुवात करतो!","eating":"क्रंच, एक बी! 🌻","mistake":"तुम्ही चूक केली: तुम्ही \"%1$s\" निवडले, परंतु इटालियनमध्ये \"%2$s\" हे \"%3$s\" आहे. बरोबर उत्तर आहे “%3$s”.","restart":"तुम्ही %1$s चुका केल्या—5 पेक्षा जास्त! धडा पहिल्यापासून सुरू होतो.","errorTitle":"पुनरावलोकन करण्यासाठी चुका","errorTranslation":"इटालियन भाषांतर","errorYourAnswer":"तुमचे उत्तर","errorMore":"…आणि %1$s पूर्वीच्या चुका","quizQuestion":"द्रुत क्विझ! तुम्ही इटालियनमध्ये \"%1$s\" कसे म्हणता? तुमचे उत्तर खाली टाइप करा. तुम्ही “इशारा” मागू शकता, “वगळा” किंवा “क्विझ रद्द करा” असे म्हणू शकता.","quizHint":"इशारा: उत्तर “%1$s” ने सुरू होते आणि त्यात %2$s वर्ण आहेत. पुन्हा प्रयत्न करा!","quizWrong":"अगदीच नाही, पण तुम्ही योग्य मार्गावर आहात! उत्तर “%1$s” ने सुरू होते आणि “%2$s” ने समाप्त होते... पुन्हा प्रयत्न करा!","quizReveal":"बरोबर उत्तर होते “%1$s” (“%2$s” साठी). काळजी करू नका - चुका लक्षात ठेवण्यास मदत करतात! दुसरा प्रश्न हवा आहे? \"मला प्रश्नमंजुषा\" म्हणा.","quizCorrect":"अगदी बरोबर! इटालियनमध्ये “%1$s” म्हणजे “%2$s”. 🎉 दुसरा प्रश्न हवा आहे? \"मला प्रश्नमंजुषा\" म्हणा.","quizCancelled":"काही हरकत नाही, प्रश्नमंजुषा थांबवली. जेव्हा तुम्ही तयार असाल तेव्हा \"मला प्रश्नमंजुषा\" म्हणा!","wordOfDay":"नवीन शब्द: “%1$s”. इंग्रजीत ते “%2$s” आहे. ते मोठ्याने म्हणा आणि वाक्यात वापरण्याचा प्रयत्न करा!","translationWithEnglish":"इटालियन: “%1$s” · इंग्रजी: “%2$s”. ते मोठ्याने बोलण्याचा प्रयत्न करा, नंतर ते वाक्यात वापरा!","translationSingle":"“%1$s” हा इटालियन शब्द आहे. एका वाक्यात वापरून पहा!","notFoundCandidate":"मला धडे आणि पुस्तकांमधील शब्दांमध्ये “%1$s” सापडला नाही. “गॅटो”, “अक्वा” किंवा “ग्रेझी” सारखे सोपे शब्द वापरून पहा किंवा “मला एक शब्द शिकवा” म्हणा!","notFoundEmpty":"मला तो शब्द धडे आणि पुस्तकात सापडला नाही. “गॅटो”, “अक्वा” किंवा “ग्रेझी” सारखे सोपे शब्द वापरून पहा किंवा “मला एक शब्द शिकवा” म्हणा!","topicMenu":"नक्की! आम्ही कशाबद्दल बोलू शकतो ते येथे आहे: %1$s. खालील विषय निवडा किंवा तो स्वतः टाइप करा!","fallback":"मी सर्व कान आहे! आम्ही चित्रपट, खेळ, खेळ, संगीत आणि बरेच काही याबद्दल बोलू शकतो, शब्द आणि वाक्ये भाषांतरित करू शकतो, क्विझ खेळू शकतो किंवा हॅमस्टर विनोद सामायिक करू शकतो. \"आम्ही कशाबद्दल बोलू शकतो?\", \"तुम्ही गट्टो कसे म्हणता\" किंवा \"मला प्रश्नमंजुषा\" वापरून पहा.","welcome":"हॅलो%1$s! मी हॅमी आहे 🐹. आम्ही चित्रपट, खेळ, खेळ, संगीत आणि बरेच काही याबद्दल गप्पा मारू शकतो, शब्दांचे भाषांतर करू शकतो किंवा क्विझ खेळू शकतो: खाली एक सूचना निवडा किंवा फक्त मला लिहा!","greeting":"हॅलो%1$s! मी हॅमी, तुझा अभ्यास मित्र आहे. आम्ही चॅट करू शकतो, एखाद्या शब्दाचे भाषांतर करू शकतो किंवा क्विझ खेळू शकतो: तुम्हाला कशापासून सुरुवात करायची आहे?","thanks":"तुमचे स्वागत आहे! मला तुमच्यासोबत शिकायला मजा येते. प्रत्येक नवीन शब्द म्हणजे आपल्या छोट्या प्रगतीच्या भांड्यात आणखी एक सूर्यफुलाचे बीज असते.","goal":"तुमचे ध्येय आहे: %1$s. माझे धडे आणि प्रत्युत्तरे ऑफलाइन तयार आहेत आणि या विषयांमध्येच राहतात.","suggestionTopics":"आपण कशाबद्दल बोलू शकतो?","suggestionQuiz":"मला क्विझ करा","suggestionWord":"मला एक शब्द शिकवा","suggestionJoke":"मला एक विनोद सांगा","suggestionHint":"इशारा","suggestionSkip":"वगळा","suggestionCancel":"क्विझ रद्द करा","backToSuggestions":"↩︎ सूचनांकडे परत या","placeholderAnswer":"तुमचे उत्तर टाइप करा...","placeholderChat":"हॅमीला लिहा...","statusOffline":"ऑफलाइन · तयार प्रत्युत्तरे","statusBackendMissing":"ऑफलाइन · AI बॅकएंड सेट नाही","statusAiOnline":"एआय ऑनलाइन","noticeMissingUrl":"AI बॅकएंड URL गहाळ आहे: सध्या ऑफलाइन प्रतिसाद देत आहे.","noticeFailure":"सॉरी, मला आत्ताच उत्तर सापडले नाही. दुसरा प्रश्न वापरून पहा किंवा एखादी सूचना निवडा.","statusThinking":"हॅमी विचार करत आहे...","noticeOfflineFallback":"सध्या ऑफलाइन प्रत्युत्तर देत आहे.","gameNudgeTitle":"हॅमीला एक कल्पना आहे!","gameNudgeText":"द्रुत मिनी-गेम बद्दल काय? मजा करताना आपल्या शब्दांचा सराव करण्यासाठी दोन मिनिटे!","gameNudgePlay":"आता खेळा","gameNudgeLater":"नंतर","cat_film":"चित्रपट आणि मालिका","cat_giochi":"खेळ","cat_sport":"खेळ","cat_musica":"संगीत","cat_animali":"प्राणी","cat_cibo":"अन्न","cat_viaggi":"प्रवास","cat_scuola_lavoro":"शाळा आणि काम","cat_famiglia_amici":"कुटुंब आणि मित्र","topicLabel_film":"चित्रपट आणि टीव्ही","topicLabel_giochi":"खेळ","topicLabel_sport":"खेळ","topicLabel_musica":"संगीत","topicLabel_animali":"प्राणी","topicLabel_cibo":"अन्न","topicLabel_viaggi":"प्रवास","topicLabel_scuola_lavoro":"शाळा आणि काम","topicLabel_famiglia_amici":"कुटुंब आणि मित्र","topicReply_film":"दिवे, कॅमेरा, ॲक्शन! 🎬 इटालियनमध्ये तुम्ही “चित्रपट” (चित्रपट), “अटोर” (अभिनेता), “एपिसोडिओ” (एपिसोड) म्हणू शकता. आजकाल कोणता चित्रपट किंवा मालिका पाहत आहात? मी तुम्हाला इटालियनमध्ये वर्णन करण्यात मदत करू शकतो!","topicReply_giochi":"खेळांबद्दल बोलण्याची चांगली कल्पना! 🎮 इटालियनमध्ये तुम्ही \"gioco\" (गेम), \"giocare\" (खेळण्यासाठी), \"videogico\" (व्हिडिओ गेम) म्हणू शकता. मला या ॲपमध्ये क्विझ आणि गेम खेळायला देखील आवडते! तुम्हाला कोणत्या प्रकारचे गेम आवडतात: बोर्ड गेम, व्हिडिओ गेम किंवा खेळ?","topicReply_sport":"इतकी ऊर्जा! ⚽ इटालियनमध्ये तुम्ही \"पॅलोन\" (बॉल), \"नुओटारे\" (पोहण्यासाठी), \"स्क्वाड्रा\" (संघ) म्हणू शकता. मी पंजा ताणतो: तुम्हाला कोणता खेळ आवडतो?","topicReply_musica":"संगीत वेळ! 🎵 इटालियनमध्ये तुम्ही “कॅनझोन” (गाणे), “चिटारा” (गिटार), “कॉन्सर्टो” (संगीत) म्हणू शकता. तुम्ही अभ्यास करता किंवा आराम करता तेव्हा तुम्ही कोणते संगीत ऐकता?","topicReply_animali":"प्राण्यांबद्दल बोलण्याची किती सुंदर कल्पना आहे! 🐾 इटालियनमध्ये तुम्ही \"छडी\" (कुत्रा), \"गट्टो\" (मांजर), \"उसेलिनो\" (लहान पक्षी) म्हणू शकता. मी, उदाहरणार्थ, \"क्रिसेटो\" (हॅमस्टर) आहे! तुमचा आवडता प्राणी कोणता आहे?","topicReply_cibo":"चला अन्नाबद्दल बोलूया! 🍕 इटालियनमध्ये तुम्ही “पॅन” (ब्रेड), “पास्ता” (पास्ता), “गेलाटो” (आईस्क्रीम) म्हणू शकता. माझे आवडते वाक्य आहे “सेमी डी गिरसोले” (सूर्यफुलाच्या बिया)! तुमची आवडती डिश कोणती आहे?","topicReply_viaggi":"मी सहलीसाठी तयार आहे! ✈️ इटालियनमध्ये तुम्ही “ट्रेनो” (ट्रेन), “एरीओ” (विमान), “व्हॅलिगिया” (सूटकेस) म्हणू शकता. तुम्हाला कुठे जायला आवडेल: रोम, फ्लॉरेन्स किंवा... बियांनी भरलेला माझा आरामदायी बरो?","topicReply_scuola_lavoro":"चला शाळा आणि कामाबद्दल बोलूया! 📚 इटालियनमध्ये तुम्ही “लिब्रो” (पुस्तक), “कम्पिटो” (गृहपाठ), “उफिशियो” (ऑफिस) म्हणू शकता. तुम्ही काय अभ्यास करता, किंवा तुम्हाला कोणती नोकरी करायला आवडेल?","topicReply_famiglia_amici":"किती सुंदर विषय आहे! 💛 इटालियनमध्ये तुम्ही “amico” (मित्र), “famiglia” (कुटुंब), “fratello” (भाऊ) म्हणू शकता. तुम्हाला कोणाची काळजी आहे त्याबद्दल मला सांगा: तुम्ही इटालियनमध्ये त्यांचे वर्णन कसे कराल?"},
  "pa": {"ready":"ਇੱਕ ਜਵਾਬ ਚੁਣੋ!","correct1":"ਸਹੀ! ਮੇਰੇ ਛੋਟੇ ਪੰਜੇ ਤਾੜੀਆਂ ਮਾਰ ਰਹੇ ਹਨ!","correct2":"ਸੰਪੂਰਣ! ਉਹ ਅਨੁਵਾਦ ਇੱਕ ਘੁਮਾਅ ਦਾ ਹੱਕਦਾਰ ਹੈ!","correct3":"ਸ਼ਾਨਦਾਰ! ਇੱਥੋਂ ਤੱਕ ਕਿ ਮੇਰੀ ਖੱਬੀ ਮੁੱਛ ਵੀ ਪ੍ਰਭਾਵਿਤ ਹੋਈ ਹੈ।","correct4":"ਬਿਲਕੁਲ ਸਹੀ! ਸੁਣੋ, ਸੰਗੀਤ ਸੁਣੋ!","continue1":"ਚੱਲਦੇ ਰਹੋ! ਤੁਹਾਡਾ ਅਗਲਾ ਪਾਠ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹੈ।","continue2":"ਅੱਗੇ! ਹਰ ਜਵਾਬ ਇੱਕ ਹੋਰ ਕਦਮ ਅੱਗੇ ਹੈ.","continue3":"ਹੁਣੇ ਨਾ ਰੁਕੋ—ਤੁਸੀਂ ਅਗਲੀ ਚੁਣੌਤੀ ਲਈ ਤਿਆਰ ਹੋ!","wrong1":"ਨਹੀਂ! ਉਸ ਜਵਾਬ ਨੇ ਗਲਤ ਮੋੜ ਲਿਆ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ!","wrong2":"ਓਹ! ਇੱਥੋਂ ਤੱਕ ਕਿ ਮੇਰੇ ਸੂਰਜਮੁਖੀ ਦੇ ਬੀਜ ਨੇ ਵੀ ਬਿਹਤਰ ਅਨੁਮਾਨ ਲਗਾਇਆ.","wrong3":"ਉਹ ਅਨੁਵਾਦ ਭਟਕ ਗਿਆ। ਆਓ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੀਏ!","wrong4":"ਮੇਰੀ ਸੱਜੀ ਮੁੱਛ ਇੱਕ ਦੂਜੀ ਰਾਏ ਲਈ ਪੁੱਛ ਰਹੀ ਹੈ।","wrong5":"ਬੰਦ ਕਰੋ... ਕਿਸਮ ਦੀ। ਮੈਨੂੰ ਹਿਚਕੀ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।","wrong6":"ਓਹੋ! ਉਹ ਜਵਾਬ ਇੱਕ ਬੀਜ 'ਤੇ ਤਿਲਕ ਗਿਆ।","joke1":"ਹੈਮਸਟਰ ਮੈਦਾਨ ਵਿਚ ਪੌੜੀ ਕਿਉਂ ਲਿਆਇਆ? ਉੱਚੇ ਬੀਜਾਂ ਤੱਕ ਪਹੁੰਚਣ ਲਈ!","joke2":"ਮੈਂ ਬੀਜ ਦਾ ਘੜਾ ਖੋਲ੍ਹਣ ਲਈ ਕਿਹਾ। ਇਸਨੇ ਮੈਨੂੰ ਲਟਕਾਇਆ ਛੱਡ ਦਿੱਤਾ!","joke3":"ਮੇਰੀ ਮਨਪਸੰਦ ਖੇਡ ਸੀਡ ਰੇਸਿੰਗ ਹੈ। ਮੈਂ ਹਮੇਸ਼ਾ ਜਿੱਤਦਾ ਹਾਂ, ਖਾਸ ਕਰਕੇ ਜਦੋਂ ਮੈਂ ਕਟੋਰੇ ਨਾਲ ਸ਼ੁਰੂ ਕਰਦਾ ਹਾਂ!","eating":"ਕਰੰਚ, ਇੱਕ ਬੀਜ! 🌻","mistake":"ਤੁਸੀਂ ਇੱਕ ਗਲਤੀ ਕੀਤੀ ਹੈ: ਤੁਸੀਂ \"%1$s\" ਨੂੰ ਚੁਣਿਆ ਹੈ, ਪਰ ਇਤਾਲਵੀ ਵਿੱਚ \"%2$s\" \"%3$s\" ਹੈ। ਸਹੀ ਜਵਾਬ \"%3$s\" ਹੈ।","restart":"ਤੁਸੀਂ %1$s ਗਲਤੀਆਂ ਕੀਤੀਆਂ—5 ਤੋਂ ਵੱਧ! ਅਧਿਆਇ ਸ਼ੁਰੂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।","errorTitle":"ਸਮੀਖਿਆ ਕਰਨ ਲਈ ਗਲਤੀਆਂ","errorTranslation":"ਇਤਾਲਵੀ ਅਨੁਵਾਦ","errorYourAnswer":"ਤੁਹਾਡਾ ਜਵਾਬ","errorMore":"…ਅਤੇ %1$s ਪਹਿਲਾਂ ਦੀਆਂ ਗਲਤੀਆਂ","quizQuestion":"ਤੇਜ਼ ਕਵਿਜ਼! ਤੁਸੀਂ ਇਤਾਲਵੀ ਵਿੱਚ \"%1$s\" ਨੂੰ ਕਿਵੇਂ ਕਹਿੰਦੇ ਹੋ? ਹੇਠਾਂ ਆਪਣਾ ਜਵਾਬ ਟਾਈਪ ਕਰੋ। ਤੁਸੀਂ \"ਸੰਕੇਤ\" ਲਈ ਕਹਿ ਸਕਦੇ ਹੋ, \"ਛੱਡੋ\", ਜਾਂ \"ਕਵਿਜ਼ ਰੱਦ ਕਰੋ\" ਕਹਿ ਸਕਦੇ ਹੋ।","quizHint":"ਸੰਕੇਤ: ਜਵਾਬ “%1$s” ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ %2$s ਅੱਖਰ ਹਨ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ!","quizWrong":"ਬਿਲਕੁਲ ਨਹੀਂ, ਪਰ ਤੁਸੀਂ ਸਹੀ ਰਸਤੇ 'ਤੇ ਹੋ! ਜਵਾਬ “%1$s” ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ “%2$s” ਨਾਲ ਖਤਮ ਹੁੰਦਾ ਹੈ... ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ!","quizReveal":"ਸਹੀ ਜਵਾਬ ਸੀ “%1$s” (“%2$s” ਲਈ)। ਕੋਈ ਚਿੰਤਾ ਨਹੀਂ—ਗਲਤੀਆਂ ਸਾਨੂੰ ਯਾਦ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀਆਂ ਹਨ! ਇੱਕ ਹੋਰ ਸਵਾਲ ਚਾਹੁੰਦੇ ਹੋ? \"ਮੈਨੂੰ ਪੁੱਛੋ\" ਕਹੋ।","quizCorrect":"ਬਿਲਕੁਲ ਸਹੀ! ਇਤਾਲਵੀ ਵਿੱਚ \"%1$s\" ਹੈ \"%2$s\"। 🎉 ਇੱਕ ਹੋਰ ਸਵਾਲ ਚਾਹੁੰਦੇ ਹੋ? \"ਮੈਨੂੰ ਪੁੱਛੋ\" ਕਹੋ।","quizCancelled":"ਕੋਈ ਸਮੱਸਿਆ ਨਹੀਂ, ਕਵਿਜ਼ ਰੋਕੀ ਗਈ। ਜਦੋਂ ਵੀ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ, ਤਾਂ \"ਕਵਿਜ਼ ਮੀ\" ਕਹੋ!","wordOfDay":"ਨਵਾਂ ਸ਼ਬਦ: “%1$s”। ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਇਹ “%2$s” ਹੈ। ਇਸਨੂੰ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਕਹੋ ਅਤੇ ਇਸਨੂੰ ਇੱਕ ਵਾਕ ਵਿੱਚ ਵਰਤਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ!","translationWithEnglish":"ਇਤਾਲਵੀ: “%1$s” · ਅੰਗਰੇਜ਼ੀ: “%2$s”। ਇਸਨੂੰ ਉੱਚੀ ਬੋਲਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਫਿਰ ਇਸਨੂੰ ਇੱਕ ਵਾਕ ਵਿੱਚ ਵਰਤੋ!","translationSingle":"“%1$s” ਇੱਕ ਇਤਾਲਵੀ ਸ਼ਬਦ ਹੈ। ਇਸਨੂੰ ਇੱਕ ਵਾਕ ਵਿੱਚ ਵਰਤਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ!","notFoundCandidate":"ਮੈਂ ਪਾਠਾਂ ਅਤੇ ਕਿਤਾਬਾਂ ਦੇ ਸ਼ਬਦਾਂ ਵਿੱਚੋਂ “%1$s” ਨਹੀਂ ਲੱਭ ਸਕਿਆ। \"ਗੈਟੋ\", \"ਐਕਵਾ\" ਜਾਂ \"ਗ੍ਰੇਜ਼ੀ\" ਵਰਗੇ ਆਸਾਨ ਸ਼ਬਦ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ \"ਮੈਨੂੰ ਇੱਕ ਸ਼ਬਦ ਸਿਖਾਓ\" ਕਹੋ!","notFoundEmpty":"ਮੈਂ ਪਾਠਾਂ ਅਤੇ ਕਿਤਾਬਾਂ ਵਿੱਚ ਇਹ ਸ਼ਬਦ ਨਹੀਂ ਲੱਭ ਸਕਿਆ। \"ਗੈਟੋ\", \"ਐਕਵਾ\" ਜਾਂ \"ਗ੍ਰੇਜ਼ੀ\" ਵਰਗੇ ਆਸਾਨ ਸ਼ਬਦ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ \"ਮੈਨੂੰ ਇੱਕ ਸ਼ਬਦ ਸਿਖਾਓ\" ਕਹੋ!","topicMenu":"ਯਕੀਨਨ! ਇੱਥੇ ਅਸੀਂ ਇਸ ਬਾਰੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹਾਂ: %1$s। ਹੇਠਾਂ ਕੋਈ ਵਿਸ਼ਾ ਚੁਣੋ ਜਾਂ ਇਸਨੂੰ ਖੁਦ ਟਾਈਪ ਕਰੋ!","fallback":"ਮੈਂ ਸਾਰੇ ਕੰਨ ਹਾਂ! ਅਸੀਂ ਫਿਲਮਾਂ, ਖੇਡਾਂ, ਖੇਡਾਂ, ਸੰਗੀਤ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ ਬਾਰੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹਾਂ, ਸ਼ਬਦਾਂ ਅਤੇ ਵਾਕਾਂਸ਼ਾਂ ਦਾ ਅਨੁਵਾਦ ਕਰ ਸਕਦੇ ਹਾਂ, ਇੱਕ ਕਵਿਜ਼ ਖੇਡ ਸਕਦੇ ਹਾਂ ਜਾਂ ਇੱਕ ਹੈਮਸਟਰ ਚੁਟਕਲਾ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹਾਂ। \"ਅਸੀਂ ਕਿਸ ਬਾਰੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹਾਂ?\", \"ਤੁਸੀਂ ਗਾਟੋ ਕਿਵੇਂ ਕਹਿੰਦੇ ਹੋ\" ਜਾਂ \"ਮੈਨੂੰ ਸਵਾਲ ਕਰੋ\" ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।","welcome":"ਹੈਲੋ%1$s! ਮੈਂ ਹਾਂਮੀ ਹਾਂ 🐹. ਅਸੀਂ ਫਿਲਮਾਂ, ਖੇਡਾਂ, ਖੇਡਾਂ, ਸੰਗੀਤ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ ਬਾਰੇ ਗੱਲਬਾਤ ਕਰ ਸਕਦੇ ਹਾਂ, ਸ਼ਬਦਾਂ ਦਾ ਅਨੁਵਾਦ ਕਰ ਸਕਦੇ ਹਾਂ ਜਾਂ ਕੋਈ ਕਵਿਜ਼ ਖੇਡ ਸਕਦੇ ਹਾਂ: ਹੇਠਾਂ ਕੋਈ ਸੁਝਾਅ ਚੁਣੋ ਜਾਂ ਮੈਨੂੰ ਲਿਖੋ!","greeting":"ਹੈਲੋ%1$s! ਮੈਂ ਹਾਂਮੀ ਹਾਂ, ਤੁਹਾਡਾ ਸਟੱਡੀ ਬੱਡੀ। ਅਸੀਂ ਗੱਲਬਾਤ ਕਰ ਸਕਦੇ ਹਾਂ, ਕਿਸੇ ਸ਼ਬਦ ਦਾ ਅਨੁਵਾਦ ਕਰ ਸਕਦੇ ਹਾਂ ਜਾਂ ਇੱਕ ਕਵਿਜ਼ ਖੇਡ ਸਕਦੇ ਹਾਂ: ਤੁਸੀਂ ਕਿਸ ਨਾਲ ਸ਼ੁਰੂ ਕਰਨਾ ਚਾਹੋਗੇ?","thanks":"ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ! ਮੈਨੂੰ ਤੁਹਾਡੇ ਨਾਲ ਸਿੱਖਣ ਵਿੱਚ ਮਜ਼ਾ ਆਉਂਦਾ ਹੈ। ਹਰ ਨਵਾਂ ਸ਼ਬਦ ਸਾਡੀ ਛੋਟੀ ਜਿਹੀ ਤਰੱਕੀ ਦੇ ਸ਼ੀਸ਼ੀ ਵਿੱਚ ਸੂਰਜਮੁਖੀ ਦਾ ਇੱਕ ਹੋਰ ਬੀਜ ਹੁੰਦਾ ਹੈ।","goal":"ਤੁਹਾਡਾ ਟੀਚਾ ਹੈ: %1$s। ਮੇਰੇ ਪਾਠ ਅਤੇ ਜਵਾਬ ਔਫਲਾਈਨ ਤਿਆਰ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਇਹਨਾਂ ਵਿਸ਼ਿਆਂ ਦੇ ਅੰਦਰ ਰਹਿੰਦੇ ਹਨ।","suggestionTopics":"ਅਸੀਂ ਕਿਸ ਬਾਰੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹਾਂ?","suggestionQuiz":"ਮੈਨੂੰ ਕੁਇਜ਼ ਕਰੋ","suggestionWord":"ਮੈਨੂੰ ਇੱਕ ਸ਼ਬਦ ਸਿਖਾਓ","suggestionJoke":"ਮੈਨੂੰ ਇੱਕ ਚੁਟਕਲਾ ਦੱਸੋ","suggestionHint":"ਇਸ਼ਾਰਾ","suggestionSkip":"ਛੱਡੋ","suggestionCancel":"ਕਵਿਜ਼ ਰੱਦ ਕਰੋ","backToSuggestions":"↩︎ ਸੁਝਾਵਾਂ 'ਤੇ ਵਾਪਸ ਜਾਓ","placeholderAnswer":"ਆਪਣਾ ਜਵਾਬ ਟਾਈਪ ਕਰੋ...","placeholderChat":"ਹੈਮੀ ਨੂੰ ਲਿਖੋ...","statusOffline":"ਔਫਲਾਈਨ · ਤਿਆਰ ਜਵਾਬ","statusBackendMissing":"ਔਫਲਾਈਨ · AI ਬੈਕਐਂਡ ਸੈੱਟ ਨਹੀਂ ਹੈ","statusAiOnline":"AI ਆਨਲਾਈਨ","noticeMissingUrl":"AI ਬੈਕਐਂਡ URL ਗੁੰਮ ਹੈ: ਫਿਲਹਾਲ ਔਫਲਾਈਨ ਜਵਾਬ ਦੇ ਰਿਹਾ ਹੈ।","noticeFailure":"ਮਾਫ਼ ਕਰਨਾ, ਮੈਨੂੰ ਹੁਣੇ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ। ਕੋਈ ਹੋਰ ਸਵਾਲ ਅਜ਼ਮਾਓ ਜਾਂ ਕੋਈ ਸੁਝਾਅ ਚੁਣੋ।","statusThinking":"ਹੈਮੀ ਸੋਚ ਰਿਹਾ ਹੈ...","noticeOfflineFallback":"ਫਿਲਹਾਲ ਔਫਲਾਈਨ ਜਵਾਬ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ।","gameNudgeTitle":"ਹੈਮੀ ਕੋਲ ਇੱਕ ਵਿਚਾਰ ਹੈ!","gameNudgeText":"ਇੱਕ ਤੇਜ਼ ਮਿੰਨੀ-ਗੇਮ ਬਾਰੇ ਕਿਵੇਂ? ਮਸਤੀ ਕਰਦੇ ਹੋਏ ਆਪਣੇ ਸ਼ਬਦਾਂ ਦਾ ਅਭਿਆਸ ਕਰਨ ਲਈ ਦੋ ਮਿੰਟ!","gameNudgePlay":"ਹੁਣੇ ਚਲਾਓ","gameNudgeLater":"ਬਾਅਦ ਵਿੱਚ","cat_film":"ਫਿਲਮਾਂ ਅਤੇ ਸੀਰੀਜ਼","cat_giochi":"ਖੇਡਾਂ","cat_sport":"ਖੇਡ","cat_musica":"ਸੰਗੀਤ","cat_animali":"ਜਾਨਵਰ","cat_cibo":"ਭੋਜਨ","cat_viaggi":"ਯਾਤਰਾ","cat_scuola_lavoro":"ਸਕੂਲ ਅਤੇ ਕੰਮ","cat_famiglia_amici":"ਪਰਿਵਾਰ ਅਤੇ ਦੋਸਤ","topicLabel_film":"ਫਿਲਮਾਂ ਅਤੇ ਟੀ.ਵੀ","topicLabel_giochi":"ਖੇਡਾਂ","topicLabel_sport":"ਖੇਡ","topicLabel_musica":"ਸੰਗੀਤ","topicLabel_animali":"ਜਾਨਵਰ","topicLabel_cibo":"ਭੋਜਨ","topicLabel_viaggi":"ਯਾਤਰਾ","topicLabel_scuola_lavoro":"ਸਕੂਲ ਅਤੇ ਕੰਮ","topicLabel_famiglia_amici":"ਪਰਿਵਾਰ ਅਤੇ ਦੋਸਤ","topicReply_film":"ਲਾਈਟਾਂ, ਕੈਮਰਾ, ਐਕਸ਼ਨ! 🎬 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਫਿਲਮ\" (ਫਿਲਮ), \"ਅਟੋਰ\" (ਅਦਾਕਾਰ), \"ਐਪੀਸੋਡਿਓ\" (ਐਪੀਸੋਡ) ਕਹਿ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ ਅੱਜਕੱਲ੍ਹ ਕਿਹੜੀ ਫ਼ਿਲਮ ਜਾਂ ਸੀਰੀਜ਼ ਦੇਖ ਰਹੇ ਹੋ? ਮੈਂ ਇਤਾਲਵੀ ਵਿੱਚ ਇਸਦਾ ਵਰਣਨ ਕਰਨ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ!","topicReply_giochi":"ਖੇਡਾਂ ਬਾਰੇ ਗੱਲ ਕਰਨ ਲਈ ਵਧੀਆ ਵਿਚਾਰ! 🎮 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"gioco\" (ਗੇਮ), \"giocare\" (ਖੇਡਣ ਲਈ), \"videogioco\" (ਵੀਡੀਓ ਗੇਮ) ਕਹਿ ਸਕਦੇ ਹੋ। ਮੈਨੂੰ ਇਸ ਐਪ ਵਿੱਚ ਕਵਿਜ਼ ਅਤੇ ਗੇਮਾਂ ਖੇਡਣਾ ਵੀ ਪਸੰਦ ਹੈ! ਤੁਸੀਂ ਕਿਸ ਕਿਸਮ ਦੀਆਂ ਖੇਡਾਂ ਦਾ ਆਨੰਦ ਮਾਣਦੇ ਹੋ: ਬੋਰਡ ਗੇਮਾਂ, ਵੀਡੀਓ ਗੇਮਾਂ ਜਾਂ ਖੇਡਾਂ?","topicReply_sport":"ਇੰਨੀ ਊਰਜਾ! ⚽ ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਪੈਲੋਨ\" (ਗੇਂਦ), \"ਨੂਓਟਾਰੇ\" (ਤੈਰਾਕੀ ਲਈ), \"ਸਕੁਐਡਰਾ\" (ਟੀਮ) ਕਹਿ ਸਕਦੇ ਹੋ। ਮੈਂ ਪੰਜਾ ਖਿੱਚਦਾ ਹਾਂ: ਤੁਹਾਨੂੰ ਕਿਹੜੀ ਖੇਡ ਪਸੰਦ ਹੈ?","topicReply_musica":"ਸੰਗੀਤ ਦਾ ਸਮਾਂ! 🎵 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਕੈਨਜ਼ੋਨ\" (ਗੀਤ), \"ਚਿਤਰਾ\" (ਗਿਟਾਰ), \"ਕੌਂਸਰਟੋ\" (ਸੰਗੀਤ) ਕਹਿ ਸਕਦੇ ਹੋ। ਜਦੋਂ ਤੁਸੀਂ ਪੜ੍ਹਦੇ ਹੋ ਜਾਂ ਆਰਾਮ ਕਰਦੇ ਹੋ ਤਾਂ ਤੁਸੀਂ ਕਿਹੜਾ ਸੰਗੀਤ ਸੁਣਦੇ ਹੋ?","topicReply_animali":"ਜਾਨਵਰਾਂ ਬਾਰੇ ਗੱਲ ਕਰਨਾ ਕਿੰਨਾ ਵਧੀਆ ਵਿਚਾਰ ਹੈ! 🐾 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਗੰਨਾ\" (ਕੁੱਤੇ), \"ਗੱਟੋ\" (ਬਿੱਲੀ), \"ਉਕੇਲੀਨੋ\" (ਛੋਟਾ ਪੰਛੀ) ਕਹਿ ਸਕਦੇ ਹੋ। ਮੈਂ, ਉਦਾਹਰਨ ਲਈ, ਇੱਕ \"ਕ੍ਰਿਸੀਟੋ\" (ਹੈਮਸਟਰ) ਹਾਂ! ਤੁਹਾਡਾ ਮਨਪਸੰਦ ਜਾਨਵਰ ਕੀ ਹੈ?","topicReply_cibo":"ਆਓ ਭੋਜਨ ਬਾਰੇ ਗੱਲ ਕਰੀਏ! 🍕 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਪੈਨ\" (ਰੋਟੀ), \"ਪਾਸਤਾ\" (ਪਾਸਤਾ), \"ਜੈਲੇਟੋ\" (ਆਈਸ ਕਰੀਮ) ਕਹਿ ਸਕਦੇ ਹੋ। ਮੇਰਾ ਮਨਪਸੰਦ ਵਾਕੰਸ਼ ਹੈ “ਸੈਮੀ ਡੀ ਗਿਰਾਸੋਲ” (ਸੂਰਜਮੁਖੀ ਦੇ ਬੀਜ)! ਤੁਹਾਡਾ ਮਨਪਸੰਦ ਪਕਵਾਨ ਕੀ ਹੈ?","topicReply_viaggi":"ਮੈਂ ਇੱਕ ਯਾਤਰਾ ਲਈ ਤਿਆਰ ਹਾਂ! ✈️ ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਟ੍ਰੇਨੋ\" (ਟ੍ਰੇਨ), \"ਏਰੀਓ\" (ਜਹਾਜ਼), \"ਵੈਲਗੀਆ\" (ਸੂਟਕੇਸ) ਕਹਿ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ ਕਿੱਥੇ ਜਾਣਾ ਚਾਹੋਗੇ: ਰੋਮ, ਫਲੋਰੈਂਸ ਜਾਂ... ਬੀਜਾਂ ਨਾਲ ਭਰਿਆ ਮੇਰਾ ਆਰਾਮਦਾਇਕ ਬੋਰ?","topicReply_scuola_lavoro":"ਆਓ ਸਕੂਲ ਅਤੇ ਕੰਮ ਬਾਰੇ ਗੱਲ ਕਰੀਏ! 📚 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਲਿਬਰੋ\" (ਕਿਤਾਬ), \"ਕੰਪਿਤੋ\" (ਹੋਮਵਰਕ), \"ਉਫੀਸੀਓ\" (ਦਫ਼ਤਰ) ਕਹਿ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ ਕੀ ਪੜ੍ਹਦੇ ਹੋ, ਜਾਂ ਤੁਸੀਂ ਕਿਹੜੀ ਨੌਕਰੀ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?","topicReply_famiglia_amici":"ਕਿੰਨਾ ਪਿਆਰਾ ਵਿਸ਼ਾ ਹੈ! 💛 ਇਤਾਲਵੀ ਵਿੱਚ ਤੁਸੀਂ \"ਅਮਿਕੋ\" (ਦੋਸਤ), \"ਫੈਮੀਗਲੀਆ\" (ਪਰਿਵਾਰ), \"ਫ੍ਰੈਟੇਲੋ\" (ਭਰਾ) ਕਹਿ ਸਕਦੇ ਹੋ। ਮੈਨੂੰ ਕਿਸੇ ਅਜਿਹੇ ਵਿਅਕਤੀ ਬਾਰੇ ਦੱਸੋ ਜਿਸਦੀ ਤੁਸੀਂ ਪਰਵਾਹ ਕਰਦੇ ਹੋ: ਤੁਸੀਂ ਉਹਨਾਂ ਦਾ ਇਤਾਲਵੀ ਵਿੱਚ ਵਰਣਨ ਕਿਵੇਂ ਕਰੋਗੇ?"},
  "gu": {"ready":"એક જવાબ પસંદ કરો!","correct1":"અધિકાર! મારા નાના પંજા તાળીઓ પાડે છે!","correct2":"પરફેક્ટ! તે અનુવાદ એક વળાંકને પાત્ર છે!","correct3":"તેજસ્વી! મારી ડાબી મૂછ પણ પ્રભાવિત છે.","correct4":"એકદમ બરાબર! સાંભળો, સંગીત સાંભળો!","continue1":"ચાલુ રાખો! તમારા આગામી પાઠની રાહ જોવાઈ રહી છે.","continue2":"આગળ! દરેક જવાબ આગળનું બીજું પગલું છે.","continue3":"હવે રોકશો નહીં-તમે આગામી પડકાર માટે તૈયાર છો!","wrong1":"ના! એ જવાબે ખોટો વળાંક લીધો. ફરી પ્રયાસ કરો!","wrong2":"અરે! મારા સૂર્યમુખીના બીજએ પણ વધુ સારી રીતે અનુમાન લગાવ્યું.","wrong3":"તે અનુવાદ ભટકાઈ ગયો. ચાલો ફરી પ્રયાસ કરીએ!","wrong4":"મારો રાઇટ વ્હિસ્કર બીજા અભિપ્રાય માટે પૂછે છે.","wrong5":"બંધ... પ્રકારની. મને હેડકી આવે તે પહેલાં ફરી પ્રયાસ કરો.","wrong6":"ઉફ્ફ! એ જવાબ એક બીજ પર સરકી ગયો.","joke1":"હેમ્સ્ટર ઘાસના મેદાનમાં સીડી કેમ લાવ્યો? બીજ ઉપર સુધી પહોંચવા માટે!","joke2":"મેં બીજની બરણી ખોલવા કહ્યું. તે મને અટકી છોડી!","joke3":"મારી પ્રિય રમત સીડ રેસિંગ છે. હું હંમેશા જીતું છું, ખાસ કરીને જ્યારે હું બાઉલથી શરૂઆત કરું છું!","eating":"ક્રંચ, એક બીજ! 🌻","mistake":"તમે ભૂલ કરી છે: તમે \"%1$s\" પસંદ કર્યું છે, પરંતુ ઇટાલિયનમાં \"%2$s\" \"%3$s\" છે. સાચો જવાબ \"%3$s\" છે.","restart":"તમે %1$s ભૂલો કરી છે—5 કરતાં વધુ! પ્રકરણ શરૂઆતથી શરૂ થાય છે.","errorTitle":"સમીક્ષા કરવા માટે ભૂલો","errorTranslation":"ઇટાલિયન અનુવાદ","errorYourAnswer":"તમારો જવાબ","errorMore":"…અને %1$s અગાઉની ભૂલો","quizQuestion":"ઝડપી ક્વિઝ! તમે ઇટાલિયનમાં \"%1$s\" કેવી રીતે કહો છો? તમારો જવાબ નીચે લખો. તમે \"સંકેત\" માટે કહી શકો છો, \"છોડી દો\" અથવા \"ક્વિઝ રદ કરો\" કહી શકો છો.","quizHint":"સંકેત: જવાબ \"%1$s\" થી શરૂ થાય છે અને તેમાં %2$s અક્ષરો છે. ફરી પ્રયાસ કરો!","quizWrong":"તદ્દન નથી, પરંતુ તમે સાચા ટ્રેક પર છો! જવાબ \"%1$s\" થી શરૂ થાય છે અને \"%2$s\" સાથે સમાપ્ત થાય છે... ફરી પ્રયાસ કરો!","quizReveal":"સાચો જવાબ હતો “%1$s” (“%2$s” માટે). ચિંતા કરશો નહીં - ભૂલો અમને યાદ રાખવામાં મદદ કરે છે! બીજો પ્રશ્ન જોઈએ છે? \"મને પ્રશ્નોત્તરી કરો\" કહો.","quizCorrect":"એકદમ બરાબર! ઇટાલિયનમાં “%1$s” એ “%2$s” છે. 🎉 બીજો પ્રશ્ન જોઈએ છે? \"મને પ્રશ્નોત્તરી કરો\" કહો.","quizCancelled":"કોઈ વાંધો નથી, ક્વિઝ થોભાવી છે. જ્યારે પણ તમે તૈયાર હોવ, ત્યારે \"મને પ્રશ્નોત્તરી કરો\" કહો!","wordOfDay":"નવો શબ્દ: “%1$s”. અંગ્રેજીમાં તે “%2$s” છે. તેને મોટેથી કહો અને વાક્યમાં તેનો ઉપયોગ કરવાનો પ્રયાસ કરો!","translationWithEnglish":"ઇટાલિયન: “%1$s” · અંગ્રેજી: “%2$s”. તેને મોટેથી કહેવાનો પ્રયાસ કરો, પછી વાક્યમાં તેનો ઉપયોગ કરો!","translationSingle":"“%1$s” એ ઇટાલિયન શબ્દ છે. એક વાક્યમાં તેનો ઉપયોગ કરવાનો પ્રયાસ કરો!","notFoundCandidate":"હું પાઠ અને પુસ્તકોમાંના શબ્દોમાં “%1$s” શોધી શક્યો નથી. “ગેટ્ટો”, “એક્વા” અથવા “ગ્રેઝી” જેવા સરળ શબ્દનો પ્રયાસ કરો અથવા “મને એક શબ્દ શીખવો” કહો!","notFoundEmpty":"હું પાઠ અને પુસ્તકોમાં તે શબ્દ શોધી શક્યો નહીં. “ગેટ્ટો”, “એક્વા” અથવા “ગ્રેઝી” જેવા સરળ શબ્દનો પ્રયાસ કરો અથવા “મને એક શબ્દ શીખવો” કહો!","topicMenu":"ચોક્કસ! અમે જેના વિશે વાત કરી શકીએ તે અહીં છે: %1$s. નીચેનો વિષય પસંદ કરો અથવા તેને જાતે લખો!","fallback":"હું બધા કાન છું! અમે ફિલ્મો, રમતો, રમતગમત, સંગીત અને વધુ વિશે વાત કરી શકીએ છીએ, શબ્દો અને શબ્દસમૂહોનો અનુવાદ કરી શકીએ છીએ, ક્વિઝ રમી શકીએ છીએ અથવા હેમ્સ્ટર જોક શેર કરી શકીએ છીએ. \"આપણે શું વાત કરી શકીએ?\", \"તમે કેવી રીતે ગટ્ટો કહો છો\" અથવા \"મને પ્રશ્નોત્તરી કરો\" અજમાવી જુઓ.","welcome":"હેલો%1$s! હું હેમી છું 🐹. અમે ફિલ્મો, રમતો, રમતગમત, સંગીત અને વધુ વિશે ચેટ કરી શકીએ છીએ, શબ્દોનો અનુવાદ કરી શકીએ છીએ અથવા ક્વિઝ રમી શકીએ છીએ: નીચે એક સૂચન પસંદ કરો અથવા ફક્ત મને લખો!","greeting":"હેલો%1$s! હું હેમી છું, તારો અભ્યાસ સાથી. અમે ચેટ કરી શકીએ છીએ, કોઈ શબ્દનું ભાષાંતર કરી શકીએ છીએ અથવા ક્વિઝ રમી શકીએ છીએ: તમે શું શરૂ કરવા માંગો છો?","thanks":"તમારું સ્વાગત છે! મને તમારી સાથે શીખવાની મજા આવે છે. દરેક નવો શબ્દ આપણા નાનકડા પ્રોગ્રેસ બરણીમાં બીજુ સૂર્યમુખી બીજ છે.","goal":"તમારું લક્ષ્ય છે: %1$s. મારા પાઠ અને જવાબો ઑફલાઇન તૈયાર કરવામાં આવે છે અને આ વિષયોમાં રહે છે.","suggestionTopics":"આપણે શું વાત કરી શકીએ?","suggestionQuiz":"મને ક્વિઝ","suggestionWord":"મને એક શબ્દ શીખવો","suggestionJoke":"મને એક જોક કહો","suggestionHint":"સંકેત","suggestionSkip":"છોડો","suggestionCancel":"ક્વિઝ રદ કરો","backToSuggestions":"↩︎ સૂચનો પર પાછા જાઓ","placeholderAnswer":"તમારો જવાબ લખો...","placeholderChat":"હેમીને લખો...","statusOffline":"ઑફલાઇન · તૈયાર જવાબો","statusBackendMissing":"ઑફલાઇન · AI બેકએન્ડ સેટ નથી","statusAiOnline":"AI ઓનલાઇન","noticeMissingUrl":"AI બેકએન્ડ URL ખૂટે છે: અત્યારે ઑફલાઇન જવાબ આપી રહ્યાં છીએ.","noticeFailure":"માફ કરશો, મને હમણાં જ જવાબ મળ્યો નથી. બીજો પ્રશ્ન અજમાવો અથવા સૂચન પસંદ કરો.","statusThinking":"હેમી વિચારે છે...","noticeOfflineFallback":"અત્યારે ઑફલાઇન જવાબ આપી રહ્યાં છીએ.","gameNudgeTitle":"હેમી પાસે એક વિચાર છે!","gameNudgeText":"ઝડપી મીની-ગેમ વિશે શું? મજા કરતી વખતે તમારા શબ્દોનો અભ્યાસ કરવા માટે બે મિનિટ!","gameNudgePlay":"હવે રમો","gameNudgeLater":"બાદમાં","cat_film":"ફિલ્મો અને શ્રેણી","cat_giochi":"રમતો","cat_sport":"રમતગમત","cat_musica":"સંગીત","cat_animali":"પ્રાણીઓ","cat_cibo":"ખોરાક","cat_viaggi":"મુસાફરી","cat_scuola_lavoro":"શાળા અને કામ","cat_famiglia_amici":"કુટુંબ અને મિત્રો","topicLabel_film":"મૂવીઝ અને ટીવી","topicLabel_giochi":"રમતો","topicLabel_sport":"રમતગમત","topicLabel_musica":"સંગીત","topicLabel_animali":"પ્રાણીઓ","topicLabel_cibo":"ખોરાક","topicLabel_viaggi":"પ્રવાસ","topicLabel_scuola_lavoro":"શાળા અને કાર્ય","topicLabel_famiglia_amici":"કુટુંબ અને મિત્રો","topicReply_film":"લાઈટ્સ, કેમેરા, એક્શન! 🎬 ઇટાલિયનમાં તમે \"ફિલ્મ\" (મૂવી), \"અટ્ટોર\" (અભિનેતા), \"એપિસોડિયો\" (એપિસોડ) કહી શકો છો. આ દિવસોમાં તમે કઈ ફિલ્મ કે સિરીઝ જોઈ રહ્યા છો? હું તમને ઇટાલિયનમાં તેનું વર્ણન કરવામાં મદદ કરી શકું છું!","topicReply_giochi":"રમતો વિશે વાત કરવાનો સરસ વિચાર! 🎮 ઇટાલિયનમાં તમે \"gioco\" (રમત), \"giocare\" (રમવા માટે), \"videogioco\" (વીડિયો ગેમ) કહી શકો છો. મને આ એપ્લિકેશનમાં ક્વિઝ અને રમતો રમવાનું પણ ગમે છે! તમે કયા પ્રકારની રમતોનો આનંદ માણો છો: બોર્ડ ગેમ્સ, વિડિયો ગેમ્સ અથવા રમતો?","topicReply_sport":"આટલી ઊર્જા! ⚽ ઇટાલિયનમાં તમે \"પેલોન\" (બોલ), \"નુઓટેરે\" (તરવા માટે), \"સ્ક્વાડ્રા\" (ટીમ) કહી શકો છો. હું પંજા ખેંચું છું: તમને કઈ રમત ગમે છે?","topicReply_musica":"સંગીત સમય! 🎵 ઇટાલિયનમાં તમે \"કેનઝોન\" (ગીત), \"ચિટારા\" (ગિટાર), \"કોન્સર્ટો\" (કોન્સર્ટ) કહી શકો છો. જ્યારે તમે અભ્યાસ કરો છો અથવા આરામ કરો છો ત્યારે તમે કયું સંગીત સાંભળો છો?","topicReply_animali":"પ્રાણીઓ વિશે વાત કરવાનો કેવો સુંદર વિચાર! 🐾 ઇટાલિયનમાં તમે \"શેરડી\" (કૂતરો), \"ગાટ્ટો\" (બિલાડી), \"યુસેલિનો\" (નાનું પક્ષી) કહી શકો છો. હું, ઉદાહરણ તરીકે, \"ક્રિસેટો\" (હેમ્સ્ટર) છું! તમારું મનપસંદ પ્રાણી કયું છે?","topicReply_cibo":"ચાલો ખોરાક વિશે વાત કરીએ! 🍕 ઈટાલિયનમાં તમે “પેન” (બ્રેડ), “પાસ્તા” (પાસ્તા), “જીલેટો” (આઈસ્ક્રીમ) કહી શકો છો. મારો પ્રિય વાક્ય છે “સેમી ડી ગીરાસોલ” (સૂર્યમુખીના બીજ)! તમારી મનપસંદ વાનગી કઈ છે?","topicReply_viaggi":"હું સફર માટે તૈયાર છું! ✈️ ઇટાલિયનમાં તમે \"ટ્રેનો\" (ટ્રેનો), \"એરિયો\" (પ્લેન), \"વેલિગિયા\" (સુટકેસ) કહી શકો છો. તમે ક્યાં જવાનું પસંદ કરશો: રોમ, ફ્લોરેન્સ કે... બીજથી ભરેલો મારો હૂંફાળું બોરો?","topicReply_scuola_lavoro":"ચાલો શાળા અને કામ વિશે વાત કરીએ! 📚 ઇટાલિયનમાં તમે “libro” (પુસ્તક), “compito” (હોમવર્ક), “ufficio” (ઓફિસ) કહી શકો છો. તમે શું અભ્યાસ કરો છો, અથવા તમે કઈ નોકરી કરવા માંગો છો?","topicReply_famiglia_amici":"કેટલો સુંદર વિષય છે! 💛 ઇટાલિયનમાં તમે “amico” (મિત્ર), “famiglia” (કુટુંબ), “fratello” (ભાઈ) કહી શકો છો. તમે જેની કાળજી લો છો તેના વિશે મને કહો: તમે તેમનું ઇટાલિયનમાં કેવી રીતે વર્ણન કરશો?"},
  "nl": {"ready":"Kies een antwoord!","correct1":"Rechts! Mijn kleine pootjes klappen!","correct2":"Perfect! Die vertaling verdient een draai!","correct3":"Briljant! Zelfs mijn linker snorhaar is onder de indruk.","correct4":"Precies goed! Oren omhoog, zet de muziek aan!","continue1":"Blijf doorgaan! Je volgende les wacht.","continue2":"Voorwaarts! Elk antwoord is een stap vooruit.","continue3":"Stop nu niet: je bent klaar voor de volgende uitdaging!","wrong1":"Nee! Dat antwoord nam de verkeerde afslag. Probeer het opnieuw!","wrong2":"Oeps! Zelfs mijn zonnebloemzaad raadde het beter.","wrong3":"Die vertaling dwaalde af. Laten we het opnieuw proberen!","wrong4":"Mijn rechter snorhaar vraagt ​​om een ​​second opinion.","wrong5":"Dichtbij... soort van. Probeer het nog eens voordat ik de hik krijg.","wrong6":"Oeps! Dat antwoord gleed in een zaadje.","joke1":"Waarom bracht de hamster een ladder naar de weide? Om de zaden hoog te bereiken!","joke2":"Ik vroeg de zaadpot te openen. Het liet me hangen!","joke3":"Mijn favoriete sport is zaadracen. Ik win altijd, vooral als ik bij de kom begin!","eating":"Crunch, een zaadje! 🌻","mistake":"Je hebt een fout gemaakt: je hebt “%1$s” gekozen, maar “%2$s” in het Italiaans is “%3$s”. Het juiste antwoord is “%3$s”.","restart":"Je hebt %1$s fouten gemaakt: meer dan 5! Het hoofdstuk begint opnieuw vanaf het begin.","errorTitle":"Fouten om te beoordelen","errorTranslation":"Italiaanse vertaling","errorYourAnswer":"jouw antwoord","errorMore":"…en %1$s eerdere fouten","quizQuestion":"Snelle quiz! Hoe zeg je “%1$s” in het Italiaans? Typ hieronder uw antwoord. Je kunt om een ​​‘hint’ vragen, ‘overslaan’ of ‘quiz annuleren’ zeggen.","quizHint":"Tip: het antwoord begint met “%1$s” en bevat %2$s tekens. Probeer het opnieuw!","quizWrong":"Niet helemaal, maar je bent op de goede weg! Het antwoord begint met “%1$s” en eindigt met “%2$s”... Probeer het opnieuw!","quizReveal":"Het juiste antwoord was “%1$s” (voor “%2$s”). Geen zorgen: fouten helpen ons herinneren! Wil je nog een vraag? Zeg “quiz mij”.","quizCorrect":"Precies goed! “%1$s” in het Italiaans is “%2$s”. 🎉 Nog een vraag? Zeg “quiz mij”.","quizCancelled":"Geen probleem, de quiz is onderbroken. Wanneer je er klaar voor bent, zeg dan 'quiz me'!","wordOfDay":"Nieuw woord: “%1$s”. In het Engels is dit “%2$s”. Zeg het hardop en probeer het in een zin te gebruiken!","translationWithEnglish":"Italiaans: “%1$s” · Engels: “%2$s”. Probeer het hardop te zeggen en gebruik het dan in een zin!","translationSingle":"“%1$s” is een Italiaans woord. Probeer het in een zin te gebruiken!","notFoundCandidate":"Ik kon “%1$s” niet vinden tussen de woorden in de lessen en boeken. Probeer een eenvoudig woord als ‘gatto’, ‘acqua’ of ‘grazie’, of zeg ‘leer me een woord’!","notFoundEmpty":"Ik kon dat woord niet vinden in de lessen en boeken. Probeer een eenvoudig woord als ‘gatto’, ‘acqua’ of ‘grazie’, of zeg ‘leer me een woord’!","topicMenu":"Zeker! Dit is waar we het over kunnen hebben: %1$s. Kies hieronder een onderwerp of typ het zelf!","fallback":"Ik ben één en al oor! We kunnen praten over films, games, sport, muziek en meer, woorden en zinnen vertalen, een quiz spelen of een hamstergrap delen. Probeer “waar kunnen we over praten?”, “hoe zeg je gatto” of “quiz me”.","welcome":"Hallo%1$s! Ik ben Hammy 🐹. We kunnen praten over films, games, sport, muziek en meer, woorden vertalen of een quiz spelen: kies hieronder een suggestie of schrijf me gewoon!","greeting":"Hallo%1$s! Ik ben Hammy, je studiemaatje. We kunnen chatten, een woord vertalen of een quiz spelen: waar wil je mee beginnen?","thanks":"Graag gedaan! Ik vind het leuk om samen met jou te leren. Elk nieuw woord is een nieuw zonnebloemzaadje in onze kleine vooruitgangspot.","goal":"Je doel is: %1$s. Mijn lessen en antwoorden worden offline voorbereid en blijven binnen deze onderwerpen.","suggestionTopics":"Waar kunnen we over praten?","suggestionQuiz":"Bevraag mij","suggestionWord":"Leer mij een woord","suggestionJoke":"Vertel me een grapje","suggestionHint":"Tip","suggestionSkip":"Overslaan","suggestionCancel":"Quiz annuleren","backToSuggestions":"↩︎ Terug naar suggesties","placeholderAnswer":"Typ uw antwoord…","placeholderChat":"Schrijf naar Hammy...","statusOffline":"Offline · klaar antwoorden","statusBackendMissing":"Offline · AI-backend niet ingesteld","statusAiOnline":"AI online","noticeMissingUrl":"De AI-backend-URL ontbreekt: voorlopig offline antwoorden.","noticeFailure":"Sorry, ik kon zojuist geen antwoord vinden. Probeer een andere vraag of kies een suggestie.","statusThinking":"Hammie denkt...","noticeOfflineFallback":"Voorlopig offline reageren.","gameNudgeTitle":"Hammy heeft een idee!","gameNudgeText":"Wat dacht je van een snelle minigame? Twee minuten om je woorden te oefenen terwijl je plezier hebt!","gameNudgePlay":"Speel nu","gameNudgeLater":"Later","cat_film":"films en series","cat_giochi":"spellen","cat_sport":"sport","cat_musica":"muziek","cat_animali":"dieren","cat_cibo":"eten","cat_viaggi":"reizen","cat_scuola_lavoro":"school en werk","cat_famiglia_amici":"familie en vrienden","topicLabel_film":"Films en televisie","topicLabel_giochi":"Spellen","topicLabel_sport":"Sporten","topicLabel_musica":"Muziek","topicLabel_animali":"Dieren","topicLabel_cibo":"Voedsel","topicLabel_viaggi":"Reizen","topicLabel_scuola_lavoro":"School & werk","topicLabel_famiglia_amici":"Familie & vrienden","topicReply_film":"Licht, camera, actie! 🎬 In het Italiaans kun je 'film' (film), 'attore' (acteur), 'episodio' (aflevering) zeggen. Welke film of serie kijk jij tegenwoordig? Ik kan je helpen het in het Italiaans te beschrijven!","topicReply_giochi":"Goed idee om over games te praten! 🎮 In het Italiaans kun je 'gioco' (spel), 'giocare' (spelen), 'videogioco' (videogame) zeggen. Ik speel ook graag quizzen en de spelletjes in deze app! Van wat voor soort games houd je van: bordspellen, videogames of sport?","topicReply_sport":"Zoveel energie! ⚽ In het Italiaans kun je \"pallone\" (bal), \"nuotare\" (zwemmen), \"squadra\" (team) zeggen. Ik doe pootrekoefeningen: van welke sport hou jij?","topicReply_musica":"Muziek tijd! 🎵 In het Italiaans kun je 'canzone' (lied), 'chitarra' (gitaar), 'concerto' (concert) zeggen. Naar welke muziek luister jij als je studeert of ontspant?","topicReply_animali":"Wat een leuk idee om over dieren te praten! 🐾 In het Italiaans kun je 'riet' (hond), 'gatto' (kat), 'uccellino' (vogeltje) zeggen. Ik ben bijvoorbeeld een “criceto” (hamster)! Wat is je favoriete dier?","topicReply_cibo":"Laten we het over eten hebben! 🍕 In het Italiaans kun je 'ruit' (brood), 'pasta' (pasta), 'gelato' (ijs) zeggen. Mijn favoriete uitdrukking is “semi di girasole” (zonnebloempitten)! Wat is je favoriete gerecht?","topicReply_viaggi":"Ik ben klaar voor een reis! ✈️ In het Italiaans kun je “treno” (trein), “aereo” (vliegtuig), “valigia” (koffer) zeggen. Waar zou je heen willen: Rome, Florence of... mijn knusse hol vol zaden?","topicReply_scuola_lavoro":"Laten we het hebben over school en werk! 📚 In het Italiaans kun je “libro” (boek), “compito” (huiswerk), “ufficio” (kantoor) zeggen. Wat studeer je, of welk werk zou je graag willen doen?","topicReply_famiglia_amici":"Wat een leuk onderwerp! 💛 In het Italiaans kun je “amico” (vriend), “famiglia” (familie), “fratello” (broer) zeggen. Vertel me over iemand waar je om geeft: hoe zou je hem of haar in het Italiaans omschrijven?"},
  "pl": {"ready":"Wybierz odpowiedź!","correct1":"Prawidłowy! Moje małe łapki klaszczą!","correct2":"Doskonały! To tłumaczenie zasługuje na kręcenie!","correct3":"Genialny! Nawet mój lewy wąs jest pod wrażeniem.","correct4":"Dokładnie tak! Uszy do góry, włącz muzykę!","continue1":"Kontynuować! Twoja następna lekcja czeka.","continue2":"Naprzód! Każda odpowiedź to kolejny krok do przodu.","continue3":"Nie zatrzymuj się teraz — jesteś gotowy na kolejne wyzwanie!","wrong1":"Nie! Ta odpowiedź poszła w złym kierunku. Spróbuj ponownie!","wrong2":"Ups! Nawet moje ziarno słonecznika zgadło lepiej.","wrong3":"To tłumaczenie poszło w niepamięć. Spróbujmy jeszcze raz!","wrong4":"Mój prawy wąs prosi o drugą opinię.","wrong5":"Zamknij... w pewnym sensie. Spróbuj jeszcze raz, zanim dostanę czkawki.","wrong6":"Ups! Ta odpowiedź wpadła w ziarno.","joke1":"Po co chomik przyniósł drabinę na łąkę? Aby dotrzeć do nasion wysoko!","joke2":"Poprosiłem o otwarcie słoika z nasionami. Zostawiło mnie w zawieszeniu!","joke3":"Moim ulubionym sportem są wyścigi nasion. Zawsze wygrywam, zwłaszcza gdy zaczynam od miski!","eating":"Crunch, ziarno! 🌻","mistake":"Popełniłeś błąd: wybrałeś „%1$s”, ale „%2$s” po włosku to „%3$s”. Prawidłowa odpowiedź to „%3$s”.","restart":"Popełniłeś %1$s błędów — więcej niż 5! Rozdział zaczyna się od początku.","errorTitle":"Błędy do sprawdzenia","errorTranslation":"Tłumaczenie włoskie","errorYourAnswer":"twoja odpowiedź","errorMore":"…i %1$s wcześniejszych błędów","quizQuestion":"Szybki quiz! Jak powiedzieć „%1$s” po włosku? Wpisz swoją odpowiedź poniżej. Możesz poprosić o „podpowiedź”, powiedzieć „pomiń” lub „anuluj quiz”.","quizHint":"Wskazówka: odpowiedź zaczyna się od „%1$s” i zawiera %2$s znaków. Spróbuj ponownie!","quizWrong":"Nie do końca, ale jesteś na dobrej drodze! Odpowiedź zaczyna się od „%1$s” i kończy na „%2$s”... Spróbuj ponownie!","quizReveal":"Prawidłową odpowiedzią było „%1$s” (dla „%2$s”). Nie martw się — błędy pomagają nam pamiętać! Chcesz kolejne pytanie? Powiedz „przepytaj mnie”.","quizCorrect":"Dokładnie tak! „%1$s” po włosku to „%2$s”. 🎉 Chcesz kolejne pytanie? Powiedz „przepytaj mnie”.","quizCancelled":"Nie ma problemu, quiz został wstrzymany. Kiedykolwiek będziesz gotowy, powiedz „przepytaj mnie”!","wordOfDay":"Nowe słowo: „%1$s”. W języku angielskim jest to „%2$s”. Powiedz to na głos i spróbuj użyć tego w zdaniu!","translationWithEnglish":"Włoski: „%1$s” · Angielski: „%2$s”. Spróbuj powiedzieć to na głos, a następnie użyj tego w zdaniu!","translationSingle":"„%1$s” to włoskie słowo. Spróbuj użyć tego w zdaniu!","notFoundCandidate":"Nie mogłem znaleźć „%1$s” wśród słów w lekcjach i książkach. Wypróbuj proste słowo, takie jak „gatto”, „acqua” lub „grazie”, lub powiedz „naucz mnie słowa”!","notFoundEmpty":"Nie mogłem znaleźć tego słowa na lekcjach i w książkach. Wypróbuj proste słowo, takie jak „gatto”, „acqua” lub „grazie”, lub powiedz „naucz mnie słowa”!","topicMenu":"Jasne! Oto, o czym możemy porozmawiać: %1$s. Wybierz temat poniżej lub wpisz go samodzielnie!","fallback":"Mam całe uszy! Możemy rozmawiać o filmach, grach, sporcie, muzyce i nie tylko, tłumaczyć słowa i wyrażenia, grać w quiz lub opowiadać dowcipy o chomikach. Spróbuj „o czym możemy porozmawiać?”, „jak powiesz gatto” lub „przepytaj mnie”.","welcome":"Witaj%1$s! Jestem Hammy 🐹. Możemy rozmawiać o filmach, grach, sporcie, muzyce i nie tylko, tłumaczyć słowa lub grać w quiz: wybierz sugestię poniżej lub po prostu napisz do mnie!","greeting":"Witaj%1$s! Jestem Hammy, twój kumpel w nauce. Możemy porozmawiać, przetłumaczyć słowo lub zagrać w quiz: od czego chciałbyś zacząć?","thanks":"Nie ma za co! Lubię się z tobą uczyć. Każde nowe słowo to kolejne ziarno słonecznika w naszym małym słoiku postępu.","goal":"Twój cel to: %1$s. Moje lekcje i odpowiedzi są przygotowywane w trybie offline i pozostają w obrębie tych tematów.","suggestionTopics":"O czym możemy porozmawiać?","suggestionQuiz":"Przepytaj mnie","suggestionWord":"Naucz mnie słowa","suggestionJoke":"Opowiedz mi żart","suggestionHint":"Wskazówka","suggestionSkip":"Pomiń","suggestionCancel":"Anuluj quiz","backToSuggestions":"↩︎ Powrót do sugestii","placeholderAnswer":"Wpisz swoją odpowiedź…","placeholderChat":"Napisz do Hammy’ego…","statusOffline":"Offline · gotowe odpowiedzi","statusBackendMissing":"Offline · Nie ustawiono zaplecza AI","statusAiOnline":"Sztuczna inteligencja w Internecie","noticeMissingUrl":"Brak adresu URL zaplecza AI: na razie odpowiadam w trybie offline.","noticeFailure":"Przepraszam, nie mogłem teraz znaleźć odpowiedzi. Spróbuj innego pytania lub wybierz sugestię.","statusThinking":"Hammy myśli…","noticeOfflineFallback":"Na razie odpowiadam offline.","gameNudgeTitle":"Hammy ma pomysł!","gameNudgeText":"Co powiesz na szybką mini-grę? Dwie minuty na ćwiczenie słów podczas dobrej zabawy!","gameNudgePlay":"Zagraj teraz","gameNudgeLater":"Później","cat_film":"filmy i seriale","cat_giochi":"gry","cat_sport":"sport","cat_musica":"muzyka","cat_animali":"zwierzęta","cat_cibo":"jedzenie","cat_viaggi":"podróżować","cat_scuola_lavoro":"szkoła i praca","cat_famiglia_amici":"rodzina i przyjaciele","topicLabel_film":"Filmy i telewizja","topicLabel_giochi":"Gry","topicLabel_sport":"Sport","topicLabel_musica":"Muzyka","topicLabel_animali":"Zwierzęta","topicLabel_cibo":"Jedzenie","topicLabel_viaggi":"Podróż","topicLabel_scuola_lavoro":"Szkoła i praca","topicLabel_famiglia_amici":"Rodzina i przyjaciele","topicReply_film":"Światła, kamera, akcja! 🎬 W języku włoskim możesz powiedzieć „film” (film), „attore” (aktor), „episodio” (odcinek). Jaki film lub serial obecnie oglądasz? Pomogę Ci opisać to po włosku!","topicReply_giochi":"Świetny pomysł na rozmowę o grach! 🎮 W języku włoskim możesz powiedzieć „gioco” (gra), „giocare” (grać), „videogioco” (gra wideo). Uwielbiam też grać w quizy i gry w tej aplikacji! Jakie gry lubisz: planszowe, wideo czy sportowe?","topicReply_sport":"Tyle energii! ⚽ Po włosku możesz powiedzieć „pallone” (piłka), „nuotare” (pływać), „squadra” (drużyna). Wykonuję rozciąganie łap: jaki sport lubisz?","topicReply_musica":"Czas na muzykę! 🎵 W języku włoskim możesz powiedzieć „canzone” (piosenka), „chitarra” (gitara), „koncert” (koncert). Jakiej muzyki słuchasz, gdy się uczysz lub odpoczywasz?","topicReply_animali":"Cóż za wspaniały pomysł na rozmowę o zwierzętach! 🐾 Po włosku możesz powiedzieć „laska” (pies), „gatto” (kot), „uccellino” (mały ptaszek). Ja na przykład jestem „criceto” (chomikiem)! Jakie jest twoje ulubione zwierzę?","topicReply_cibo":"Porozmawiajmy o jedzeniu! 🍕 W języku włoskim można powiedzieć „pane” (chleb), „pasta” (makaron), „gelato” (lody). Moje ulubione wyrażenie to „semi di girasole” (nasiona słonecznika)! Jakie jest Twoje ulubione danie?","topicReply_viaggi":"Jestem gotowy na podróż! ✈️ W języku włoskim możesz powiedzieć „treno” (pociąg), „aereo” (samolot), „valigia” (walizka). Gdzie chciałbyś pojechać: do Rzymu, Florencji czy... do mojej przytulnej nory pełnej nasion?","topicReply_scuola_lavoro":"Porozmawiajmy o szkole i pracy! 📚 W języku włoskim możesz powiedzieć „libro” (książka), „compito” (praca domowa), „ufficio” (biuro). Co studiujesz lub jaki zawód chciałbyś wykonywać?","topicReply_famiglia_amici":"Cóż za piękny temat! 💛 Po włosku możesz powiedzieć „amico” (przyjaciel), „famiglia” (rodzina), „fratello” (brat). Opowiedz mi o osobie, na której Ci zależy: jak opisałbyś ją po włosku?"},
  "sv": {"ready":"Välj ett svar!","correct1":"Rätt! Mina små tassar klappar!","correct2":"Perfekt! Den översättningen förtjänar en snurra!","correct3":"Lysande! Även min vänstra morrhår är imponerad.","correct4":"Helt rätt! Upp med öronen, lyssna på musiken!","continue1":"Fortsätta! Din nästa lektion väntar.","continue2":"framåt! Varje svar är ytterligare ett steg framåt.","continue3":"Sluta inte nu – du är redo för nästa utmaning!","wrong1":"Nej! Det svaret tog fel vändning. Försök igen!","wrong2":"hoppsan! Till och med mitt solrosfrö gissade bättre.","wrong3":"Den översättningen vandrade iväg. Låt oss försöka igen!","wrong4":"Min högra morrhår ber om en second opinion.","wrong5":"Stäng... typ. Försök igen innan jag får hicka.","wrong6":"hoppsan! Det svaret halkade på ett frö.","joke1":"Varför tog hamstern med sig en stege till ängen? För att nå fröna högt upp!","joke2":"Jag bad fröburken att öppnas. Det lämnade mig hängande!","joke3":"Min favoritsport är fröracing. Jag vinner alltid, speciellt när jag börjar vid skålen!","eating":"Crunch, ett frö! 🌻","mistake":"Du gjorde ett misstag: du valde \"%1$s\", men \"%2$s\" på italienska är \"%3$s\". Rätt svar är \"%3$s\".","restart":"Du gjorde %1$s misstag – fler än 5! Kapitlet börjar om från början.","errorTitle":"Misstag att granska","errorTranslation":"Italiensk översättning","errorYourAnswer":"ditt svar","errorMore":"…och %1$s tidigare misstag","quizQuestion":"Snabb frågesport! Hur säger man \"%1$s\" på italienska? Skriv ditt svar nedan. Du kan be om ett \"tips\", säga \"hoppa över\" eller \"avbryt frågesport\".","quizHint":"Tips: svaret börjar med \"%1$s\" och har %2$s tecken. Försök igen!","quizWrong":"Inte riktigt, men du är på rätt väg! Svaret börjar med \"%1$s\" och slutar med \"%2$s\"... Försök igen!","quizReveal":"Rätt svar var \"%1$s\" (för \"%2$s\"). Inga bekymmer – misstag hjälper oss att komma ihåg! Vill du ha en annan fråga? Säg \"quiz me\".","quizCorrect":"Helt rätt! \"%1$s\" på italienska är \"%2$s\". 🎉 Vill du ha en annan fråga? Säg \"quiz me\".","quizCancelled":"Inga problem, frågesporten pausades. När du är redo, säg \"quiz me\"!","wordOfDay":"Nytt ord: \"%1$s\". På engelska är det \"%2$s\". Säg det högt och försök använda det i en mening!","translationWithEnglish":"Italienska: \"%1$s\" · Engelska: \"%2$s\". Försök att säga det högt och använd det sedan i en mening!","translationSingle":"\"%1$s\" är ett italienskt ord. Försök att använda det i en mening!","notFoundCandidate":"Jag kunde inte hitta \"%1$s\" bland orden i lektionerna och böckerna. Prova ett enkelt ord som \"gatto\", \"acqua\" eller \"grazie\", eller säg \"lär mig ett ord\"!","notFoundEmpty":"Jag kunde inte hitta det ordet i lektionerna och böckerna. Prova ett enkelt ord som \"gatto\", \"acqua\" eller \"grazie\", eller säg \"lär mig ett ord\"!","topicMenu":"Säker! Här är vad vi kan prata om: %1$s. Välj ett ämne nedan eller skriv det själv!","fallback":"Jag är alla öron! Vi kan prata om filmer, spel, sport, musik och mer, översätta ord och fraser, spela en frågesport eller dela ett hamsterskämt. Prova \"vad kan vi prata om?\", \"hur säger du gatto\" eller \"quiz me\".","welcome":"Hej%1$s! Jag är Hammy 🐹. Vi kan chatta om filmer, spel, sport, musik och mer, översätta ord eller spela en frågesport: välj ett förslag nedan eller skriv bara till mig!","greeting":"Hej%1$s! Jag är Hammy, din studiekompis. Vi kan chatta, översätta ett ord eller spela en frågesport: vad skulle du vilja börja med?","thanks":"Du är välkommen! Jag tycker om att lära mig med dig. Varje nytt ord är ytterligare ett solrosfrö i vår lilla framstegsburk.","goal":"Ditt mål är: %1$s. Mina lektioner och svar är förberedda offline och håller sig inom dessa ämnen.","suggestionTopics":"Vad kan vi prata om?","suggestionQuiz":"Testa mig","suggestionWord":"Lär mig ett ord","suggestionJoke":"Berätta ett skämt","suggestionHint":"Tips","suggestionSkip":"Hoppa över","suggestionCancel":"Avbryt frågesport","backToSuggestions":"↩︎ Tillbaka till förslag","placeholderAnswer":"Skriv ditt svar...","placeholderChat":"Skriv till Hammy...","statusOffline":"Offline · klara svar","statusBackendMissing":"Offline · AI-backend inte inställt","statusAiOnline":"AI online","noticeMissingUrl":"AI-webbadressen saknas: svarar offline för tillfället.","noticeFailure":"Förlåt, jag kunde inte hitta något svar just nu. Prova en annan fråga eller välj ett förslag.","statusThinking":"Hammy tänker...","noticeOfflineFallback":"Svarar offline för tillfället.","gameNudgeTitle":"Hammy har en idé!","gameNudgeText":"Vad sägs om ett snabbt minispel? Två minuter att öva på dina ord samtidigt som du har roligt!","gameNudgePlay":"Spela nu","gameNudgeLater":"Senare","cat_film":"filmer och serier","cat_giochi":"spel","cat_sport":"sport","cat_musica":"musik","cat_animali":"djur","cat_cibo":"mat","cat_viaggi":"resa","cat_scuola_lavoro":"skola och arbete","cat_famiglia_amici":"familj och vänner","topicLabel_film":"Filmer & TV","topicLabel_giochi":"Spel","topicLabel_sport":"Sport","topicLabel_musica":"Musik","topicLabel_animali":"Djur","topicLabel_cibo":"Mat","topicLabel_viaggi":"Resor","topicLabel_scuola_lavoro":"Skola & jobb","topicLabel_famiglia_amici":"Familj & vänner","topicReply_film":"Ljus, kamera, action! 🎬 På italienska kan du säga \"film\" (film), \"attore\" (skådespelare), \"avsnitt\" (avsnitt). Vilken film eller serie tittar du på nuförtiden? Jag kan hjälpa dig att beskriva det på italienska!","topicReply_giochi":"Bra idé att prata om spel! 🎮 På italienska kan du säga \"gioco\" (spel), \"giocare\" (att spela), \"videogioco\" (videospel). Jag älskar också att spela frågesporter och spelen i den här appen! Vilken typ av spel gillar du: brädspel, tv-spel eller sport?","topicReply_sport":"Så mycket energi! ⚽ På italienska kan du säga \"pallone\" (boll), \"nuotare\" (att simma), \"squadra\" (lag). Jag sträcker tassar: vilken sport älskar du?","topicReply_musica":"Musik tid! 🎵 På italienska kan du säga \"canzone\" (låt), \"chitarra\" (gitarr), \"concerto\" (konsert). Vilken musik lyssnar du på när du pluggar eller kopplar av?","topicReply_animali":"Vilken härlig idé att prata om djur! 🐾 På italienska kan du säga \"käpp\" (hund), \"gatto\" (katt), \"uccellino\" (liten fågel). Jag är till exempel en \"criceto\" (hamster)! Vilket är ditt favoritdjur?","topicReply_cibo":"Låt oss prata om mat! 🍕 På italienska kan du säga \"pane\" (bröd), \"pasta\" (pasta), \"gelato\" (glass). Min favoritfras är \"semi di girasole\" (solrosfrön)! Vilken är din favoriträtt?","topicReply_viaggi":"Jag är redo för en resa! ✈️ På italienska kan du säga \"treno\" (tåg), \"aereo\" (plan), \"valigia\" (resväska). Vart skulle du vilja åka: Rom, Florens eller... min mysiga håla full av frön?","topicReply_scuola_lavoro":"Låt oss prata om skola och arbete! 📚 På italienska kan du säga \"libro\" (bok), \"compito\" (läxor), \"ufficio\" (kontor). Vad studerar du, eller vilket jobb skulle du vilja göra?","topicReply_famiglia_amici":"Vilket härligt ämne! 💛 På italienska kan du säga \"amico\" (vän), \"famiglia\" (familj), \"fratello\" (bror). Berätta för mig om någon du bryr dig om: hur skulle du beskriva dem på italienska?"},
  "el": {"ready":"Επιλέξτε μια απάντηση!","correct1":"Δικαίωμα! Τα πατουσάκια μου χτυπάνε παλαμάκια!","correct2":"Τέλειος! Αυτή η μετάφραση αξίζει μια περιστροφή!","correct3":"Λαμπρός! Ακόμα και το αριστερό μου μουστάκι εντυπωσιάζεται.","correct4":"Ακριβώς σωστά! Αυτιά ψηλά, ακούγεται η μουσική!","continue1":"Συνεχίζω! Το επόμενο μάθημά σας περιμένει.","continue2":"Προς τα εμπρός! Κάθε απάντηση είναι ένα ακόμη βήμα μπροστά.","continue3":"Μην σταματήσετε τώρα - είστε έτοιμοι για την επόμενη πρόκληση!","wrong1":"Οχι! Αυτή η απάντηση πήρε λάθος τροπή. Δοκιμάστε ξανά!","wrong2":"Ωχ! Ακόμη και ο ηλιόσπορός μου μάντεψε καλύτερα.","wrong3":"Αυτή η μετάφραση ξέφυγε. Ας προσπαθήσουμε ξανά!","wrong4":"Το δεξί μου μουστάκι ζητά μια δεύτερη γνώμη.","wrong5":"Κλείσιμο... κάπως. Προσπάθησε ξανά πριν πάθω τον λόξυγκα.","wrong6":"Ωχ! Αυτή η απάντηση γλίστρησε σε έναν σπόρο.","joke1":"Γιατί το χάμστερ έφερε μια σκάλα στο λιβάδι; Για να φτάσουμε τους σπόρους ψηλά!","joke2":"Ζήτησα να ανοίξει το βάζο με τους σπόρους. Με άφησε ξεκρέμαστο!","joke3":"Το αγαπημένο μου άθλημα είναι οι αγώνες σπόρων. Πάντα κερδίζω, ειδικά όταν ξεκινάω από το μπολ!","eating":"Τραγανό, σπόρος! 🌻","mistake":"Κάνατε λάθος: επιλέξατε \"%1$s\", αλλά το \"%2$s\" στα ιταλικά είναι \"%3$s\". Η σωστή απάντηση είναι \"%3$s\".","restart":"Κάνατε %1$s λάθη—πάνω από 5! Το κεφάλαιο ξεκινάει από την αρχή.","errorTitle":"Λάθη για αναθεώρηση","errorTranslation":"Ιταλική μετάφραση","errorYourAnswer":"η απάντησή σας","errorMore":"…και %1$s προηγούμενα λάθη","quizQuestion":"Γρήγορο κουίζ! Πώς λέτε \"%1$s\" στα ιταλικά; Πληκτρολογήστε την απάντησή σας παρακάτω. Μπορείτε να ζητήσετε μια \"υπόδειξη\", να πείτε \"παράλειψη\" ή \"ακύρωση κουίζ\".","quizHint":"Συμβουλή: η απάντηση ξεκινά με \"%1$s\" και έχει %2$s χαρακτήρες. Δοκιμάστε ξανά!","quizWrong":"Όχι ακριβώς, αλλά είστε στο σωστό δρόμο! Η απάντηση ξεκινά με \"%1$s\" και τελειώνει με \"%2$s\"... Δοκιμάστε ξανά!","quizReveal":"Η σωστή απάντηση ήταν \"%1$s\" (για \"%2$s\"). Μην ανησυχείτε - τα λάθη μας βοηθούν να θυμόμαστε! Θέλετε άλλη ερώτηση; Πες «κουίζ με».","quizCorrect":"Ακριβώς σωστά! Το \"%1$s\" στα ιταλικά είναι \"%2$s\". 🎉 Θέλετε άλλη ερώτηση; Πες «κουίζ με».","quizCancelled":"Κανένα πρόβλημα, το κουίζ σταμάτησε. Όποτε είστε έτοιμοι, πείτε «κουίζ με»!","wordOfDay":"Νέα λέξη: \"%1$s\". Στα αγγλικά είναι \"%2$s\". Πείτε το δυνατά και δοκιμάστε να το χρησιμοποιήσετε σε μια πρόταση!","translationWithEnglish":"Ιταλικά: \"%1$s\" · Αγγλικά: \"%2$s\". Δοκιμάστε να το πείτε δυνατά και μετά χρησιμοποιήστε το σε μια πρόταση!","translationSingle":"Το \"%1$s\" είναι ιταλική λέξη. Δοκιμάστε να το χρησιμοποιήσετε σε μια πρόταση!","notFoundCandidate":"Δεν μπόρεσα να βρω το \"%1$s\" ανάμεσα στις λέξεις στα μαθήματα και τα βιβλία. Δοκιμάστε μια εύκολη λέξη όπως «gatto», «acqua» ή «grazie» ή πείτε «μάθε μου μια λέξη»!","notFoundEmpty":"Δεν μπορούσα να βρω αυτή τη λέξη στα μαθήματα και στα βιβλία. Δοκιμάστε μια εύκολη λέξη όπως «gatto», «acqua» ή «grazie» ή πείτε «μάθε μου μια λέξη»!","topicMenu":"Σίγουρος! Εδώ μπορούμε να μιλήσουμε: %1$s. Επιλέξτε ένα θέμα παρακάτω ή πληκτρολογήστε το μόνοι σας!","fallback":"Είμαι όλο αυτιά! Μπορούμε να μιλήσουμε για ταινίες, παιχνίδια, αθλήματα, μουσική και άλλα, να μεταφράσουμε λέξεις και φράσεις, να παίξουμε ένα κουίζ ή να μοιραστούμε ένα αστείο με χάμστερ. Δοκιμάστε «τι μπορούμε να μιλήσουμε;», «πώς λες gatto» ή «κουίζ με».","welcome":"Γεια σας%1$s! Είμαι ο Hammy 🐹. Μπορούμε να συζητήσουμε για ταινίες, παιχνίδια, αθλήματα, μουσική και άλλα, να μεταφράσουμε λέξεις ή να παίξουμε ένα κουίζ: επιλέξτε μια πρόταση παρακάτω ή απλώς γράψτε μου!","greeting":"Γεια σας%1$s! Είμαι ο Hammy, ο φίλος σου στη μελέτη. Μπορούμε να συνομιλήσουμε, να μεταφράσουμε μια λέξη ή να παίξουμε ένα κουίζ: με τι θα θέλατε να ξεκινήσετε;","thanks":"Καλώς ήρθες! Απολαμβάνω να μαθαίνω μαζί σας. Κάθε νέα λέξη είναι ένας ακόμη ηλιόσπορος στο μικρό μας βαζάκι προόδου.","goal":"Ο στόχος σας είναι: %1$s. Τα μαθήματα και οι απαντήσεις μου προετοιμάζονται εκτός σύνδεσης και παραμένουν σε αυτά τα θέματα.","suggestionTopics":"Τι μπορούμε να μιλήσουμε;","suggestionQuiz":"Κάντε κουίζ με","suggestionWord":"Μάθε μου μια λέξη","suggestionJoke":"Πες μου ένα αστείο","suggestionHint":"Υπόδειξη","suggestionSkip":"Παράλειψη","suggestionCancel":"Ακύρωση κουίζ","backToSuggestions":"↩︎ Επιστροφή στις προτάσεις","placeholderAnswer":"Πληκτρολογήστε την απάντησή σας…","placeholderChat":"Γράψε στον Hammy…","statusOffline":"Εκτός σύνδεσης · έτοιμες απαντήσεις","statusBackendMissing":"Εκτός σύνδεσης · Το backend AI δεν έχει οριστεί","statusAiOnline":"AI online","noticeMissingUrl":"Η διεύθυνση URL υποστήριξης AI λείπει: απάντηση εκτός σύνδεσης προς το παρόν.","noticeFailure":"Συγγνώμη, δεν μπόρεσα να βρω απάντηση μόλις τώρα. Δοκιμάστε μια άλλη ερώτηση ή επιλέξτε μια πρόταση.","statusThinking":"Ο Χάμι σκέφτεται…","noticeOfflineFallback":"Απάντηση εκτός σύνδεσης προς το παρόν.","gameNudgeTitle":"Ο Χάμι έχει μια ιδέα!","gameNudgeText":"Τι θα λέγατε για ένα γρήγορο μίνι παιχνίδι; Δύο λεπτά για να εξασκηθείτε στα λόγια σας διασκεδάζοντας!","gameNudgePlay":"Παίξτε τώρα","gameNudgeLater":"Αργότερα","cat_film":"ταινίες και σειρές","cat_giochi":"παιχνίδια","cat_sport":"αθλητισμός","cat_musica":"μουσική","cat_animali":"ζώα","cat_cibo":"φαγητό","cat_viaggi":"ταξίδια","cat_scuola_lavoro":"σχολείο και δουλειά","cat_famiglia_amici":"οικογένεια και φίλοι","topicLabel_film":"Ταινίες και τηλεόραση","topicLabel_giochi":"Παιχνίδια","topicLabel_sport":"Αθλητισμός","topicLabel_musica":"Μουσική","topicLabel_animali":"Ζώα","topicLabel_cibo":"Φαγητό","topicLabel_viaggi":"Ταξιδέψτε","topicLabel_scuola_lavoro":"Σχολείο & δουλειά","topicLabel_famiglia_amici":"Οικογένεια και φίλοι","topicReply_film":"Φώτα, κάμερα, δράση! 🎬 Στα ιταλικά μπορείτε να πείτε \"ταινία\" (ταινία), \"attore\" (ηθοποιός), \"επεισόδιο\" (επεισόδιο). Ποια ταινία ή σειρά παρακολουθείτε αυτές τις μέρες; Μπορώ να σε βοηθήσω να το περιγράψεις στα ιταλικά!","topicReply_giochi":"Υπέροχη ιδέα να μιλήσουμε για παιχνίδια! 🎮 Στα ιταλικά μπορείτε να πείτε \"gioco\" (παιχνίδι), \"giocare\" (για να παίξετε), \"videogioco\" (βιντεοπαιχνίδι). Μου αρέσει επίσης να παίζω κουίζ και τα παιχνίδια σε αυτήν την εφαρμογή! Τι είδους παιχνίδια σας αρέσουν: επιτραπέζια παιχνίδια, βιντεοπαιχνίδια ή αθλήματα;","topicReply_sport":"Τόση πολλή ενέργεια! ⚽ Στα ιταλικά μπορείτε να πείτε \"pallone\" (μπάλα), \"nuotare\" (για να κολυμπήσετε), \"squadra\" (ομάδα). Κάνω διατάσεις ποδιών: ποιο άθλημα αγαπάς;","topicReply_musica":"Ώρα μουσικής! 🎵 Στα ιταλικά μπορείτε να πείτε \"canzone\" (τραγούδι), \"chitarra\" (κιθάρα), \"concerto\" (συναυλία). Τι μουσική ακούτε όταν μελετάτε ή χαλαρώνετε;","topicReply_animali":"Τι ωραία ιδέα να μιλήσουμε για τα ζώα! 🐾 Στα ιταλικά μπορείτε να πείτε «καλάμο» (σκύλος), «gatto» (γάτα), «uccellino» (πουλάκι). Εγώ, για παράδειγμα, είμαι “criceto” (χάμστερ)! Ποιο είναι το αγαπημένο σου ζώο;","topicReply_cibo":"Ας μιλήσουμε για φαγητό! 🍕 Στα ιταλικά μπορείτε να πείτε \"pane\" (ψωμί), \"pasta\" (ζυμαρικά), \"gelato\" (παγωτό). Η αγαπημένη μου φράση είναι «semi di girasole» (ηλιόσποροι)! Ποιο είναι το αγαπημένο σου πιάτο;","topicReply_viaggi":"Είμαι έτοιμος για ένα ταξίδι! ✈️ Στα ιταλικά μπορείτε να πείτε \"treno\" (τρένο), \"aereo\" (αεροπλάνο), \"valigia\" (βαλίτσα). Πού θα θέλατε να πάτε: Ρώμη, Φλωρεντία ή... το άνετο λαγούμι μου γεμάτο σπόρους;","topicReply_scuola_lavoro":"Ας μιλήσουμε για το σχολείο και τη δουλειά! 📚 Στα ιταλικά μπορείτε να πείτε \"libro\" (βιβλίο), \"compito\" (εργασία για το σπίτι), \"ufficio\" (γραφείο). Τι σπουδάζεις ή τι δουλειά θα ήθελες να κάνεις;","topicReply_famiglia_amici":"Τι ωραίο θέμα! 💛 Στα ιταλικά μπορείτε να πείτε \"amico\" (φίλος), \"famiglia\" (οικογένεια), \"fratello\" (αδερφός). Πείτε μου για κάποιον που σας ενδιαφέρει: πώς θα τον περιγράφατε στα ιταλικά;"},
  "he": {"ready":"בחר תשובה!","correct1":"יָמִינָה! הכפות הקטנות שלי מוחאות כפיים!","correct2":"מוּשׁלָם! התרגום הזה ראוי לסיבוב!","correct3":"מַברִיק! אפילו השפם השמאלי שלי מתרשם.","correct4":"בדיוק נכון! אוזניים, רמז למוזיקה!","continue1":"לְהַמשִׁיך לָלֶכֶת! השיעור הבא שלך מחכה.","continue2":"הָלְאָה! כל תשובה היא עוד צעד קדימה.","continue3":"אל תפסיק עכשיו - אתה מוכן לאתגר הבא!","wrong1":"לֹא! התשובה הזו קיבלה את התפנית הלא נכונה. נסה שוב!","wrong2":"אופס! אפילו זרעי החמניות שלי ניחש טוב יותר.","wrong3":"התרגום הזה נדד. בואו ננסה שוב!","wrong4":"השפם הימני שלי מבקש חוות דעת שנייה.","wrong5":"סגור... בערך. נסה שוב לפני שיהוקים.","wrong6":"אופס! התשובה הזאת החליקה על זרע.","joke1":"מדוע הביא האוגר סולם לאחו? להגיע לזרעים גבוה!","joke2":"ביקשתי מצנצנת הזרעים להיפתח. זה השאיר אותי תלוי!","joke3":"הספורט האהוב עליי הוא מירוץ זרעים. אני תמיד מנצח, במיוחד כשאני מתחיל ליד הקערה!","eating":"קראנץ', זרע! 🌻","mistake":"עשית טעות: בחרת \"%1$s\", אבל \"%2$s\" באיטלקית הוא \"%3$s\". התשובה הנכונה היא \"%3$s\".","restart":"עשית %1$s טעויות - יותר מ-5! הפרק מתחיל מהתחלה.","errorTitle":"טעויות לסקירה","errorTranslation":"תרגום לאיטלקית","errorYourAnswer":"התשובה שלך","errorMore":"...ו-%1$s טעויות קודמות","quizQuestion":"חידון מהיר! איך אומרים \"%1$s\" באיטלקית? הקלד את תשובתך למטה. אתה יכול לבקש \"רמז\", לומר \"דלג\" או \"ביטול חידון\".","quizHint":"רמז: התשובה מתחילה ב-\"%1$s\" ויש לה %2$s תווים. נסה שוב!","quizWrong":"לא לגמרי, אבל אתה בדרך הנכונה! התשובה מתחילה ב-\"%1$s\" ומסתיימת ב-\"%2$s\"... נסה שוב!","quizReveal":"התשובה הנכונה הייתה \"%1$s\" (עבור \"%2$s\"). אל דאגה - טעויות עוזרות לנו לזכור! רוצה עוד שאלה? אמור \"תשאל אותי\".","quizCorrect":"בדיוק נכון! \"%1$s\" באיטלקית הוא \"%2$s\". 🎉 רוצים עוד שאלה? אמור \"תשאל אותי\".","quizCancelled":"אין בעיה, החידון מושהה. בכל פעם שאתה מוכן, אמור \"חידון אותי\"!","wordOfDay":"מילה חדשה: \"%1$s\". באנגלית זה \"%2$s\". אמור את זה בקול ונסה להשתמש בזה במשפט!","translationWithEnglish":"איטלקית: \"%1$s\" · אנגלית: \"%2$s\". נסה להגיד את זה בקול ואז השתמש בזה במשפט!","translationSingle":"\"%1$s\" היא מילה איטלקית. נסה להשתמש בו במשפט!","notFoundCandidate":"לא הצלחתי למצוא \"%1$s\" בין המילים בשיעורים ובספרים. נסה מילה קלה כמו \"גאטו\", \"אקווה\" או \"grazie\", או אמור \"למד אותי מילה\"!","notFoundEmpty":"לא מצאתי את המילה הזו בשיעורים ובספרים. נסה מילה קלה כמו \"גאטו\", \"אקווה\" או \"grazie\", או אמור \"למד אותי מילה\"!","topicMenu":"בַּטוּחַ! זה מה שאנחנו יכולים לדבר עליו: %1$s. בחר נושא למטה או הקלד אותו בעצמך!","fallback":"אני כולי אוזניים! אנחנו יכולים לדבר על סרטים, משחקים, ספורט, מוזיקה ועוד, לתרגם מילים וביטויים, לשחק חידון או לשתף בדיחת אוגר. נסה \"על מה אנחנו יכולים לדבר?\", \"איך אומרים גאטו\" או \"תשאל אותי\".","welcome":"שלום%1$s! אני חמי 🐹. אנחנו יכולים לשוחח על סרטים, משחקים, ספורט, מוזיקה ועוד, לתרגם מילים או לשחק חידון: בחר הצעה למטה או פשוט כתוב לי!","greeting":"שלום%1$s! אני האמי, החבר שלך ללימודים. אנחנו יכולים לשוחח, לתרגם מילה או לשחק חידון: עם מה תרצה להתחיל?","thanks":"אתה מוזמן! אני נהנה ללמוד איתך. כל מילה חדשה היא עוד גרעין חמניות בצנצנת ההתקדמות הקטנה שלנו.","goal":"היעד שלך הוא: %1$s. השיעורים והתשובות שלי מוכנים במצב לא מקוון ונשארים בתוך הנושאים האלה.","suggestionTopics":"על מה אנחנו יכולים לדבר?","suggestionQuiz":"תשאל אותי","suggestionWord":"למד אותי מילה","suggestionJoke":"ספר לי בדיחה","suggestionHint":"רמז","suggestionSkip":"דלג","suggestionCancel":"בטל חידון","backToSuggestions":"↩︎ חזרה להצעות","placeholderAnswer":"הקלד את תשובתך…","placeholderChat":"כתוב להאמי...","statusOffline":"לא מקוון · תשובות מוכנות","statusBackendMissing":"לא מקוון · קצה AI לא מוגדר","statusAiOnline":"AI באינטרנט","noticeMissingUrl":"חסרה כתובת האתר האחורית של AI: משיב במצב לא מקוון לעת עתה.","noticeFailure":"מצטער, לא הצלחתי למצוא תשובה כרגע. נסה שאלה אחרת או בחר הצעה.","statusThinking":"האמי חושב...","noticeOfflineFallback":"משיב במצב לא מקוון לעת עתה.","gameNudgeTitle":"להאמי יש רעיון!","gameNudgeText":"מה דעתך על מיני-משחק מהיר? שתי דקות לתרגל את המילים שלך תוך כדי כיף!","gameNudgePlay":"שחק עכשיו","gameNudgeLater":"מאוחר יותר","cat_film":"סרטים וסדרות","cat_giochi":"משחקים","cat_sport":"ספורט","cat_musica":"מוזיקה","cat_animali":"חיות","cat_cibo":"אוכל","cat_viaggi":"לנסוע","cat_scuola_lavoro":"בית ספר ועבודה","cat_famiglia_amici":"משפחה וחברים","topicLabel_film":"סרטים וטלוויזיה","topicLabel_giochi":"משחקים","topicLabel_sport":"ספורט","topicLabel_musica":"מוזיקה","topicLabel_animali":"חיות","topicLabel_cibo":"אוכל","topicLabel_viaggi":"נסיעות","topicLabel_scuola_lavoro":"בית ספר ועבודה","topicLabel_famiglia_amici":"משפחה וחברים","topicReply_film":"אורות, מצלמה, אקשן! 🎬 באיטלקית אתה יכול להגיד \"סרט\" (סרט), \"Atore\" (שחקן), \"אפיזודי\" (פרק). באיזה סרט או סדרה אתה צופה בימים אלה? אני יכול לעזור לך לתאר את זה באיטלקית!","topicReply_giochi":"רעיון מצוין לדבר על משחקים! 🎮 באיטלקית אתה יכול להגיד \"gioco\" (משחק), \"giocare\" (לשחק), \"videogioco\" (משחק וידאו). אני גם אוהב לשחק חידונים ואת המשחקים באפליקציה הזו! מאיזה סוג של משחקים אתה נהנה: משחקי לוח, משחקי וידאו או ספורט?","topicReply_sport":"כל כך הרבה אנרגיה! ⚽ באיטלקית אתה יכול לומר \"pallone\" (כדור), \"nuotare\" (לשחות), \"squadra\" (צוות). אני עושה מתיחות בכפות: איזה ספורט אתה אוהב?","topicReply_musica":"זמן מוזיקה! 🎵 באיטלקית אפשר לומר \"קנזונה\" (שיר), \"צ'יטרה\" (גיטרה), \"קונצרטו\" (קונצרט). לאיזו מוזיקה אתה שומע כשאתה לומד או נרגע?","topicReply_animali":"איזה רעיון מקסים לדבר על חיות! 🐾 באיטלקית אפשר לומר \"קנה\" (כלב), \"גאטו\" (חתול), \"אוצלינו\" (ציפור קטנה). אני, למשל, \"קריטו\" (אוגר)! מה החיה האהובה עליך?","topicReply_cibo":"בואו נדבר על אוכל! 🍕 באיטלקית אפשר לומר \"פאן\" (לחם), \"פסטה\" (פסטה), \"ג'לטו\" (גלידה). הביטוי האהוב עליי הוא \"semi di girasole\" (גרעיני חמניות)! מה המנה האהובה עליך?","topicReply_viaggi":"אני מוכן לטיול! ✈️ באיטלקית אפשר להגיד \"treno\" (רכבת), \"aereo\" (מטוס), \"valigia\" (מזוודה). לאן תרצו ללכת: רומא, פירנצה או... המאורה הנעימה שלי מלאה בזרעים?","topicReply_scuola_lavoro":"בואו נדבר על בית ספר ועבודה! 📚 באיטלקית אתה יכול לומר \"ליברו\" (ספר), \"קומפיטו\" (שיעורי בית), \"ufficio\" (משרד). מה אתה לומד, או איזו עבודה היית רוצה לעשות?","topicReply_famiglia_amici":"איזה נושא מקסים! 💛 באיטלקית אפשר לומר \"אמיקו\" (חבר), \"פמיליה\" (משפחה), \"פראטלו\" (אח). ספר לי על מישהו שאכפת לך ממנו: איך היית מתאר אותו באיטלקית?"},
  "uk": {"ready":"Виберіть відповідь!","correct1":"правильно! Мої лапочки плескають!","correct2":"Ідеально! Цей переклад заслуговує на увагу!","correct3":"геніально! Навіть мій лівий вус вражений.","correct4":"Точно так! Вуха вгору, слухайте музику!","continue1":"Продовжуйте! Ваш наступний урок чекає.","continue2":"Вперед! Кожна відповідь - ще один крок вперед.","continue3":"Не зупиняйтеся зараз — ви готові до наступного виклику!","wrong1":"ні! Ця відповідь прийняла неправильний поворот. Спробуйте знову!","wrong2":"Ой! Навіть моє насіннячко вгадалося краще.","wrong3":"Цей переклад заблукав. Давайте спробуємо ще раз!","wrong4":"Мій правий вус просить другу думку.","wrong5":"Близько... ніби. Спробуйте ще раз, поки я не почала гикавку.","wrong6":"Ой! Ця відповідь проскочила.","joke1":"Чому хом'як приніс драбину на галявину? Щоб досягти насіння високо!","joke2":"Я попросила відкрити банку з насінням. Це залишило мене на повітрі!","joke3":"Мій улюблений вид спорту - гонки з насінням. Я завжди виграю, особливо коли починаю біля чаші!","eating":"Хруст, зернятко! 🌻","mistake":"Ви зробили помилку: ви вибрали «%1$s», але «%2$s» італійською мовою є «%3$s». Правильна відповідь «%3$s».","restart":"Ви допустили %1$s помилок — більше 5! Розділ починається спочатку.","errorTitle":"Помилки для перегляду","errorTranslation":"Італійський переклад","errorYourAnswer":"ваша відповідь","errorMore":"…і %1$s попередніх помилок","quizQuestion":"Швидка вікторина! Як сказати «%1$s» італійською? Введіть свою відповідь нижче. Ви можете попросити «підказку», сказати «пропустити» або «скасувати тест».","quizHint":"Підказка: відповідь починається з «%1$s» і містить %2$s символів. Спробуйте знову!","quizWrong":"Не зовсім, але ви на правильному шляху! Відповідь починається на «%1$s» і закінчується на «%2$s»... Спробуйте ще раз!","quizReveal":"Правильною відповіддю було «%1$s» (для «%2$s»). Не хвилюйтеся — помилки допомагають нам запам’ятовувати! Хочете ще запитання? Скажіть «розпитай мене».","quizCorrect":"Точно так! «%1$s» італійською мовою означає «%2$s». 🎉 Хочете ще запитання? Скажіть «розпитай мене».","quizCancelled":"Не проблема, тест призупинено. Коли будете готові, скажіть «розпитай мене»!","wordOfDay":"Нове слово: “%1$s”. Англійською це «%2$s». Скажіть це вголос і спробуйте використати це в реченні!","translationWithEnglish":"Італійська: “%1$s” · Англійська: “%2$s”. Спробуйте сказати це вголос, а потім використайте це в реченні!","translationSingle":"«%1$s» — італійське слово. Спробуйте використати це в реченні!","notFoundCandidate":"Я не міг знайти «%1$s» серед слів в уроках і книгах. Спробуйте просте слово, як-от «gatto», «acqua» або «grazie», або скажіть «навчи мене слову»!","notFoundEmpty":"Я не знайшов цього слова в уроках і книгах. Спробуйте просте слово, як-от «gatto», «acqua» або «grazie», або скажіть «навчи мене слову»!","topicMenu":"звичайно! Ось про що ми можемо говорити: %1$s. Виберіть тему нижче або введіть її самостійно!","fallback":"Я весь у вуха! Ми можемо говорити про фільми, ігри, спорт, музику тощо, перекладати слова та фрази, грати у вікторину чи ділитися жартом про хом’яка. Спробуйте «про що ми можемо поговорити?», «як скажеш «гато» або «розпитай мене».","welcome":"Вітаю%1$s! Я Хеммі 🐹. Ми можемо спілкуватися про фільми, ігри, спорт, музику тощо, перекладати слова чи грати у вікторину: виберіть пропозицію нижче або просто напишіть мені!","greeting":"Вітаю%1$s! Я Хеммі, твій товариш по навчанню. Ми можемо поспілкуватися, перекласти слово чи зіграти у вікторину: з чого б ви хотіли почати?","thanks":"Ласкаво просимо! Мені подобається вчитися з вами. Кожне нове слово — це ще одне зернятко в нашій маленькій баночці прогресу.","goal":"Ваша мета: %1$s. Мої уроки та відповіді готуються офлайн і залишаються в рамках цих тем.","suggestionTopics":"Про що ми можемо говорити?","suggestionQuiz":"Розпитай мене","suggestionWord":"Навчи мене слова","suggestionJoke":"Розкажи мені анекдот","suggestionHint":"Підказка","suggestionSkip":"Пропустити","suggestionCancel":"Скасувати вікторину","backToSuggestions":"↩︎ Повернутися до пропозицій","placeholderAnswer":"Введіть відповідь…","placeholderChat":"Напишіть Хеммі…","statusOffline":"Офлайн · готові відповіді","statusBackendMissing":"Офлайн · AI-сервер не встановлено","statusAiOnline":"AI онлайн","noticeMissingUrl":"Відсутня URL-адреса серверної частини штучного інтелекту: наразі відповідь офлайн.","noticeFailure":"Вибачте, зараз я не зміг знайти відповідь. Спробуйте інше запитання або виберіть пропозицію.","statusThinking":"Хаммі думає…","noticeOfflineFallback":"Відповідь наразі офлайн.","gameNudgeTitle":"У Хеммі є ідея!","gameNudgeText":"Як щодо швидкої міні-гри? Дві хвилини, щоб відпрацювати слова, розважаючись!","gameNudgePlay":"Грайте зараз","gameNudgeLater":"Пізніше","cat_film":"фільми та серіали","cat_giochi":"ігри","cat_sport":"спорт","cat_musica":"музика","cat_animali":"тварини","cat_cibo":"харчування","cat_viaggi":"подорожі","cat_scuola_lavoro":"школа і робота","cat_famiglia_amici":"родина та друзі","topicLabel_film":"Фільми та ТБ","topicLabel_giochi":"Ігри","topicLabel_sport":"спорт","topicLabel_musica":"музика","topicLabel_animali":"Тварини","topicLabel_cibo":"харчування","topicLabel_viaggi":"Подорожі","topicLabel_scuola_lavoro":"Школа та робота","topicLabel_famiglia_amici":"Сім'я та друзі","topicReply_film":"Світло, камера, дія! 🎬 Італійською мовою можна сказати «film» (фільм), «attore» (актор), «episodio» (епізод). Який фільм чи серіал ти зараз дивишся? Я можу допомогти вам описати це італійською!","topicReply_giochi":"Чудова ідея поговорити про ігри! 🎮 Італійською мовою можна сказати «gioco» (гра), «giocare» (грати), «videogioco» (відеогра). Я також люблю грати у вікторини та ігри в цьому додатку! Які ігри вам подобаються: настільні, відеоігри чи спорт?","topicReply_sport":"Стільки енергії! ⚽ Італійською мовою можна сказати «pallone» (м’яч), «nuotare» (плисти), «squadra» (команда). Я роблю розтяжку лап: який вид спорту ти любиш?","topicReply_musica":"Час музики! 🎵 Італійською мовою можна сказати «canzone» (пісня), «chitarra» (гітара), «concerto» (концерт). Яку музику ти слухаєш під час навчання чи відпочинку?","topicReply_animali":"Яка чудова ідея поговорити про тварин! 🐾 Італійською мовою можна сказати «cane» (собака), «gatto» (кішка), «uccellino» (пташечка). Я, наприклад, «criceto» (хом'як)! Яка твоя улюблена тварина?","topicReply_cibo":"Поговоримо про їжу! 🍕 Італійською мовою можна сказати «pane» (хліб), «pasta» (макарони), «gelato» (морозиво). Моя улюблена фраза «semi di girasole» (насіння соняшнику)! Яка твоя улюблена страва?","topicReply_viaggi":"Я готовий до подорожі! ✈️ Італійською мовою можна сказати «treno» (поїзд), «aereo» (літак), «valigia» (валіза). Куди б ти хотіла поїхати: до Риму, до Флоренції чи... до моєї затишної нори, повної насіння?","topicReply_scuola_lavoro":"Поговоримо про школу та роботу! 📚 Італійською мовою можна сказати «libro» (книга), «compito» (домашнє завдання), «ufficio» (офіс). Що ви вивчаєте, чи яку роботу хотіли б робити?","topicReply_famiglia_amici":"Яка чудова тема! 💛 Італійською мовою можна сказати «amico» (друг), «famiglia» (сім’я), «fratello» (брат). Розкажіть мені про людину, яка вам дорога: як би ви її описали італійською?"},
  "ro": {"ready":"Alegeți un răspuns!","correct1":"Corect! Labuțele mele aplaudă!","correct2":"Perfect! Traducerea aceea merită o învârtire!","correct3":"Genial! Până și mustața mea stângă este impresionată.","correct4":"Exact corect! Urechile ridicate, ascultați muzica!","continue1":"Continuă! Următoarea ta lecție așteaptă.","continue2":"Mai departe! Fiecare răspuns este încă un pas înainte.","continue3":"Nu te opri acum – ești gata pentru următoarea provocare!","wrong1":"Nu! Răspunsul a luat o întorsătură greșită. Încearcă din nou!","wrong2":"Hopa! Chiar și sămânța mea de floarea-soarelui a ghicit mai bine.","wrong3":"Traducerea aia s-a rătăcit. Să încercăm din nou!","wrong4":"Mustata mea dreapta cere o a doua opinie.","wrong5":"Aproape... un fel. Încercați din nou înainte de a avea sughiț.","wrong6":"Hopa! Răspunsul a alunecat pe o sămânță.","joke1":"De ce a adus hamsterul o scară pe pajiște? Pentru a ajunge la semințe sus!","joke2":"Am rugat borcanul cu semințe să se deschidă. M-a lăsat atârnat!","joke3":"Sportul meu preferat este cursele de semințe. Câștig mereu, mai ales când încep de la castron!","eating":"Crunch, o sămânță! 🌻","mistake":"Ați făcut o greșeală: ați ales „%1$s”, dar „%2$s” în italiană este „%3$s”. Răspunsul corect este „%3$s”.","restart":"Ai făcut %1$s greșeli — mai mult de 5! Capitolul o ia de la început.","errorTitle":"Greșeli de revizuit","errorTranslation":"traducere italiana","errorYourAnswer":"raspunsul tau","errorMore":"…și %1$s greșeli anterioare","quizQuestion":"Test rapid! Cum se spune „%1$s” în italiană? Introduceți răspunsul dvs. mai jos. Puteți cere un „sfat”, spune „săriți” sau „anulați chestionarul”.","quizHint":"Sugestie: răspunsul începe cu „%1$s” și are %2$s caractere. Încearcă din nou!","quizWrong":"Nu chiar, dar ești pe drumul cel bun! Răspunsul începe cu „%1$s” și se termină cu „%2$s”... Încercați din nou!","quizReveal":"Răspunsul corect a fost „%1$s” (pentru „%2$s”). Nu vă faceți griji - greșelile ne ajută să ne amintim! Vrei o altă întrebare? Spune „interesează-mă”.","quizCorrect":"Exact corect! „%1$s” în italiană este „%2$s”. 🎉 Mai vrei o întrebare? Spune „interesează-mă”.","quizCancelled":"Nicio problemă, testul a fost întrerupt. Ori de câte ori ești gata, spune „quiz me”!","wordOfDay":"Cuvânt nou: „%1$s”. În engleză este „%2$s”. Spune-o cu voce tare și încearcă să-l folosești într-o propoziție!","translationWithEnglish":"Italiană: „%1$s” · Engleză: „%2$s”. Încercați să o spuneți cu voce tare, apoi folosiți-o într-o propoziție!","translationSingle":"„%1$s” este un cuvânt italian. Încearcă să-l folosești într-o propoziție!","notFoundCandidate":"Nu am putut găsi „%1$s” printre cuvintele din lecții și cărți. Încercați un cuvânt ușor precum „gatto”, „acqua” sau „grazie”, sau spuneți „învăța-mă un cuvânt”!","notFoundEmpty":"Nu am putut găsi acel cuvânt în lecții și cărți. Încercați un cuvânt ușor precum „gatto”, „acqua” sau „grazie”, sau spuneți „învăța-mă un cuvânt”!","topicMenu":"Sigur! Iată despre ce putem vorbi: %1$s. Alegeți un subiect de mai jos sau scrieți-l singur!","fallback":"Sunt toata urechile! Putem vorbi despre filme, jocuri, sport, muzică și multe altele, putem traduce cuvinte și expresii, juca un test sau împărtăși o glumă cu hamster. Încearcă „despre ce putem vorbi?”, „cum spui gatto” sau „interesează-mă”.","welcome":"Salutare%1$s! Eu sunt Hammy 🐹. Putem discuta despre filme, jocuri, sport, muzică și multe altele, putem traduce cuvinte sau juca un test: alege o sugestie de mai jos sau pur și simplu scrie-mi!","greeting":"Salutare%1$s! Sunt Hammy, prietenul tău de studiu. Putem discuta, traduce un cuvânt sau putem juca un test: cu ce ai vrea să începi?","thanks":"Cu plăcere! Îmi place să învăț cu tine. Fiecare cuvânt nou este o altă sămânță de floarea soarelui în micul nostru borcan de progres.","goal":"Obiectivul dvs. este: %1$s. Lecțiile și răspunsurile mele sunt pregătite offline și rămân în cadrul acestor subiecte.","suggestionTopics":"Despre ce putem vorbi?","suggestionQuiz":"Testează-mă","suggestionWord":"Învață-mă un cuvânt","suggestionJoke":"Spune-mi o glumă","suggestionHint":"Sugestie","suggestionSkip":"Sari peste","suggestionCancel":"Anulează testul","backToSuggestions":"↩︎ Înapoi la sugestii","placeholderAnswer":"Introduceți răspunsul dvs....","placeholderChat":"Scrie-i lui Hammy...","statusOffline":"Offline · răspunsuri gata","statusBackendMissing":"Offline · Backend AI nu este setat","statusAiOnline":"AI online","noticeMissingUrl":"Adresa URL de backend AI lipsește: răspunsul offline pentru moment.","noticeFailure":"Îmi pare rău, nu am găsit un răspuns tocmai acum. Încercați o altă întrebare sau alegeți o sugestie.","statusThinking":"Hammy se gândește...","noticeOfflineFallback":"Răspuns offline deocamdată.","gameNudgeTitle":"Hammy are o idee!","gameNudgeText":"Ce zici de un mini-joc rapid? Două minute pentru a-ți exersa cuvintele în timp ce te distrezi!","gameNudgePlay":"Joacă acum","gameNudgeLater":"mai târziu","cat_film":"filme și seriale","cat_giochi":"jocuri","cat_sport":"sport","cat_musica":"muzica","cat_animali":"animalelor","cat_cibo":"alimente","cat_viaggi":"călătorie","cat_scuola_lavoro":"scoala si munca","cat_famiglia_amici":"familia si prietenii","topicLabel_film":"Filme și TV","topicLabel_giochi":"Jocuri","topicLabel_sport":"Sport","topicLabel_musica":"Muzica","topicLabel_animali":"Animale","topicLabel_cibo":"Mâncare","topicLabel_viaggi":"Călătorie","topicLabel_scuola_lavoro":"Scoala si munca","topicLabel_famiglia_amici":"Familia și prietenii","topicReply_film":"Lumini, cameră, acțiune! 🎬 În italiană puteți spune „film” (film), „attore” (actor), „episodio” (episod). Ce film sau serial te uiți zilele astea? Te pot ajuta să-l descrii în italiană!","topicReply_giochi":"O idee grozavă să vorbim despre jocuri! 🎮 În italiană puteți spune „gioco” (joc), „giocare” (a juca), „videogioco” (joc video). De asemenea, îmi place să joc chestionare și jocurile din această aplicație! Ce fel de jocuri vă plac: jocuri de societate, jocuri video sau sport?","topicReply_sport":"Atâta energie! ⚽ În italiană puteți spune „pallone” (minge), „nuotare” (a înota), „squadra” (echipă). Fac întinderi de labe: ce sport îți place?","topicReply_musica":"Timp de muzică! 🎵 În italiană puteți spune „canzone” (cântec), „chitarra” (chitară), „concerto” (concert). Ce muzică asculți când studiezi sau te relaxezi?","topicReply_animali":"Ce idee minunată să vorbești despre animale! 🐾 În italiană puteți spune „cane” (câine), „gatto” (pisica), „uccellino” (pasăre). Eu, de exemplu, sunt „criceto” (hamster)! Care este animalul tău preferat?","topicReply_cibo":"Să vorbim despre mâncare! 🍕 În italiană poți spune „pane” (pâine), „paste” (paste), „gelato” (înghețată). Fraza mea preferată este „semi di girasole” (semințe de floarea soarelui)! Care este felul tău de mâncare preferat?","topicReply_viaggi":"Sunt gata de excursie! ✈️ În italiană poți spune „treno” (tren), „aereo” (avion), „valigia” (valiză). Unde ai vrea să mergi: Roma, Florența sau... vizuina mea confortabilă, plină de semințe?","topicReply_scuola_lavoro":"Să vorbim despre școală și muncă! 📚 În italiană puteți spune „libro” (carte), „compito” (temă), „ufficio” (birou). Ce studiezi sau ce job ai vrea sa faci?","topicReply_famiglia_amici":"Ce subiect dragut! 💛 În italiană poți spune „amico” (prieten), „famiglia” (familie), „fratello” (frate). Spune-mi despre cineva la care îți pasă: cum i-ai descrie în italiană?"},
  "th": {"ready":"เลือกคำตอบ!","correct1":"ขวา! อุ้งเท้าตัวน้อยของฉันกำลังตบมือ!","correct2":"สมบูรณ์แบบ! การแปลนั้นสมควรได้รับการหมุน!","correct3":"ฉลาดหลักแหลม! แม้แต่หนวดซ้ายของฉันก็ประทับใจ","correct4":"ถูกต้องเลย! เงี่ยหูฟัง เปิดเพลง!","continue1":"ทำต่อไป! บทเรียนต่อไปของคุณกำลังรออยู่","continue2":"เดินหน้าต่อไป! ทุกคำตอบคืออีกก้าวหนึ่ง","continue3":"อย่าหยุดตอนนี้ คุณพร้อมสำหรับความท้าทายครั้งต่อไปแล้ว!","wrong1":"ไม่! คำตอบนั้นเลี้ยวผิด ลองอีกครั้ง!","wrong2":"อ๊ะ! แม้แต่เมล็ดทานตะวันของฉันก็เดาได้ดีกว่า","wrong3":"การแปลนั้นหายไป มาลองอีกครั้ง!","wrong4":"หนวดขวาของฉันกำลังขอความเห็นที่สอง","wrong5":"ปิด...นิดนึง ลองอีกครั้งก่อนที่ฉันจะสะอึก","wrong6":"อ๊ะ! คำตอบนั้นหล่นลงบนเมล็ดพืช","joke1":"ทำไมหนูแฮมสเตอร์ถึงนำบันไดมาที่ทุ่งหญ้า? เพื่อไปให้ถึงเมล็ดที่สูง!","joke2":"ฉันขอให้เปิดขวดเมล็ดพืช มันทำให้ฉันค้าง!","joke3":"กีฬาที่ฉันชอบคือการแข่งเมล็ดพันธุ์ ฉันชนะเสมอ โดยเฉพาะเมื่อฉันเริ่มด้วยชาม!","eating":"กระทืบเมล็ดพันธุ์! 🌻","mistake":"คุณทำผิดพลาด: คุณเลือก “%1$s” แต่ “%2$s” ในภาษาอิตาลีคือ “%3$s” คำตอบที่ถูกต้องคือ “%3$s”","restart":"คุณทำผิดพลาด %1$s มากกว่า 5 ครั้ง! บทเริ่มต้นใหม่ตั้งแต่ต้น","errorTitle":"ข้อผิดพลาดที่ต้องทบทวน","errorTranslation":"คำแปลภาษาอิตาลี","errorYourAnswer":"คำตอบของคุณ","errorMore":"…และ %1$s ข้อผิดพลาดก่อนหน้านี้","quizQuestion":"แบบทดสอบด่วน! คุณจะพูดว่า “%1$s” เป็นภาษาอิตาลีได้อย่างไร พิมพ์คำตอบของคุณด้านล่าง คุณสามารถขอ \"คำใบ้\" พูด \"ข้าม\" หรือ \"ยกเลิกแบบทดสอบ\" ได้","quizHint":"คำแนะนำ: คำตอบเริ่มต้นด้วย “%1$s” และมีอักขระ %2$s ลองอีกครั้ง!","quizWrong":"ไม่มาก แต่คุณมาถูกทางแล้ว! คำตอบเริ่มต้นด้วย “%1$s” และลงท้ายด้วย “%2$s”... ลองอีกครั้ง!","quizReveal":"คำตอบที่ถูกต้องคือ “%1$s” (สำหรับ “%2$s”) ไม่ต้องกังวล ข้อผิดพลาดช่วยให้เราจดจำ! ต้องการคำถามอื่นหรือไม่? พูดว่า \"ถามฉันหน่อย\"","quizCorrect":"ถูกต้องเลย! “%1$s” ในภาษาอิตาลีคือ “%2$s” 🎉 ต้องการคำถามอื่นหรือไม่? พูดว่า \"ถามฉันหน่อย\"","quizCancelled":"ไม่มีปัญหา แบบทดสอบหยุดชั่วคราวแล้ว เมื่อใดก็ตามที่คุณพร้อม ให้พูดว่า \"ถามฉันหน่อย\"!","wordOfDay":"คำใหม่: “%1$s” ในภาษาอังกฤษคือ “%2$s” พูดออกมาดัง ๆ และลองใช้มันในประโยค!","translationWithEnglish":"อิตาลี: “%1$s” · อังกฤษ: “%2$s” ลองพูดออกมาดังๆ แล้วนำไปใช้เป็นประโยคสิ!","translationSingle":"“%1$s” เป็นคำภาษาอิตาลี ลองใช้มันในประโยคสิ!","notFoundCandidate":"ฉันไม่พบคำว่า “%1$s” ในบทเรียนและหนังสือ ลองใช้คำง่ายๆ เช่น \"gatto\", \"acqua\" หรือ \"grazie\" หรือพูดว่า \"สอนคำศัพท์หน่อย\"!","notFoundEmpty":"ฉันไม่พบคำนั้นในบทเรียนและหนังสือ ลองใช้คำง่ายๆ เช่น \"gatto\", \"acqua\" หรือ \"grazie\" หรือพูดว่า \"สอนคำศัพท์หน่อย\"!","topicMenu":"แน่นอน! นี่คือสิ่งที่เราสามารถพูดคุยเกี่ยวกับ: %1$s เลือกหัวข้อด้านล่างหรือพิมพ์ด้วยตัวเอง!","fallback":"ฉันหูฝาดไปหมด! เราสามารถพูดคุยเกี่ยวกับภาพยนตร์ เกม กีฬา เพลง และอื่นๆ แปลคำศัพท์และวลี เล่นแบบทดสอบ หรือแบ่งปันเรื่องตลกของหนูแฮมสเตอร์ ลองพูดว่า \"เราจะพูดถึงเรื่องอะไรได้บ้าง\" \"คุณพูดว่า gatto ได้อย่างไร\" หรือ \"ตอบคำถามฉัน\"","welcome":"สวัสดี %1$s! ฉันชื่อแฮมมี่ 🐹. เราสามารถพูดคุยเกี่ยวกับภาพยนตร์ เกม กีฬา เพลง และอื่นๆ แปลคำศัพท์ หรือเล่นแบบทดสอบ: เลือกข้อเสนอแนะด้านล่างหรือเพียงแค่เขียนถึงฉัน!","greeting":"สวัสดี %1$s! ฉันชื่อแฮมมี่ เพื่อนเรียนของคุณ เราสามารถแชท แปลคำศัพท์ หรือเล่นแบบทดสอบได้ คุณต้องการเริ่มต้นด้วยอะไร?","thanks":"ด้วยความยินดี! ฉันสนุกกับการเรียนกับคุณ ทุกคำใหม่ๆ เปรียบเสมือนเมล็ดทานตะวันอีกเมล็ดหนึ่งในขวดความคืบหน้าใบเล็กๆ ของเรา","goal":"เป้าหมายของคุณคือ: %1$s บทเรียนและการตอบกลับของฉันจัดทำขึ้นแบบออฟไลน์และอยู่ในหัวข้อเหล่านี้","suggestionTopics":"เราจะพูดถึงอะไรได้บ้าง?","suggestionQuiz":"ตอบคำถามฉัน","suggestionWord":"สอนฉันสักคำ","suggestionJoke":"เล่าเรื่องตลกให้ฉันฟังหน่อย","suggestionHint":"คำแนะนำ","suggestionSkip":"ข้าม","suggestionCancel":"ยกเลิกแบบทดสอบ","backToSuggestions":"↩︎ กลับไปที่คำแนะนำ","placeholderAnswer":"พิมพ์คำตอบของคุณ...","placeholderChat":"เขียนถึงแฮมมี...","statusOffline":"ออฟไลน์ · พร้อมตอบกลับ","statusBackendMissing":"ออฟไลน์ · ไม่ได้ตั้งค่าแบ็กเอนด์ AI","statusAiOnline":"เอไอออนไลน์","noticeMissingUrl":"URL แบ็กเอนด์ AI หายไป: กำลังตอบกลับแบบออฟไลน์ในขณะนี้","noticeFailure":"ขออภัย ฉันไม่พบคำตอบเมื่อสักครู่นี้ ลองคำถามอื่นหรือเลือกคำแนะนำ","statusThinking":"แฮมมี่กำลังคิด...","noticeOfflineFallback":"กำลังตอบกลับออฟไลน์อยู่ในขณะนี้","gameNudgeTitle":"แฮมมี่มีไอเดีย!","gameNudgeText":"แล้วมินิเกมสั้นๆล่ะ? สองนาทีเพื่อฝึกฝนคำศัพท์ของคุณในขณะที่สนุกสนาน!","gameNudgePlay":"เล่นเลย","gameNudgeLater":"ต่อมา","cat_film":"ภาพยนตร์และซีรีส์","cat_giochi":"เกม","cat_sport":"กีฬา","cat_musica":"เพลง","cat_animali":"สัตว์","cat_cibo":"อาหาร","cat_viaggi":"การเดินทาง","cat_scuola_lavoro":"โรงเรียนและที่ทำงาน","cat_famiglia_amici":"ครอบครัวและเพื่อนฝูง","topicLabel_film":"ภาพยนตร์และทีวี","topicLabel_giochi":"เกมส์","topicLabel_sport":"กีฬา","topicLabel_musica":"ดนตรี","topicLabel_animali":"สัตว์","topicLabel_cibo":"อาหาร","topicLabel_viaggi":"การเดินทาง","topicLabel_scuola_lavoro":"โรงเรียนและที่ทำงาน","topicLabel_famiglia_amici":"ครอบครัวและเพื่อนฝูง","topicReply_film":"แสง กล้อง แอ็คชั่น! 🎬 ในภาษาอิตาลี คุณสามารถพูดว่า \"film\" (ภาพยนตร์), \"attore\" (นักแสดง), \"episodio\" (ตอน) ช่วงนี้คุณดูหนังหรือซีรีย์อะไรอยู่? ฉันช่วยคุณอธิบายเป็นภาษาอิตาลีได้!","topicReply_giochi":"ไอเดียดีที่จะพูดคุยเกี่ยวกับเกม! 🎮 ในภาษาอิตาลี คุณสามารถพูดว่า \"gioco\" (เกม), \"giocare\" (เล่น), \"videogioco\" (วิดีโอเกม) ฉันชอบเล่นเกมแบบทดสอบและเกมในแอพนี้ด้วย! คุณชอบเกมประเภทไหน: เกมกระดาน วิดีโอเกม หรือกีฬา","topicReply_sport":"พลังงานมาก! ⚽ ในภาษาอิตาลี คุณสามารถพูดว่า \"pallone\" (ลูกบอล), \"nuotare\" (ว่ายน้ำ), \"squadra\" (ทีม) ฉันเหยียดอุ้งเท้า: คุณชอบกีฬาอะไร?","topicReply_musica":"เวลาดนตรี! 🎵 ในภาษาอิตาลี คุณสามารถพูดว่า \"canzone\" (เพลง), \"chitarra\" (กีตาร์), \"คอนเสิร์ต\" (คอนเสิร์ต) คุณฟังเพลงอะไรเวลาเรียนหรือพักผ่อน?","topicReply_animali":"ช่างเป็นความคิดที่ดีที่จะพูดคุยเกี่ยวกับสัตว์! 🐾 ในภาษาอิตาลี คุณสามารถพูดว่า \"cane\" (สุนัข), \"gatto\" (แมว), \"uccellino\" (นกตัวน้อย) ตัวอย่างเช่น ฉันเป็น “คริเซโต” (หนูแฮมสเตอร์)! สัตว์ที่คุณชื่นชอบคืออะไร?","topicReply_cibo":"มาพูดเรื่องอาหารกันดีกว่า! 🍕 ในภาษาอิตาลี คุณสามารถพูดว่า \"pane\" (ขนมปัง), \"พาสต้า\" (พาสต้า), \"เจลาโต้\" (ไอศกรีม) วลีที่ฉันชอบคือ “semi di girasole” (เมล็ดทานตะวัน)! อาหารจานโปรดของคุณคืออะไร?","topicReply_viaggi":"พร้อมเที่ยวแล้ว! ✈️ ในภาษาอิตาลี คุณสามารถพูดว่า \"treno\" (รถไฟ), \"aereo\" (เครื่องบิน), \"valigia\" (กระเป๋าเดินทาง) คุณอยากไปที่ไหน: โรม, ฟลอเรนซ์ หรือ... โพรงอันแสนอบอุ่นของฉันเต็มไปด้วยเมล็ดพืช?","topicReply_scuola_lavoro":"มาพูดเรื่องโรงเรียนและงานกันเถอะ! 📚 ในภาษาอิตาลี คุณสามารถพูดว่า \"libro\" (หนังสือ), \"compito\" (การบ้าน), \"ufficio\" (ออฟฟิศ) เรียนอะไรหรืออยากทำงานอะไร?","topicReply_famiglia_amici":"เป็นหัวข้อที่น่ารักจริงๆ! 💛 ในภาษาอิตาลี คุณสามารถพูดว่า “amico” (เพื่อน), “famiglia” (ครอบครัว), “fratello” (พี่ชาย) บอกฉันเกี่ยวกับคนที่คุณห่วงใย: คุณจะอธิบายพวกเขาเป็นภาษาอิตาลีว่าอย่างไร?"},
  "ca": {"ready":"Tria una resposta!","correct1":"D'acord! Les meves petites potes estan aplaudint!","correct2":"Perfecte! Aquesta traducció mereix un gir!","correct3":"Genial! Fins i tot el meu bigoti esquerre està impressionat.","correct4":"Exactament correcte! Alça les orelles, escolta la música!","continue1":"Segueix així! La teva propera lliçó està esperant.","continue2":"Endavant! Cada resposta és un pas endavant més.","continue3":"No t'aturis ara, ja estàs preparat per al proper repte!","wrong1":"No! Aquesta resposta va prendre el gir equivocat. Torna-ho a provar!","wrong2":"Vaja! Fins i tot la meva llavor de gira-sol ho va endevinar millor.","wrong3":"Aquella traducció es va desviar. Tornem-ho a provar!","wrong4":"El meu bigoti dret em demana una segona opinió.","wrong5":"Tancar... una mica. Torna-ho a provar abans que tingui el singlot.","wrong6":"Vaja! Aquella resposta va caure en una llavor.","joke1":"Per què el hàmster va portar una escala al prat? Per arribar a les llavors a dalt!","joke2":"Vaig demanar que s'obri el pot de llavors. Em va deixar penjat!","joke3":"El meu esport preferit són les curses de llavors. Sempre guanyo, sobretot quan començo pel bol!","eating":"Cruixent, una llavor! 🌻","mistake":"Heu comès un error: heu triat “%1$s”, però “%2$s” en italià és “%3$s”. La resposta correcta és \"%3$s\".","restart":"Has comès %1$s errors, més de 5! El capítol torna a començar des del principi.","errorTitle":"Errors a revisar","errorTranslation":"Traducció italià","errorYourAnswer":"la teva resposta","errorMore":"…i %1$s errors anteriors","quizQuestion":"Test ràpid! Com es diu “%1$s” en italià? Escriu la teva resposta a continuació. Podeu demanar una \"pista\", dir \"omet\" o \"cancel·la el qüestionari\".","quizHint":"Suggeriment: la resposta comença amb “%1$s” i té %2$s caràcters. Torna-ho a provar!","quizWrong":"No del tot, però vas pel bon camí! La resposta comença amb “%1$s” i acaba amb “%2$s”... Torna-ho a provar!","quizReveal":"La resposta correcta va ser \"%1$s\" (per a \"%2$s\"). No et preocupis: els errors ens ajuden a recordar! Vols una altra pregunta? Digues \"qüestiona'm\".","quizCorrect":"Exactament correcte! “%1$s” en italià és “%2$s”. 🎉 Vols una altra pregunta? Digues \"qüestiona'm\".","quizCancelled":"Cap problema, el test s'ha aturat. Sempre que estiguis preparat, digues \"qüestiona'm\"!","wordOfDay":"Paraula nova: “%1$s”. En anglès és “%2$s”. Digues-ho en veu alta i prova d'utilitzar-lo en una frase!","translationWithEnglish":"Italià: “%1$s” · Anglès: “%2$s”. Prova de dir-ho en veu alta i després fes-lo servir en una frase!","translationSingle":"“%1$s” és una paraula italiana. Prova d'utilitzar-lo en una frase!","notFoundCandidate":"No he pogut trobar “%1$s” entre les paraules de les lliçons i els llibres. Prova una paraula fàcil com \"gatto\", \"acqua\" o \"grazie\", o digues \"ensenya'm una paraula\"!","notFoundEmpty":"No he trobat aquesta paraula a les lliçons i als llibres. Prova una paraula fàcil com \"gatto\", \"acqua\" o \"grazie\", o digues \"ensenya'm una paraula\"!","topicMenu":"Segur! Això és el que podem parlar: %1$s. Trieu un tema a continuació o escriviu-lo vosaltres mateixos!","fallback":"Sóc tot orelles! Podem parlar de pel·lícules, jocs, esport, música i molt més, traduir paraules i frases, fer un test o compartir una broma de hàmster. Proveu \"de què podem parlar?\", \"com dius gatto\" o \"qüestiona'm\".","welcome":"Hola%1$s! Sóc Hammy 🐹. Podem xerrar sobre pel·lícules, jocs, esport, música i molt més, traduir paraules o fer un qüestionari: tria un suggeriment a continuació o simplement escriu-me!","greeting":"Hola%1$s! Sóc Hammy, el teu company d'estudi. Podem xerrar, traduir una paraula o fer un qüestionari: per què t'agradaria començar?","thanks":"Benvingut! M'agrada aprendre amb tu. Cada paraula nova és una altra llavor de gira-sol al nostre petit pot de progrés.","goal":"El vostre objectiu és: %1$s. Les meves lliçons i respostes es preparen fora de línia i es mantenen dins d'aquests temes.","suggestionTopics":"De què podem parlar?","suggestionQuiz":"Pregunta'm","suggestionWord":"Ensenya'm una paraula","suggestionJoke":"Explica'm una broma","suggestionHint":"Pista","suggestionSkip":"Saltar","suggestionCancel":"Cancel·la la prova","backToSuggestions":"↩︎ Torna a suggeriments","placeholderAnswer":"Escriu la teva resposta...","placeholderChat":"Escriu a Hammy...","statusOffline":"Fora de línia · respostes a punt","statusBackendMissing":"Fora de línia · Backend d'IA no configurat","statusAiOnline":"IA en línia","noticeMissingUrl":"Falta l'URL del backend de l'IA: de moment respon sense connexió.","noticeFailure":"Ho sento, ara mateix no he trobat cap resposta. Prova una altra pregunta o tria un suggeriment.","statusThinking":"Hammy està pensant...","noticeOfflineFallback":"S'està responent fora de línia de moment.","gameNudgeTitle":"Hammy té una idea!","gameNudgeText":"Què tal un mini-joc ràpid? Dos minuts per practicar les teves paraules mentre et diverteixes!","gameNudgePlay":"Juga ara","gameNudgeLater":"Més tard","cat_film":"pel·lícules i sèries","cat_giochi":"jocs","cat_sport":"esport","cat_musica":"música","cat_animali":"animals","cat_cibo":"menjar","cat_viaggi":"viatjar","cat_scuola_lavoro":"escola i treball","cat_famiglia_amici":"família i amics","topicLabel_film":"Pel·lícules i televisió","topicLabel_giochi":"Jocs","topicLabel_sport":"Esport","topicLabel_musica":"Música","topicLabel_animali":"Animals","topicLabel_cibo":"Menjar","topicLabel_viaggi":"Viatjar","topicLabel_scuola_lavoro":"Escola i feina","topicLabel_famiglia_amici":"Família i amics","topicReply_film":"Llums, càmera, acció! 🎬 En italià es pot dir \"film\" (pel·lícula), \"attore\" (actor), \"episodio\" (episodi). Quina pel·lícula o sèrie estàs veient aquests dies? Puc ajudar-te a descriure-ho en italià!","topicReply_giochi":"Una gran idea per parlar de jocs! 🎮 En italià pots dir “gioco” (joc), “giocare” (jugar), “videogioco” (videojoc). També m'encanta jugar a les proves i als jocs d'aquesta aplicació! Quin tipus de jocs t'agrada: jocs de taula, videojocs o esports?","topicReply_sport":"Tanta energia! ⚽ En italià es pot dir “pallone” (bola), “nuotare” (nedar), “squadra” (equip). Faig estiraments de potes: quin esport t'agrada?","topicReply_musica":"Temps de música! 🎵 En italià es pot dir “canzone” (cançó), “chitarra” (guitarra), “concerto” (concert). Quina música escoltes quan estudies o et relaxes?","topicReply_animali":"Quina idea més bonica per parlar dels animals! 🐾 En italià es pot dir “cana” (gos), “gatto” (gat), “uccellino” (ocellet). Jo, per exemple, sóc un \"criceto\" (hàmster)! Quin és el teu animal preferit?","topicReply_cibo":"Parlem de menjar! 🍕 En italià es pot dir “pane” (pa), “pasta” (pasta), “gelato” (gelat). La meva frase preferida és \"semi di girasole\" (llavors de gira-sol)! Quin és el teu plat preferit?","topicReply_viaggi":"Estic preparat per un viatge! ✈️ En italià es pot dir “treno” (tren), “aereo” (avió), “valigia” (maleta). On t'agradaria anar: Roma, Florència o... el meu cau acollidor ple de llavors?","topicReply_scuola_lavoro":"Parlem d'escola i feina! 📚 En italià podeu dir “libro” (llibre), “compito” (deures), “ufficio” (oficina). Què estudies o quina feina t'agradaria fer?","topicReply_famiglia_amici":"Quin tema més bonic! 💛 En italià es pot dir “amico” (amic), “famiglia” (família), “fratello” (germà). Parla'm d'algú que t'importa: com els descriuries en italià?"},
  "da": {"ready":"Vælg et svar!","correct1":"Højre! Mine små poter klapper!","correct2":"Perfektionere! Den oversættelse fortjener en drejning!","correct3":"Strålende! Selv mit venstre knurhår er imponeret.","correct4":"Helt rigtigt! Øre op, lyt til musikken!","continue1":"Fortsæt! Din næste lektion venter.","continue2":"Fremad! Hvert svar er endnu et skridt fremad.","continue3":"Stop ikke nu – du er klar til den næste udfordring!","wrong1":"Nej! Det svar tog den forkerte drejning. Prøv igen!","wrong2":"Ups! Selv mine solsikkefrø gættede bedre.","wrong3":"Den oversættelse forsvandt. Lad os prøve igen!","wrong4":"Min højre knurhår beder om en anden mening.","wrong5":"Luk... sådan set. Prøv igen før jeg får hikke.","wrong6":"Hov! Det svar gled på et frø.","joke1":"Hvorfor tog hamsteren en stige med til engen? For at nå frøene højt!","joke2":"Jeg bad frøbeholderen om at åbne. Det lod mig hænge!","joke3":"Min yndlingssport er frøvæddeløb. Jeg vinder altid, især når jeg starter ved skålen!","eating":"Crunch, et frø! 🌻","mistake":"Du lavede en fejl: du valgte \"%1$s\", men \"%2$s\" på italiensk er \"%3$s\". Det rigtige svar er \"%3$s\".","restart":"Du lavede %1$s fejl – mere end 5! Kapitlet starter forfra.","errorTitle":"Fejl at gennemgå","errorTranslation":"Italiensk oversættelse","errorYourAnswer":"dit svar","errorMore":"…og %1$s tidligere fejl","quizQuestion":"Hurtig quiz! Hvordan siger man \"%1$s\" på italiensk? Skriv dit svar nedenfor. Du kan bede om et \"tip\", sige \"spring over\" eller \"annuller quiz\".","quizHint":"Tip: svaret starter med \"%1$s\" og har %2$s tegn. Prøv igen!","quizWrong":"Ikke helt, men du er på rette vej! Svaret starter med \"%1$s\" og slutter med \"%2$s\"... Prøv igen!","quizReveal":"Det rigtige svar var \"%1$s\" (for \"%2$s\"). Ingen bekymringer - fejl hjælper os med at huske! Vil du have et andet spørgsmål? Sig \"quiz mig\".","quizCorrect":"Helt rigtigt! \"%1$s\" på italiensk er \"%2$s\". 🎉 Vil du have et andet spørgsmål? Sig \"quiz mig\".","quizCancelled":"Intet problem, quizzen er sat på pause. Når du er klar, så sig \"quiz mig\"!","wordOfDay":"Nyt ord: \"%1$s\". På engelsk er det \"%2$s\". Sig det højt og prøv at bruge det i en sætning!","translationWithEnglish":"Italiensk: \"%1$s\" · Engelsk: \"%2$s\". Prøv at sige det højt, og brug det derefter i en sætning!","translationSingle":"\"%1$s\" er et italiensk ord. Prøv at bruge det i en sætning!","notFoundCandidate":"Jeg kunne ikke finde \"%1$s\" blandt ordene i lektionerne og bøgerne. Prøv et let ord som \"gatto\", \"acqua\" eller \"grazie\", eller sig \"lær mig et ord\"!","notFoundEmpty":"Jeg kunne ikke finde det ord i lektionerne og bøgerne. Prøv et let ord som \"gatto\", \"acqua\" eller \"grazie\", eller sig \"lær mig et ord\"!","topicMenu":"Sikker! Her er, hvad vi kan tale om: %1$s. Vælg et emne nedenfor eller skriv det selv!","fallback":"Jeg er alle ører! Vi kan tale om film, spil, sport, musik og mere, oversætte ord og vendinger, spille en quiz eller dele en hamster-joke. Prøv \"hvad kan vi snakke om?\", \"hvordan siger du gatto\" eller \"quiz mig\".","welcome":"Hej%1$s! Jeg er Hammy 🐹. Vi kan chatte om film, spil, sport, musik og mere, oversætte ord eller spille en quiz: vælg et forslag nedenfor, eller skriv bare til mig!","greeting":"Hej%1$s! Jeg er Hammy, din studiekammerat. Vi kan chatte, oversætte et ord eller spille en quiz: hvad vil du gerne starte med?","thanks":"Du er velkommen! Jeg nyder at lære med dig. Hvert nyt ord er endnu et solsikkefrø i vores lille fremskridtskrukke.","goal":"Dit mål er: %1$s. Mine lektioner og svar er forberedt offline og holder sig inden for disse emner.","suggestionTopics":"Hvad kan vi tale om?","suggestionQuiz":"Quiz mig","suggestionWord":"Lær mig et ord","suggestionJoke":"Fortæl mig en vittighed","suggestionHint":"Tip","suggestionSkip":"Spring over","suggestionCancel":"Annuller quiz","backToSuggestions":"↩︎ Tilbage til forslag","placeholderAnswer":"Skriv dit svar...","placeholderChat":"Skriv til Hammy...","statusOffline":"Offline · klar svar","statusBackendMissing":"Offline · AI-backend ikke indstillet","statusAiOnline":"AI online","noticeMissingUrl":"AI-backend-URL'en mangler: svarer offline for nu.","noticeFailure":"Beklager, jeg kunne ikke finde et svar lige nu. Prøv et andet spørgsmål, eller vælg et forslag.","statusThinking":"Hammy tænker...","noticeOfflineFallback":"Svarer offline indtil videre.","gameNudgeTitle":"Hammy har en idé!","gameNudgeText":"Hvad med et hurtigt minispil? To minutter til at øve dine ord, mens du har det sjovt!","gameNudgePlay":"Spil nu","gameNudgeLater":"Senere","cat_film":"film og serier","cat_giochi":"spil","cat_sport":"sport","cat_musica":"musik","cat_animali":"dyr","cat_cibo":"mad","cat_viaggi":"rejse","cat_scuola_lavoro":"skole og arbejde","cat_famiglia_amici":"familie og venner","topicLabel_film":"Film & TV","topicLabel_giochi":"Spil","topicLabel_sport":"Sport","topicLabel_musica":"Musik","topicLabel_animali":"Dyr","topicLabel_cibo":"Mad","topicLabel_viaggi":"Rejser","topicLabel_scuola_lavoro":"Skole & arbejde","topicLabel_famiglia_amici":"Familie & venner","topicReply_film":"Lys, kamera, action! 🎬 På italiensk kan du sige \"film\" (film), \"attore\" (skuespiller), \"episodio\" (afsnit). Hvilken film eller serie ser du i disse dage? Jeg kan hjælpe dig med at beskrive det på italiensk!","topicReply_giochi":"God idé at tale om spil! 🎮 På italiensk kan du sige \"gioco\" (spil), \"giocare\" (at spille), \"videogioco\" (videospil). Jeg elsker også at spille quizzer og spillene i denne app! Hvilken slags spil kan du lide: brætspil, videospil eller sport?","topicReply_sport":"Så meget energi! ⚽ På italiensk kan du sige \"pallone\" (bold), \"nuotare\" (at svømme), \"squadra\" (hold). Jeg laver potestræk: hvilken sport elsker du?","topicReply_musica":"Musik tid! 🎵 På italiensk kan du sige \"canzone\" (sang), \"chitarra\" (guitar), \"concerto\" (koncert). Hvilken musik lytter du til, når du studerer eller slapper af?","topicReply_animali":"Hvilken dejlig idé at tale om dyr! 🐾 På italiensk kan du sige \"stok\" (hund), \"gatto\" (kat), \"uccellino\" (lille fugl). Jeg er for eksempel en \"criceto\" (hamster)! Hvad er dit yndlingsdyr?","topicReply_cibo":"Lad os tale om mad! 🍕 På italiensk kan du sige \"rude\" (brød), \"pasta\" (pasta), \"gelato\" (is). Min yndlingssætning er \"semi di girasole\" (solsikkefrø)! Hvad er din yndlingsret?","topicReply_viaggi":"Jeg er klar til en tur! ✈️ På italiensk kan du sige \"treno\" (tog), \"aereo\" (fly), \"valigia\" (kuffert). Hvor vil du gerne hen: Rom, Firenze eller... min hyggelige hule fuld af frø?","topicReply_scuola_lavoro":"Lad os tale om skole og arbejde! 📚 På italiensk kan du sige \"libro\" (bog), \"compito\" (hjemmearbejde), \"ufficio\" (kontor). Hvad studerer du, eller hvilket job vil du gerne arbejde?","topicReply_famiglia_amici":"Sikke et dejligt emne! 💛 På italiensk kan du sige \"amico\" (ven), \"famiglia\" (familie), \"fratello\" (bror). Fortæl mig om en, du holder af: hvordan vil du beskrive dem på italiensk?"},
  "no": {"ready":"Velg et svar!","correct1":"Høyre! De små labbene mine klapper!","correct2":"Perfekt! Den oversettelsen fortjener en snurretur!","correct3":"Glimrende! Selv min venstre værhår er imponert.","correct4":"Helt riktig! Øre opp, lytt til musikken!","continue1":"Fortsett! Din neste leksjon venter.","continue2":"Videre! Hvert svar er enda et skritt fremover.","continue3":"Ikke stopp nå – du er klar for neste utfordring!","wrong1":"Nei! Det svaret tok feil vending. Prøv igjen!","wrong2":"Oops! Selv solsikkefrøet mitt gjettet bedre.","wrong3":"Den oversettelsen forsvant. La oss prøve igjen!","wrong4":"Min høyre værhår ber om en annen mening.","wrong5":"Lukk... liksom. Prøv igjen før jeg får hikke.","wrong6":"Oops! Det svaret gled på et frø.","joke1":"Hvorfor tok hamsteren med seg en stige til enga? For å nå frøene høyt!","joke2":"Jeg ba frøbeholderen åpne seg. Det lot meg henge!","joke3":"Min favorittsport er frøracing. Jeg vinner alltid, spesielt når jeg starter ved bollen!","eating":"Crunch, et frø! 🌻","mistake":"Du gjorde en feil: du valgte «%1$s», men «%2$s» på italiensk er «%3$s». Det riktige svaret er «%3$s».","restart":"Du gjorde %1$s feil – mer enn 5! Kapittelet starter på nytt fra begynnelsen.","errorTitle":"Feil å vurdere","errorTranslation":"Italiensk oversettelse","errorYourAnswer":"svaret ditt","errorMore":"…og %1$s tidligere feil","quizQuestion":"Rask quiz! Hvordan sier du «%1$s» på italiensk? Skriv inn svaret ditt nedenfor. Du kan be om et \"hint\", si \"hopp over\" eller \"avbryt quiz\".","quizHint":"Hint: svaret starter med \"%1$s\" og har %2$s tegn. Prøv igjen!","quizWrong":"Ikke helt, men du er på rett vei! Svaret starter med \"%1$s\" og slutter med \"%2$s\"... Prøv igjen!","quizReveal":"Det riktige svaret var «%1$s» (for «%2$s»). Ingen grunn til bekymring – feil hjelper oss å huske! Vil du ha et annet spørsmål? Si \"quiz meg\".","quizCorrect":"Helt riktig! «%1$s» på italiensk er «%2$s». 🎉 Vil du ha et annet spørsmål? Si \"quiz meg\".","quizCancelled":"Ikke noe problem, quizen satt på pause. Når du er klar, si «quiz meg»!","wordOfDay":"Nytt ord: «%1$s». På engelsk er det \"%2$s\". Si det høyt og prøv å bruke det i en setning!","translationWithEnglish":"Italiensk: «%1$s» · Engelsk: «%2$s». Prøv å si det høyt, og bruk det så i en setning!","translationSingle":"«%1$s» er et italiensk ord. Prøv å bruke det i en setning!","notFoundCandidate":"Jeg kunne ikke finne «%1$s» blant ordene i leksjonene og bøkene. Prøv et enkelt ord som \"gatto\", \"acqua\" eller \"grazie\", eller si \"lær meg et ord\"!","notFoundEmpty":"Jeg kunne ikke finne det ordet i leksjonene og bøkene. Prøv et enkelt ord som \"gatto\", \"acqua\" eller \"grazie\", eller si \"lær meg et ord\"!","topicMenu":"Sikker! Her er hva vi kan snakke om: %1$s. Velg et emne nedenfor eller skriv det selv!","fallback":"Jeg er alle ører! Vi kan snakke om filmer, spill, sport, musikk og mer, oversette ord og uttrykk, spille en quiz eller dele en hamstervits. Prøv \"hva kan vi snakke om?\", \"hvordan sier du gatto\" eller \"quiz meg\".","welcome":"Hei%1$s! Jeg er Hammy 🐹. Vi kan chatte om filmer, spill, sport, musikk og mer, oversette ord eller spille en quiz: velg et forslag nedenfor eller bare skriv til meg!","greeting":"Hei%1$s! Jeg er Hammy, studiekameraten din. Vi kan chatte, oversette et ord eller spille en quiz: hva vil du begynne med?","thanks":"Du er velkommen! Jeg liker å lære med deg. Hvert nytt ord er enda et solsikkefrø i vår lille fremgangskrukke.","goal":"Målet ditt er: %1$s. Mine leksjoner og svar er forberedt offline og holder seg innenfor disse emnene.","suggestionTopics":"Hva kan vi snakke om?","suggestionQuiz":"Quiz meg","suggestionWord":"Lær meg et ord","suggestionJoke":"Fortell meg en vits","suggestionHint":"Hint","suggestionSkip":"Hopp over","suggestionCancel":"Avbryt quiz","backToSuggestions":"↩︎ Tilbake til forslag","placeholderAnswer":"Skriv inn svaret ditt...","placeholderChat":"Skriv til Hammy...","statusOffline":"Frakoblet · klare svar","statusBackendMissing":"Frakoblet · AI-backend ikke angitt","statusAiOnline":"AI på nett","noticeMissingUrl":"AI-nettadressen mangler: svarer frakoblet foreløpig.","noticeFailure":"Beklager, jeg fant ikke noe svar akkurat nå. Prøv et annet spørsmål eller velg et forslag.","statusThinking":"Hammy tenker...","noticeOfflineFallback":"Svarer frakoblet foreløpig.","gameNudgeTitle":"Hammy har en idé!","gameNudgeText":"Hva med et raskt minispill? To minutter til å øve på ordene mens du har det gøy!","gameNudgePlay":"Spill nå","gameNudgeLater":"Senere","cat_film":"filmer og serier","cat_giochi":"spill","cat_sport":"sport","cat_musica":"musikk","cat_animali":"dyr","cat_cibo":"mat","cat_viaggi":"reise","cat_scuola_lavoro":"skole og jobb","cat_famiglia_amici":"familie og venner","topicLabel_film":"Filmer og TV","topicLabel_giochi":"Spill","topicLabel_sport":"Sport","topicLabel_musica":"Musikk","topicLabel_animali":"Dyr","topicLabel_cibo":"Mat","topicLabel_viaggi":"Reise","topicLabel_scuola_lavoro":"Skole og jobb","topicLabel_famiglia_amici":"Familie og venner","topicReply_film":"Lys, kamera, action! 🎬 På italiensk kan du si \"film\" (film), \"attore\" (skuespiller), \"episodio\" (episode). Hvilken film eller serie ser du i disse dager? Jeg kan hjelpe deg med å beskrive det på italiensk!","topicReply_giochi":"God idé å snakke om spill! 🎮 På italiensk kan du si \"gioco\" (spill), \"giocare\" (å spille), \"videogioco\" (videospill). Jeg elsker også å spille quiz og spillene i denne appen! Hva slags spill liker du: brettspill, videospill eller sport?","topicReply_sport":"Så mye energi! ⚽ På italiensk kan du si «pallone» (ball), «nuotare» (å svømme), «squadra» (lag). Jeg strekker pote: hvilken sport elsker du?","topicReply_musica":"Musikk tid! 🎵 På italiensk kan du si \"canzone\" (sang), \"chitarra\" (gitar), \"concerto\" (konsert). Hvilken musikk hører du på når du studerer eller slapper av?","topicReply_animali":"For en fin idé å snakke om dyr! 🐾 På italiensk kan du si \"stokk\" (hund), \"gatto\" (katt), \"uccellino\" (liten fugl). Jeg, for eksempel, er en \"criceto\" (hamster)! Hva er favorittdyret ditt?","topicReply_cibo":"La oss snakke om mat! 🍕 På italiensk kan du si \"pane\" (brød), \"pasta\" (pasta), \"gelato\" (is). Min favorittsetning er \"semi di girasole\" (solsikkefrø)! Hva er favorittretten din?","topicReply_viaggi":"Jeg er klar for en tur! ✈️ På italiensk kan du si \"treno\" (tog), \"aereo\" (fly), \"valigia\" (koffert). Hvor vil du dra: Roma, Firenze eller... min koselige hule full av frø?","topicReply_scuola_lavoro":"La oss snakke om skole og jobb! 📚 På italiensk kan du si \"libro\" (bok), \"compito\" (hjemmelekser), \"ufficio\" (kontor). Hva studerer du, eller hvilken jobb vil du gjøre?","topicReply_famiglia_amici":"For et herlig tema! 💛 På italiensk kan du si \"amico\" (venn), \"famiglia\" (familie), \"fratello\" (bror). Fortell meg om noen du bryr deg om: hvordan vil du beskrive dem på italiensk?"},
  "fi": {"ready":"Valitse vastaus!","correct1":"Oikein! Pienet tassut taputtavat!","correct2":"Täydellinen! Tuo käännös ansaitsee kierteen!","correct3":"Loistava! Jopa vasen viiksini on vaikuttunut.","correct4":"Aivan oikein! Korvat pystyssä, kuuntele musiikkia!","continue1":"Jatka! Seuraava oppitunti odottaa.","continue2":"Edelleen! Jokainen vastaus on yksi askel eteenpäin.","continue3":"Älä lopeta nyt – olet valmis seuraavaan haasteeseen!","wrong1":"Ei! Tuo vastaus kääntyi väärään suuntaan. Yritä uudelleen!","wrong2":"Oho! Jopa auringonkukansiemeneni arvasi paremmin.","wrong3":"Tuo käännös meni hukkaan. Yritetään uudelleen!","wrong4":"Oikea viiksi kysyy toista mielipidettä.","wrong5":"Sulje... tavallaan. Yritä uudelleen ennen kuin saan hikkauksen.","wrong6":"Oho! Tämä vastaus lipsahti siemenelle.","joke1":"Miksi hamsteri toi tikkaat niitylle? Saavuttaaksesi siemenet korkealle!","joke2":"Pyysin siemenpurkin avaamaan. Se jätti minut roikkumaan!","joke3":"Lempiurheiluni on siemenkilpailu. Voitan aina, varsinkin kun aloitan kulhosta!","eating":"Crunch, siemen! 🌻","mistake":"Teit virheen: valitsit \"%1$s\", mutta \"%2$s\" italiaksi on \"%3$s\". Oikea vastaus on \"%3$s\".","restart":"Teit %1$s virhettä – yli 5! Luku alkaa alusta.","errorTitle":"Virheet tarkistettavaksi","errorTranslation":"Italian käännös","errorYourAnswer":"vastauksesi","errorMore":"…ja %1$s aikaisempaa virhettä","quizQuestion":"Nopea tietokilpailu! Kuinka sanot \"%1$s\" italiaksi? Kirjoita vastauksesi alle. Voit pyytää \"vinkkiä\", sanoa \"ohita\" tai \"peruuta tietokilpailu\".","quizHint":"Vihje: vastaus alkaa \"%1$s\" ja sisältää %2$s merkkiä. Yritä uudelleen!","quizWrong":"Ei aivan, mutta olet oikeilla jäljillä! Vastaus alkaa \"%1$s\" ja päättyy \"%2$s\"... Yritä uudelleen!","quizReveal":"Oikea vastaus oli \"%1$s\" (\"%2$s\"). Ei hätää – virheet auttavat meitä muistamaan! Haluatko toisen kysymyksen? Sano \"kysely minulle\".","quizCorrect":"Aivan oikein! \"%1$s\" italiaksi on \"%2$s\". 🎉 Haluatko toisen kysymyksen? Sano \"kysely minulle\".","quizCancelled":"Ei hätää, tietokilpailu keskeytetty. Aina kun olet valmis, sano \"kysely minulle\"!","wordOfDay":"Uusi sana: \"%1$s\". Englanniksi se on \"%2$s\". Sano se ääneen ja yritä käyttää sitä lauseessa!","translationWithEnglish":"italia: \"%1$s\" · Englanti: \"%2$s\". Yritä sanoa se ääneen ja käytä sitä sitten lauseessa!","translationSingle":"\"%1$s\" on italialainen sana. Kokeile käyttää sitä lauseessa!","notFoundCandidate":"En löytänyt sanaa \"%1$s\" oppituntien ja kirjojen sanojen joukosta. Kokeile helppoa sanaa, kuten \"gatto\", \"acqua\" tai \"grazie\", tai sano \"opeta minulle sana\"!","notFoundEmpty":"En löytänyt sitä sanaa oppitunneista ja kirjoista. Kokeile helppoa sanaa, kuten \"gatto\", \"acqua\" tai \"grazie\", tai sano \"opeta minulle sana\"!","topicMenu":"Varma! Voimme puhua tästä: %1$s. Valitse aihe alta tai kirjoita se itse!","fallback":"Olen kaikki korvat! Voimme puhua elokuvista, peleistä, urheilusta, musiikista ja muusta, kääntää sanoja ja lauseita, pelata tietokilpailua tai jakaa hamsterivitsiä. Kokeile \"mistä voimme puhua?\", \"Kuinka sanot gatto\" tai \"kysely minulle\".","welcome":"Hei%1$s! Olen Hammy 🐹. Voimme keskustella elokuvista, peleistä, urheilusta, musiikista ja muusta, kääntää sanoja tai pelata tietokilpailua: valitse ehdotus alta tai kirjoita minulle!","greeting":"Hei%1$s! Olen Hammy, opintokaverisi. Voimme keskustella, kääntää sanan tai pelata tietokilpailua: mistä haluaisit aloittaa?","thanks":"Tervetuloa! Nautin oppimisesta kanssasi. Jokainen uusi sana on uusi auringonkukansiemen pienessä edistymispurkissamme.","goal":"Tavoitteesi on: %1$s. Oppituntini ja vastaukseni valmistetaan offline-tilassa ja pysyvät näiden aiheiden sisällä.","suggestionTopics":"Mistä voimme puhua?","suggestionQuiz":"Kysy minulta","suggestionWord":"Opeta minulle sana","suggestionJoke":"Kerro minulle vitsi","suggestionHint":"Vihje","suggestionSkip":"Ohita","suggestionCancel":"Peru tietokilpailu","backToSuggestions":"↩︎ Takaisin ehdotuksiin","placeholderAnswer":"Kirjoita vastauksesi…","placeholderChat":"Kirjoita Hammylle…","statusOffline":"Offline · valmiit vastaukset","statusBackendMissing":"Offline · AI-taustaosaa ei ole asetettu","statusAiOnline":"AI verkossa","noticeMissingUrl":"Tekoälyn tausta-URL-osoite puuttuu: vastataan offline-tilassa toistaiseksi.","noticeFailure":"Anteeksi, en löytänyt vastausta juuri nyt. Kokeile toista kysymystä tai valitse ehdotus.","statusThinking":"Hammy miettii…","noticeOfflineFallback":"Vastataan offline-tilassa toistaiseksi.","gameNudgeTitle":"Hammylla on idea!","gameNudgeText":"Entä nopea minipeli? Kaksi minuuttia harjoitella sanojasi samalla kun pidät hauskaa!","gameNudgePlay":"Pelaa nyt","gameNudgeLater":"Myöhemmin","cat_film":"elokuvia ja sarjoja","cat_giochi":"pelejä","cat_sport":"urheilu","cat_musica":"musiikkia","cat_animali":"eläimet","cat_cibo":"ruokaa","cat_viaggi":"matkustaa","cat_scuola_lavoro":"koulu ja työ","cat_famiglia_amici":"perhe ja ystävät","topicLabel_film":"Elokuvat ja TV","topicLabel_giochi":"Pelit","topicLabel_sport":"Urheilu","topicLabel_musica":"Musiikki","topicLabel_animali":"Eläimet","topicLabel_cibo":"Ruokaa","topicLabel_viaggi":"Matkustaa","topicLabel_scuola_lavoro":"Koulu & työ","topicLabel_famiglia_amici":"Perhe & ystävät","topicReply_film":"Valot, kamera, toimintaa! 🎬 Italiaksi voit sanoa \"film\" (elokuva), \"attore\" (näyttelijä), \"episodio\" (jakso). Mitä elokuvaa tai sarjaa katsot nykyään? Voin auttaa sinua kuvailemaan sitä italiaksi!","topicReply_giochi":"Hieno idea puhua peleistä! 🎮 Italiaksi voit sanoa \"gioco\" (peli), \"giocare\" (pelaa), \"videogioco\" (videopeli). Rakastan myös tietokilpailujen ja pelien pelaamista tässä sovelluksessa! Millaisista peleistä pidät: lautapeleistä, videopeleistä vai urheilusta?","topicReply_sport":"Niin paljon energiaa! ⚽ Italiaksi voit sanoa \"pallone\" (pallo), \"nuotare\" (uida), \"squadra\" (joukkue). Venyttelen tassuja: mistä urheilulajista pidät?","topicReply_musica":"Musiikin aika! 🎵 Italiaksi voi sanoa \"canzone\" (laulu), \"chitarra\" (kitara), \"concerto\" (konsertti). Mitä musiikkia kuuntelet opiskellessasi tai rentoutuessasi?","topicReply_animali":"Mikä ihana idea puhua eläimistä! 🐾 Italiaksi voi sanoa \"ruoko\" (koira), \"gatto\" (kissa), \"uccellino\" (pieni lintu). Minä esimerkiksi olen \"criceto\" (hamsteri)! Mikä on lempi eläimesi?","topicReply_cibo":"Puhutaan ruoasta! 🍕 Italiaksi voi sanoa \"pane\" (leipä), \"pasta\" (pasta), \"gelato\" (jäätelö). Lempilauseeni on \"semi di girasole\" (auringonkukansiemenet)! Mikä on lempiruokasi?","topicReply_viaggi":"Olen valmis matkaan! ✈️ Italiaksi voit sanoa \"treno\" (juna), \"aereo\" (lentokone), \"valigia\" (matkalaukku). Minne haluaisit mennä: Roomaan, Firenzeen vai... kodikas kaivoni täynnä siemeniä?","topicReply_scuola_lavoro":"Keskustellaan koulusta ja työstä! 📚 Italiaksi voi sanoa \"libro\" (kirja), \"compito\" (läksy), \"ufficio\" (toimisto). Mitä opiskelet tai mitä työtä haluaisit tehdä?","topicReply_famiglia_amici":"Mikä ihana aihe! 💛 Italiaksi voi sanoa \"amico\" (ystävä), \"famiglia\" (perhe), \"fratello\" (veli). Kerro joku, josta välität: miten kuvailisit häntä italiaksi?"},
  "hu": {"ready":"Válassz egy választ!","correct1":"Jobbra! A kis mancsaim tapsolnak!","correct2":"Tökéletes! Ez a fordítás megérdemel egy csavart!","correct3":"Ragyogó! Még a bal bajuszom is lenyűgözött.","correct4":"Pontosan helyes! Fel a füled, hallgasd a zenét!","continue1":"Folytasd! A következő lecke vár.","continue2":"Tovább! Minden válasz egy újabb lépés előre.","continue3":"Ne álljon meg most – készen áll a következő kihívásra!","wrong1":"Dehogy! Ez a válasz rossz irányt vett. Próbáld újra!","wrong2":"Hoppá! Még a napraforgómagom is jobban sejtette.","wrong3":"Ez a fordítás eltévedt. Próbáljuk meg újra!","wrong4":"Jobb bajuszom egy második véleményt kér.","wrong5":"Bezár... valahogy. Próbáld újra, mielőtt csuklást kapok.","wrong6":"Hoppá! Ez a válasz elcsúszott.","joke1":"Miért hozott a hörcsög létrát a rétre? Hogy elérje a magokat a magasba!","joke2":"Megkértem a magüveget, hogy nyissa ki. Engem lógva hagyott!","joke3":"Kedvenc sportágam a vetőmagverseny. Mindig nyerek, főleg ha a tál mellett kezdek!","eating":"Crunch, egy mag! 🌻","mistake":"Hibát követett el: a „%1$s” kifejezést választotta, de a „%2$s” olaszul „%3$s”. A helyes válasz: „%3$s”.","restart":"%1$s hibát követett el – több mint 5-öt! A fejezet elölről kezdődik.","errorTitle":"Felülvizsgálandó hibák","errorTranslation":"Olasz fordítás","errorYourAnswer":"a válaszod","errorMore":"…és %1$s korábbi hiba","quizQuestion":"Gyors kvíz! Hogyan mondják olaszul, hogy „%1$s”? Írja be válaszát alább. Kérhet „tippet”, mondhatja, hogy „kihagyja” vagy „megszakíthatja a kvízt”.","quizHint":"Tipp: a válasz „%1$s” karakterrel kezdődik, és %2$s karakterből áll. Próbáld újra!","quizWrong":"Nem egészen, de jó úton haladsz! A válasz „%1$s” karakterrel kezdődik és „%2$s”-ra végződik... Próbáld újra!","quizReveal":"A helyes válasz „%1$s” volt (a „%2$s” kifejezésre). Ne aggódj – a hibák segítenek emlékezni! Kérsz ​​még egy kérdést? Mondd, hogy „kvízelj meg engem”.","quizCorrect":"Pontosan helyes! A „%1$s” olaszul „%2$s”. 🎉 Szeretnél még egy kérdést? Mondd, hogy „kvízelj meg engem”.","quizCancelled":"Semmi gond, a kvíz szünetel. Amikor készen állsz, mondd azt, hogy „kvízelj!”","wordOfDay":"Új szó: „%1$s”. Angolul „%2$s”. Mondd ki hangosan, és próbáld meg mondatban használni!","translationWithEnglish":"Olasz: „%1$s” · Angol: „%2$s”. Próbáld kimondani, majd használd mondatban!","translationSingle":"A „%1$s” olasz szó. Próbáld meg mondatban használni!","notFoundCandidate":"Nem találtam a „%1$s” szót a leckékben és a könyvekben szereplő szavak között. Próbáljon ki egy egyszerű szót, például „gatto”, „acqua” vagy „grazie”, vagy mondja azt, hogy „taníts meg egy szót”!","notFoundEmpty":"Nem találtam ezt a szót az órákon és a könyvekben. Próbáljon ki egy egyszerű szót, például „gatto”, „acqua” vagy „grazie”, vagy mondja azt, hogy „taníts meg egy szót”!","topicMenu":"Persze! Erről beszélhetünk: %1$s. Válasszon témát alább, vagy írja be saját maga!","fallback":"csupa fül vagyok! Beszélhetünk filmekről, játékokról, sportról, zenéről és egyebekről, szavakat és kifejezéseket fordíthatunk, kvízt játszhatunk, vagy megoszthatunk egy hörcsög viccet. Próbáld ki a „miről beszélhetünk?”, „hogyan mondod, hogy gatto” vagy „kérdezz meg engem” kifejezést.","welcome":"Szia %1$s! Hammy vagyok 🐹. Cseveghetünk filmekről, játékokról, sportról, zenéről és egyebekről, fordíthatunk szavakat vagy játszhatunk egy kvízt: válassz egy javaslatot lent, vagy írj nekem!","greeting":"Szia %1$s! Hammy vagyok, a tanulótársad. Cseveghetünk, lefordíthatunk egy szót vagy játszhatunk egy kvízt: mivel szeretnél kezdeni?","thanks":"Szívesen! Szívesen tanulok veled. Minden új szó egy újabb napraforgómag a mi kis haladás tégelyünkben.","goal":"Az Ön célja: %1$s. A leckéim és a válaszaim offline módban készülnek, és ezeken a témákon belül maradnak.","suggestionTopics":"Miről beszélhetünk?","suggestionQuiz":"Kérdezzen meg engem","suggestionWord":"Taníts meg egy szót","suggestionJoke":"Mondj egy viccet","suggestionHint":"Tipp","suggestionSkip":"Kihagyás","suggestionCancel":"Kvíz lemondása","backToSuggestions":"↩︎ Vissza a javaslatokhoz","placeholderAnswer":"Írja be a választ…","placeholderChat":"Írj Hammynak…","statusOffline":"Offline · kész válaszok","statusBackendMissing":"Offline · AI-háttér nincs beállítva","statusAiOnline":"AI online","noticeMissingUrl":"A mesterséges intelligencia háttér-URL-je hiányzik: egyelőre offline módban válaszol.","noticeFailure":"Elnézést, most nem találtam választ. Próbáljon ki egy másik kérdést, vagy válasszon egy javaslatot.","statusThinking":"Hammy azon gondolkodik…","noticeOfflineFallback":"Egyelőre offline válaszol.","gameNudgeTitle":"Hammynak van egy ötlete!","gameNudgeText":"Mit szólnál egy gyors minijátékhoz? Két perc, hogy gyakorold a szavaidat szórakozás közben!","gameNudgePlay":"Játssz most","gameNudgeLater":"Később","cat_film":"filmek és sorozatok","cat_giochi":"játékok","cat_sport":"sport","cat_musica":"zene","cat_animali":"állatokat","cat_cibo":"élelmiszer","cat_viaggi":"utazás","cat_scuola_lavoro":"iskola és munka","cat_famiglia_amici":"család és barátok","topicLabel_film":"Filmek és TV","topicLabel_giochi":"Játékok","topicLabel_sport":"Sport","topicLabel_musica":"Zene","topicLabel_animali":"Állatok","topicLabel_cibo":"Élelmiszer","topicLabel_viaggi":"Utazás","topicLabel_scuola_lavoro":"Iskola és munka","topicLabel_famiglia_amici":"Család és barátok","topicReply_film":"Fények, kamera, akció! 🎬 Olaszul lehet mondani, hogy „film” (film), „attore” (színész), „episodio” (epizód). Milyen filmet vagy sorozatot nézel mostanában? Segítek leírni olaszul!","topicReply_giochi":"Remek ötlet a játékokról való beszélgetéshez! 🎮 Olaszul mondhatja, hogy „gioco” (játék), „giocare” (játszani), „videogioco” (videojáték). Én is szeretek kvízekkel és játékokkal játszani ebben az alkalmazásban! Milyen játékokat szeret: társasjátékokat, videojátékokat vagy sportokat?","topicReply_sport":"Annyi energia! ⚽ Olaszul lehet mondani, hogy „pallone” (labda), „nuotare” (úszni), „squadra” (csapat). Mancsnyújtást végzek: milyen sportot szeretsz?","topicReply_musica":"Zene idő! 🎵 Olaszul lehet mondani, hogy „canzone” (dal), „chitarra” (gitár), „concerto” (koncert). Milyen zenét hallgatsz tanulás vagy pihenés közben?","topicReply_animali":"Milyen jó ötlet állatokról beszélni! 🐾 Olaszul lehet mondani, hogy „cane” (kutya), „gatto” (macska), „uccellino” (kismadár). Én például „criceto” (hörcsög) vagyok! Mi a kedvenc állatod?","topicReply_cibo":"Beszéljünk az ételekről! 🍕 Olaszul lehet mondani, hogy „pane” (kenyér), „pasta” (tészta), „gelato” (fagylalt). A kedvenc mondatom a „semi di girasole” (napraforgómag)! Mi a kedvenc ételed?","topicReply_viaggi":"Készen állok az utazásra! ✈️ Olaszul lehet mondani, hogy „treno” (vonat), „aereo” (repülőgép), „valigia” (bőrönd). Hová szeretnél eljutni: Rómába, Firenzébe vagy... az én hangulatos, magvakkal teli odúmba?","topicReply_scuola_lavoro":"Beszéljünk az iskoláról és a munkáról! 📚 Olaszul lehet mondani, hogy „libro” (könyv), „compito” (házi feladat), „ufficio” (iroda). Mit tanulsz, vagy milyen munkát szeretnél csinálni?","topicReply_famiglia_amici":"Milyen kedves téma! 💛 Olaszul mondhatjuk, hogy „amico” (barát), „famiglia” (család), „fratello” (testvér). Meséljen valakiről, akit érdekel: hogyan jellemezné őket olaszul?"},
  "cs": {"ready":"Vyberte odpověď!","correct1":"Právo! Moje malé tlapky tleskají!","correct2":"Perfektní! Ten překlad si zaslouží zvrat!","correct3":"Brilantní! Dokonce i můj levý vous je ohromen.","correct4":"Přesně tak! Uši vzhůru, pusťte hudbu!","continue1":"Pokračuj! Vaše další lekce čeká.","continue2":"Kupředu! Každá odpověď je dalším krokem vpřed.","continue3":"Nepřestávejte teď – jste připraveni na další výzvu!","wrong1":"Ne! Ta odpověď nabrala špatný směr. Zkuste to znovu!","wrong2":"Jejda! I moje slunečnicové semínko hádalo lépe.","wrong3":"Ten překlad se zatoulal. Zkusme to znovu!","wrong4":"Můj pravý vous si žádá druhý názor.","wrong5":"Zavřít... tak nějak. Zkuste to znovu, než dostanu škytavku.","wrong6":"Jejda! Tato odpověď uklouzla na semínku.","joke1":"Proč si křeček přinesl na louku žebřík? Aby se semínka dostala vysoko!","joke2":"Požádal jsem o otevření sklenice se semeny. Nechalo mě to viset!","joke3":"Můj oblíbený sport je závodění semen. Vždycky vyhraju, zvlášť když začnu mísou!","eating":"Crunch, semínko! 🌻","mistake":"Udělali jste chybu: vybrali jste „%1$s“, ale „%2$s“ v italštině je „%3$s“. Správná odpověď je „%3$s“.","restart":"Udělali jste %1$s chyb – více než 5! Kapitola začíná znovu od začátku.","errorTitle":"Chyby ke kontrole","errorTranslation":"Italský překlad","errorYourAnswer":"vaše odpověď","errorMore":"…a %1$s dřívějších chyb","quizQuestion":"Rychlý kvíz! Jak se řekne „%1$s“ italsky? Níže zadejte svou odpověď. Můžete požádat o „nápovědu“, říci „přeskočit“ nebo „zrušit kvíz“.","quizHint":"Tip: odpověď začíná „%1$s“ a má %2$s znaků. Zkuste to znovu!","quizWrong":"Ne tak docela, ale jste na správné cestě! Odpověď začíná „%1$s“ a končí „%2$s“... Zkuste to znovu!","quizReveal":"Správná odpověď byla „%1$s“ (pro „%2$s“). Žádný strach – chyby nám pomáhají pamatovat si! Chcete další otázku? Řekněte „kvíz mě“.","quizCorrect":"Přesně tak! „%1$s“ v italštině je „%2$s“. 🎉 Chcete další otázku? Řekněte „kvíz mě“.","quizCancelled":"Žádný problém, kvíz pozastaven. Kdykoli budete připraveni, řekněte „quiz me“!","wordOfDay":"Nové slovo: „%1$s“. V angličtině je to „%2$s“. Řekněte to nahlas a zkuste to použít ve větě!","translationWithEnglish":"Italština: “%1$s” · Angličtina: “%2$s”. Zkuste to říct nahlas a pak to použijte ve větě!","translationSingle":"„%1$s“ je italské slovo. Zkuste to použít ve větě!","notFoundCandidate":"Mezi slovy v lekcích a knihách jsem nenašel „%1$s“. Zkuste jednoduché slovo jako „gatto“, „acqua“ nebo „grazie“ nebo řekněte „nauč mě slovo“!","notFoundEmpty":"V lekcích a knihách jsem to slovo nenašel. Zkuste jednoduché slovo jako „gatto“, „acqua“ nebo „grazie“ nebo řekněte „nauč mě slovo“!","topicMenu":"Jasně! Zde je to, o čem můžeme mluvit: %1$s. Vyberte si téma níže nebo ho napište sami!","fallback":"Jsem celé uši! Můžeme si povídat o filmech, hrách, sportu, hudbě a dalších věcech, překládat slova a fráze, hrát kvíz nebo se podělit o vtip s křečkem. Zkuste „o čem se můžeme bavit?“, „jak se řekne gatto“ nebo „kvíz mě“.","welcome":"Dobrý den, %1$s! Jsem Hammy 🐹. Můžeme si povídat o filmech, hrách, sportu, hudbě a dalších věcech, překládat slova nebo hrát kvíz: níže vyberte návrh nebo mi napište!","greeting":"Dobrý den, %1$s! Jsem Hammy, váš studijní kamarád. Můžeme si popovídat, přeložit slovo nebo zahrát kvíz: čím byste chtěli začít?","thanks":"nemáš zač! Rád se s tebou učím. Každé nové slovo je dalším slunečnicovým semínkem v naší malé pokrokové skleničce.","goal":"Váš cíl je: %1$s. Moje lekce a odpovědi jsou připravovány offline a zůstávají v rámci těchto témat.","suggestionTopics":"O čem si můžeme povídat?","suggestionQuiz":"Vyzkoušejte mě","suggestionWord":"Nauč mě slovo","suggestionJoke":"Řekni mi vtip","suggestionHint":"Nápověda","suggestionSkip":"Přeskočit","suggestionCancel":"Zrušit kvíz","backToSuggestions":"↩︎ Zpět na návrhy","placeholderAnswer":"Napište svou odpověď…","placeholderChat":"Napište Hammymu…","statusOffline":"Offline · připravené odpovědi","statusBackendMissing":"Offline · Backend AI není nastaven","statusAiOnline":"AI online","noticeMissingUrl":"Chybí backendová URL AI: odpověď prozatím offline.","noticeFailure":"Omlouvám se, teď jsem nenašel odpověď. Zkuste jinou otázku nebo vyberte návrh.","statusThinking":"Hammy přemýšlí…","noticeOfflineFallback":"Zatím odpovídám offline.","gameNudgeTitle":"Hammy má nápad!","gameNudgeText":"Co takhle rychlá minihra? Dvě minuty na procvičování slovíček a zároveň se bavte!","gameNudgePlay":"Hrajte nyní","gameNudgeLater":"Později","cat_film":"filmy a seriály","cat_giochi":"hry","cat_sport":"sport","cat_musica":"hudba","cat_animali":"zvířat","cat_cibo":"jídlo","cat_viaggi":"cestování","cat_scuola_lavoro":"škola a práce","cat_famiglia_amici":"rodinu a přátele","topicLabel_film":"Filmy a TV","topicLabel_giochi":"Hry","topicLabel_sport":"Sport","topicLabel_musica":"Hudba","topicLabel_animali":"Zvířata","topicLabel_cibo":"Jídlo","topicLabel_viaggi":"Cestování","topicLabel_scuola_lavoro":"Škola a práce","topicLabel_famiglia_amici":"Rodina a přátelé","topicReply_film":"Světla, kamera, akce! 🎬 Italsky můžete říct „film“ (film), „attore“ (herec), „episodio“ (epizoda). Na jaký film nebo seriál se v těchto dnech díváte? Pomůžu vám to popsat italsky!","topicReply_giochi":"Skvělý nápad mluvit o hrách! 🎮 Italsky můžete říct „gioco“ (hra), „giocare“ (hrát), „videogioco“ (videohra). Také miluji hraní kvízů a her v této aplikaci! Jaké hry vás baví: deskové hry, videohry nebo sporty?","topicReply_sport":"Tolik energie! ⚽ Italsky můžete říct „pallone“ (míč), „nuotare“ (plavat), „squadra“ (tým). Protahuji tlapky: jaký sport miluješ?","topicReply_musica":"Čas na hudbu! 🎵 Italsky můžete říct „canzone“ (píseň), „chitarra“ (kytara), „concerto“ (koncert). Jakou hudbu posloucháš, když se učíš nebo relaxuješ?","topicReply_animali":"Jak krásný nápad mluvit o zvířatech! 🐾 Italsky můžete říct „cane“ (pes), „gatto“ (kočka), „uccellino“ (ptáček). Já jsem například „criceto“ (křeček)! Jaké je tvé oblíbené zvíře?","topicReply_cibo":"Pojďme se bavit o jídle! 🍕 Italsky můžete říct „pane“ (chléb), „pasta“ (těstoviny), „gelato“ (zmrzlina). Moje oblíbená fráze je „semi di girasole“ (slunečnicová semínka)! Jaké je vaše oblíbené jídlo?","topicReply_viaggi":"Jsem připraven na výlet! ✈️ Italsky můžete říct „treno“ (vlak), „aereo“ (letadlo), „valigia“ (kufr). Kam byste chtěli jít: Řím, Florencie nebo... moje útulná nora plná semínek?","topicReply_scuola_lavoro":"Pojďme se bavit o škole a práci! 📚 Italsky můžete říct „libro“ (kniha), „compito“ (domácí úkol), „ufficio“ (kancelář). Co studuješ, nebo jakou práci bys chtěla dělat?","topicReply_famiglia_amici":"Jaké krásné téma! 💛 Italsky můžete říct „amico“ (přítel), „famiglia“ (rodina), „fratello“ (bratr). Řekni mi o někom, na kom ti záleží: jak bys ho popsal italsky?"},
  "sr": {"ready":"Изаберите одговор!","correct1":"Тачно! Моје мале шапе пљешћу!","correct2":"Савршено! Тај превод заслужује окретање!","correct3":"Сјајно! Чак је и мој леви брк импресиониран.","correct4":"Тачно тачно! Уши горе, пусти музику!","continue1":"Наставите даље! Ваша следећа лекција чека.","continue2":"Напред! Сваки одговор је још један корак напред.","continue3":"Не заустављајте се сада – спремни сте за следећи изазов!","wrong1":"Не! Тај одговор је скренуо наопако. Покушајте поново!","wrong2":"Упс! Чак је и моје сунцокретово семе погодило боље.","wrong3":"Тај превод је одлутао. Хајде да пробамо поново!","wrong4":"Мој десни брк тражи друго мишљење.","wrong5":"Близу... некако. Пробај поново пре него што добијем штуцање.","wrong6":"Упс! Тај је одговор оклизнуо у зрну.","joke1":"Зашто је хрчак донео мердевине на ливаду? Да дохвати семе високо!","joke2":"Замолио сам да се тегла за семе отвори. Остало ме је да висим!","joke3":"Мој омиљени спорт су трке семена. Увек побеђујем, посебно када почнем поред посуде!","eating":"Црунцх, семе! 🌻","mistake":"Погрешили сте: изабрали сте „%1$s“, али „%2$s“ на италијанском је „%3$s“. Тачан одговор је „%3$s“.","restart":"Направили сте %1$s грешака—више од 5! Поглавље почиње испочетка.","errorTitle":"Грешке за преглед","errorTranslation":"италијански превод","errorYourAnswer":"ваш одговор","errorMore":"…и %1$s ранијих грешака","quizQuestion":"Брзи квиз! Како се каже „%1$s“ на италијанском? Упишите свој одговор испод. Можете тражити „наговештај“, рећи „прескочити“ или „откажи квиз“.","quizHint":"Савет: одговор почиње са „%1$s“ и има %2$s знакова. Покушајте поново!","quizWrong":"Не баш, али на правом сте путу! Одговор почиње са „%1$s“ и завршава се са „%2$s“... Покушајте поново!","quizReveal":"Тачан одговор је био „%1$s“ (за „%2$s“). Без бриге – грешке нам помажу да запамтимо! Хоћеш још једно питање? Реците „питајте ме“.","quizCorrect":"Тачно тачно! „%1$s“ на италијанском је „%2$s“. 🎉 Желите још једно питање? Реците „питајте ме“.","quizCancelled":"Нема проблема, квиз је паузиран. Кад год сте спремни, реците „питај ме“!","wordOfDay":"Нова реч: „%1$s“. На енглеском је „%2$s“. Реците то наглас и покушајте да то употребите у реченици!","translationWithEnglish":"Италијански: „%1$s“ · Енглески: „%2$s“. Покушајте да то изговорите наглас, а затим га употребите у реченици!","translationSingle":"„%1$s“ је италијанска реч. Покушајте да га употребите у реченици!","notFoundCandidate":"Нисам могао да пронађем „%1$s“ међу речима у лекцијама и књигама. Пробајте лаку реч попут „гатто“, „ацкуа“ или „гразие“ или реците „научи ме реч“!","notFoundEmpty":"Нисам могао да нађем ту реч у лекцијама и књигама. Пробајте лаку реч попут „гатто“, „ацкуа“ или „гразие“ или реците „научи ме реч“!","topicMenu":"Наравно! Ево о чему можемо да причамо: %1$s. Изаберите тему испод или је унесите сами!","fallback":"Сав сам у ушима! Можемо разговарати о филмовима, игрицама, спорту, музици и још много тога, преводити речи и фразе, играти квиз или поделити шалу о хрчку. Покушајте „о чему можемо да причамо?“, „како се каже гато“ или „питај ме“.","welcome":"Здраво%1$s! Ја сам Хами 🐹. Можемо да ћаскамо о филмовима, игрицама, спорту, музици и још много тога, преводимо речи или играмо квиз: изаберите предлог испод или ми само пишите!","greeting":"Здраво%1$s! Ја сам Хами, твој другар из студија. Можемо да ћаскамо, преведемо реч или играмо квиз: са чиме бисте желели да почнете?","thanks":"Нема на чему! Уживам да учим са тобом. Свака нова реч је још једно семе сунцокрета у нашој малој тегли за напредак.","goal":"Ваш циљ је: %1$s. Моје лекције и одговори су припремљени ван мреже и остају у оквиру ових тема.","suggestionTopics":"О чему можемо да причамо?","suggestionQuiz":"Испитај ме","suggestionWord":"Научи ме реч","suggestionJoke":"Испричај ми виц","suggestionHint":"Хинт","suggestionSkip":"Скип","suggestionCancel":"Откажи квиз","backToSuggestions":"↩ Назад на предлоге","placeholderAnswer":"Унесите свој одговор…","placeholderChat":"Пишите Хамију...","statusOffline":"Ван мреже · спремни одговори","statusBackendMissing":"Ван мреже · АИ позадина није подешена","statusAiOnline":"АИ онлине","noticeMissingUrl":"Недостаје АИ позадинска УРЛ адреса: за сада одговарам ван мреже.","noticeFailure":"Жао ми је, тренутно нисам могао да нађем одговор. Покушајте са другим питањем или изаберите предлог.","statusThinking":"Хами размишља…","noticeOfflineFallback":"За сада одговарам ван мреже.","gameNudgeTitle":"Хами има идеју!","gameNudgeText":"Шта кажете на брзу мини-игру? Два минута за вежбање речи док се забављате!","gameNudgePlay":"Играј сада","gameNudgeLater":"касније","cat_film":"филмова и серија","cat_giochi":"игрице","cat_sport":"спорт","cat_musica":"музика","cat_animali":"животиње","cat_cibo":"храну","cat_viaggi":"путовања","cat_scuola_lavoro":"школа и посао","cat_famiglia_amici":"породице и пријатеља","topicLabel_film":"Филмови и ТВ","topicLabel_giochi":"Игре","topicLabel_sport":"Спорт","topicLabel_musica":"Музика","topicLabel_animali":"Животиње","topicLabel_cibo":"Храна","topicLabel_viaggi":"Травел","topicLabel_scuola_lavoro":"Школа и посао","topicLabel_famiglia_amici":"Породица и пријатељи","topicReply_film":"Светла, камера, акција! 🎬 На италијанском можете рећи „филм” (филм), „атторе” (глумац), „еписодио” (епизода). Који филм или серију гледате ових дана? Могу вам помоћи да то опишете на италијанском!","topicReply_giochi":"Одлична идеја за разговор о играма! 🎮 На италијанском можете рећи „гиоцо“ (игра), „гиоцаре“ (играти), „видеогиоцо“ (видео игра). Такође волим да играм квизове и игре у овој апликацији! Које врсте игара волите: друштвене игре, видео игре или спорт?","topicReply_sport":"Толико енергије! ⚽ На италијанском можете рећи „паллоне” (лопта), „нуотаре” (пливати), „скуадра” (тим). Радим истезање шапа: који спорт волиш?","topicReply_musica":"Време за музику! 🎵 На италијанском можете рећи „цанзоне” (песма), „цхитарра” (гитара), „цонцерто” (концерт). Коју музику слушаш када учиш или се опушташ?","topicReply_animali":"Каква дивна идеја да причамо о животињама! 🐾 На италијанском можете рећи „цане” (пас), „гатто” (мачка), „уццеллино” (птичица). Ја сам, на пример, „црицето“ (хрчак)! Која је твоја омиљена животиња?","topicReply_cibo":"Хајде да причамо о храни! 🍕 На италијанском можете рећи „пане“ (хлеб), „паста“ (тестенина), „гелато“ (сладолед). Моја омиљена фраза је „семи ди гирасоле“ (семенке сунцокрета)! Које је твоје омиљено јело?","topicReply_viaggi":"Спреман сам за пут! ✈ На италијанском можете рећи „трено” (воз), „аерео” (авион), „валигиа” (кофер). Где бисте желели да идете: Рим, Фиренца или... моја удобна јазбина пуна семена?","topicReply_scuola_lavoro":"Хајде да причамо о школи и послу! 📚 На италијанском можете рећи „либро“ (књига), „цомпито“ (домаћи задатак), „уффицио“ (канцеларија). Шта студираш, или који посао би волео да радиш?","topicReply_famiglia_amici":"Како лепа тема! 💛 На италијанском можете рећи „амицо“ (пријатељ), „фамиглиа“ (породица), „фрателло“ (брат). Реците ми о некоме до кога вам је стало: како бисте га описали на италијанском?"},
  "hr": {"ready":"Odaberite odgovor!","correct1":"Pravo! Moje male šape plješću!","correct2":"Savršen! Taj prijevod zaslužuje vrtjeti!","correct3":"Briljantno! Čak je i moj lijevi brk impresioniran.","correct4":"Upravo tako! Slušaj gore, slušaj glazbu!","continue1":"Samo tako nastavi! Vaša sljedeća lekcija čeka.","continue2":"Naprijed! Svaki odgovor je još jedan korak naprijed.","continue3":"Nemojte sada stati—spremni ste za sljedeći izazov!","wrong1":"Ne! Taj je odgovor krenuo krivim putem. Pokušajte ponovno!","wrong2":"Ups! Čak su i moje sjemenke suncokreta bolje pogodile.","wrong3":"Taj je prijevod odlutao. Pokušajmo ponovno!","wrong4":"Moj desni brk traži drugo mišljenje.","wrong5":"Blizu... nekako. Pokušajte ponovno prije nego što počnem štucati.","wrong6":"Ups! Taj je odgovor skliznuo na sjeme.","joke1":"Zašto je hrčak donio ljestve na livadu? Da dosegnem sjeme visoko!","joke2":"Zamolio sam da se posuda sa sjemenkama otvori. Ostavio me na cedilu!","joke3":"Moj omiljeni sport je utrka sjemenki. Uvijek pobjeđujem, pogotovo kad startam pored zdjele!","eating":"Crunch, sjemenka! 🌻","mistake":"Pogriješili ste: odabrali ste \"%1$s\", ali \"%2$s\" na talijanskom je \"%3$s\". Točan odgovor je “%3$s”.","restart":"Napravili ste %1$s pogrešaka—više od 5! Poglavlje počinje ispočetka.","errorTitle":"Pogreške za pregled","errorTranslation":"talijanski prijevod","errorYourAnswer":"tvoj odgovor","errorMore":"…i %1$s ranijih grešaka","quizQuestion":"Brzi kviz! Kako se kaže “%1$s” na talijanskom? Upišite svoj odgovor ispod. Možete zatražiti \"savjet\", reći \"preskoči\" ili \"otkaži kviz\".","quizHint":"Savjet: odgovor počinje s “%1$s” i ima %2$s znakova. Pokušajte ponovno!","quizWrong":"Ne baš, ali na dobrom ste putu! Odgovor počinje s “%1$s” i završava s “%2$s”... Pokušajte ponovno!","quizReveal":"Točan odgovor bio je “%1$s” (za “%2$s”). Bez brige - greške nam pomažu da zapamtimo! Želite još jedno pitanje? Recite \"pitaj me\".","quizCorrect":"Upravo tako! “%1$s” na talijanskom je “%2$s”. 🎉 Želite još jedno pitanje? Recite \"pitaj me\".","quizCancelled":"Nema problema, kviz je pauziran. Kad god budete spremni, recite \"pitaj me\"!","wordOfDay":"Nova riječ: “%1$s”. Na engleskom je to “%2$s”. Recite to naglas i pokušajte to upotrijebiti u rečenici!","translationWithEnglish":"Talijanski: “%1$s” · Engleski: “%2$s”. Pokušajte to izgovoriti naglas, a zatim to upotrijebite u rečenici!","translationSingle":"“%1$s” je talijanska riječ. Pokušajte to upotrijebiti u rečenici!","notFoundCandidate":"Nisam mogao pronaći “%1$s” među riječima u lekcijama i knjigama. Isprobajte jednostavnu riječ poput \"gatto\", \"acqua\" ili \"grazie\" ili recite \"nauči me riječ\"!","notFoundEmpty":"Nisam mogao pronaći tu riječ u lekcijama i knjigama. Isprobajte jednostavnu riječ poput \"gatto\", \"acqua\" ili \"grazie\" ili recite \"nauči me riječ\"!","topicMenu":"Naravno! Evo o čemu možemo razgovarati: %1$s. Odaberite temu ispod ili je sami upišite!","fallback":"Pretvorio sam se u uši! Možemo razgovarati o filmovima, igrama, sportu, glazbi i još mnogo toga, prevoditi riječi i fraze, igrati kviz ili podijeliti šalu o hrčku. Pokušajte \"o čemu možemo razgovarati?\", \"kako se kaže gatto\" ili \"pitaj me\".","welcome":"Pozdrav%1$s! Ja sam Hammy 🐹. Možemo razgovarati o filmovima, igrama, sportu, glazbi i još mnogo toga, prevoditi riječi ili igrati kviz: odaberite prijedlog ispod ili mi jednostavno pišite!","greeting":"Pozdrav%1$s! Ja sam Hammy, tvoj prijatelj za učenje. Možemo razgovarati, prevesti riječ ili igrati kviz: s čime biste željeli započeti?","thanks":"Nema na čemu! Uživam učiti s tobom. Svaka nova riječ je još jedna sjemenka suncokreta u našoj maloj posudi za napredak.","goal":"Vaš cilj je: %1$s. Moje lekcije i odgovori pripremaju se izvan mreže i ostaju unutar ovih tema.","suggestionTopics":"O čemu možemo razgovarati?","suggestionQuiz":"ispitaj me","suggestionWord":"Nauči me riječ","suggestionJoke":"Ispričaj mi vic","suggestionHint":"Savjet","suggestionSkip":"Preskoči","suggestionCancel":"Otkaži kviz","backToSuggestions":"↩︎ Povratak na prijedloge","placeholderAnswer":"Upišite svoj odgovor…","placeholderChat":"Piši Hami...","statusOffline":"Izvan mreže · spremni odgovori","statusBackendMissing":"Izvan mreže · AI pozadina nije postavljena","statusAiOnline":"AI online","noticeMissingUrl":"Nedostaje AI pozadinski URL: trenutno odgovaram offline.","noticeFailure":"Žao mi je, sad nisam mogao pronaći odgovor. Pokušajte s drugim pitanjem ili odaberite prijedlog.","statusThinking":"Hammy razmišlja...","noticeOfflineFallback":"Za sada odgovaram izvan mreže.","gameNudgeTitle":"Hammy ima ideju!","gameNudgeText":"Što kažete na brzu mini igricu? Dvije minute za vježbanje riječi dok se zabavljate!","gameNudgePlay":"Igrajte sada","gameNudgeLater":"kasnije","cat_film":"filmova i serija","cat_giochi":"igre","cat_sport":"sport","cat_musica":"glazba","cat_animali":"životinje","cat_cibo":"hrane","cat_viaggi":"putovanja","cat_scuola_lavoro":"školu i posao","cat_famiglia_amici":"obitelj i prijatelji","topicLabel_film":"Filmovi i TV","topicLabel_giochi":"Igre","topicLabel_sport":"sport","topicLabel_musica":"Glazba","topicLabel_animali":"Životinje","topicLabel_cibo":"hrana","topicLabel_viaggi":"Putovanje","topicLabel_scuola_lavoro":"Škola i posao","topicLabel_famiglia_amici":"Obitelj i prijatelji","topicReply_film":"Svjetla, kamera, akcija! 🎬 Na talijanskom možete reći \"film\" (film), \"attore\" (glumac), \"episodio\" (epizoda). Koji film ili seriju gledate ovih dana? Mogu vam pomoći da ga opišete na talijanskom!","topicReply_giochi":"Sjajna ideja za razgovor o igrama! 🎮 Na talijanskom možete reći \"gioco\" (igra), \"giocare\" (igrati), \"videogioco\" (video igra). Također volim igrati kvizove i igre u ovoj aplikaciji! U kakvim igrama uživate: društvenim igrama, video igrama ili sportu?","topicReply_sport":"Toliko energije! ⚽ Na talijanskom možete reći “pallone” (lopta), “nuotare” (plivati), “squadra” (tim). Istežem šape: koji sport voliš?","topicReply_musica":"Vrijeme za glazbu! 🎵 Na talijanskom možete reći \"canzone\" (pjesma), \"chitarra\" (gitara), \"concerto\" (koncert). Koju glazbu slušate dok učite ili se opuštate?","topicReply_animali":"Kakva lijepa ideja za razgovor o životinjama! 🐾 Na talijanskom možete reći \"cane\" (pas), \"gatto\" (mačka), \"uccellino\" (ptičica). Ja sam, na primjer, “criceto” (hrčak)! Koja ti je najdraža životinja?","topicReply_cibo":"Razgovarajmo o hrani! 🍕 Na talijanskom možete reći “pane” (kruh), “pasta” (tjestenina), “gelato” (sladoled). Moja omiljena fraza je “semi di girasole” (sjemenke suncokreta)! Koje je tvoje omiljeno jelo?","topicReply_viaggi":"Spreman sam za put! ✈️ Na talijanskom možete reći “treno” (vlak), “aereo” (avion), “valigia” (kofer). Gdje biste željeli ići: Rim, Firenca ili... moja udobna jazbina puna sjemenki?","topicReply_scuola_lavoro":"Razgovarajmo o školi i poslu! 📚 Na talijanskom možete reći \"libro\" (knjiga), \"compito\" (domaća zadaća), \"ufficio\" (ured). Što studiraš, odnosno koji posao bi volio raditi?","topicReply_famiglia_amici":"Kakva lijepa tema! 💛 Na talijanskom možete reći “amico” (prijatelj), “famiglia” (obitelj), “fratello” (brat). Recite mi nešto o nekome do koga vam je stalo: kako biste ga opisali na talijanskom?"},
  "bg": {"ready":"Изберете отговор!","correct1":"вярно! Моите лапички пляскат!","correct2":"Перфектно! Този превод заслужава завъртане!","correct3":"Брилянтно! Дори левият ми мустак е впечатлен.","correct4":"Точно така! Вдигнете ушите, слушайте музиката!","continue1":"Продължавайте! Следващият ви урок ви чака.","continue2":"Напред! Всеки отговор е още една стъпка напред.","continue3":"Не спирайте сега – готови сте за следващото предизвикателство!","wrong1":"не! Този отговор взе погрешен път. Опитайте отново!","wrong2":"Опа! Дори моето слънчогледово семе позна по-добре.","wrong3":"Този превод се отклони. Нека опитаме отново!","wrong4":"Десният ми мустак пита за второ мнение.","wrong5":"Близо... нещо като. Опитайте отново, преди да получа хълцане.","wrong6":"Опа! Този отговор се изплъзна на семка.","joke1":"Защо хамстерът донесе стълба на поляната? Да достигнеш семената нависоко!","joke2":"Помолих буркана със семена да се отвори. Това ме остави да вися!","joke3":"Любимият ми спорт е състезанието със семена. Винаги печеля, особено когато започвам от купата!","eating":"Крънч, семка! 🌻","mistake":"Направихте грешка: избрахте „%1$s“, но „%2$s“ на италиански е „%3$s“. Правилният отговор е „%3$s“.","restart":"Направихте %1$s грешки — повече от 5! Главата започва отначало.","errorTitle":"Грешки за преглед","errorTranslation":"Превод на италиански","errorYourAnswer":"вашият отговор","errorMore":"…и %1$s предишни грешки","quizQuestion":"Бърз тест! Как се казва „%1$s“ на италиански? Въведете отговора си по-долу. Можете да поискате „подсказка“, да кажете „пропускане“ или „отмяна на теста“.","quizHint":"Съвет: отговорът започва с „%1$s“ и има %2$s знака. Опитайте отново!","quizWrong":"Не съвсем, но сте на прав път! Отговорът започва с „%1$s“ и завършва с „%2$s“... Опитайте отново!","quizReveal":"Правилният отговор беше „%1$s“ (за „%2$s“). Без притеснения – грешките ни помагат да запомним! Искате ли друг въпрос? Кажете „тест ме“.","quizCorrect":"Точно така! „%1$s“ на италиански е „%2$s“. 🎉 Искате ли друг въпрос? Кажете „тест ме“.","quizCancelled":"Няма проблем, тестът е на пауза. Всеки път, когато сте готови, кажете „тест ме“!","wordOfDay":"Нова дума: „%1$s“. На английски това е „%2$s“. Кажете го на глас и опитайте да го използвате в изречение!","translationWithEnglish":"Италиански: “%1$s” · Английски: “%2$s”. Опитайте да го кажете на глас, след това го използвайте в изречение!","translationSingle":"„%1$s“ е италианска дума. Опитайте да го използвате в изречение!","notFoundCandidate":"Не можах да намеря „%1$s“ сред думите в уроците и книгите. Опитайте с лесна дума като „gatto“, „acqua“ или „grazie“ или кажете „научи ме на дума“!","notFoundEmpty":"Не можах да намеря тази дума в уроците и книгите. Опитайте с лесна дума като „gatto“, „acqua“ или „grazie“ или кажете „научи ме на дума“!","topicMenu":"Разбира се! Ето за какво можем да говорим: %1$s. Изберете тема по-долу или я напишете сами!","fallback":"Цялата съм в ушите! Можем да говорим за филми, игри, спорт, музика и други, да превеждаме думи и фрази, да играем викторина или да споделяме виц за хамстер. Опитайте „за какво можем да говорим?“, „как се казва gatto“ или „питайте ме“.","welcome":"Здравейте%1$s! Аз съм Хами 🐹. Можем да разговаряме за филми, игри, спорт, музика и други, да превеждаме думи или да играем на тест: изберете предложение по-долу или просто ми пишете!","greeting":"Здравейте%1$s! Аз съм Хами, твоят приятел в обучението. Можем да чатим, да преведем дума или да играем на тест: с какво бихте искали да започнете?","thanks":"няма за какво! Приятно ми е да уча с вас. Всяка нова дума е още едно слънчогледово семе в нашия малък буркан за прогрес.","goal":"Вашата цел е: %1$s. Моите уроци и отговори се подготвят офлайн и остават в рамките на тези теми.","suggestionTopics":"За какво да говорим?","suggestionQuiz":"Разпитай ме","suggestionWord":"Научи ме на дума","suggestionJoke":"Разкажи ми виц","suggestionHint":"Подсказка","suggestionSkip":"Пропускане","suggestionCancel":"Отмяна на теста","backToSuggestions":"↩︎ Назад към предложенията","placeholderAnswer":"Въведете вашия отговор...","placeholderChat":"Пиши на Хами...","statusOffline":"Офлайн · готови отговори","statusBackendMissing":"Офлайн · AI backend не е зададен","statusAiOnline":"AI онлайн","noticeMissingUrl":"Липсва URL адресът на бекенда на AI: засега отговарям офлайн.","noticeFailure":"Съжалявам, току-що не можах да намеря отговор. Опитайте друг въпрос или изберете предложение.","statusThinking":"Хами си мисли...","noticeOfflineFallback":"Засега отговарям офлайн.","gameNudgeTitle":"Хами има идея!","gameNudgeText":"Какво ще кажете за бърза мини-игра? Две минути, за да упражните думите си, докато се забавлявате!","gameNudgePlay":"Играйте сега","gameNudgeLater":"по-късно","cat_film":"филми и сериали","cat_giochi":"игри","cat_sport":"спорт","cat_musica":"музика","cat_animali":"животни","cat_cibo":"храна","cat_viaggi":"пътуване","cat_scuola_lavoro":"училище и работа","cat_famiglia_amici":"семейство и приятели","topicLabel_film":"Филми и телевизия","topicLabel_giochi":"игри","topicLabel_sport":"спорт","topicLabel_musica":"Музика","topicLabel_animali":"животни","topicLabel_cibo":"храна","topicLabel_viaggi":"Пътуване","topicLabel_scuola_lavoro":"Училище и работа","topicLabel_famiglia_amici":"Семейство и приятели","topicReply_film":"Светлини, камера, екшън! 🎬 На италиански можете да кажете „film“ (филм), „attore“ (актьор), „episodio“ (епизод). Какъв филм или сериал гледате тези дни? Мога да ви помогна да го опишете на италиански!","topicReply_giochi":"Страхотна идея да говорим за игри! 🎮 На италиански можете да кажете „gioco“ (игра), „giocare“ (да играете), „videogioco“ (видео игра). Също така обичам да играя викторини и игрите в това приложение! Какви игри харесвате: настолни игри, видео игри или спорт?","topicReply_sport":"Толкова много енергия! ⚽ На италиански можете да кажете „pallone“ (топка), „nuotare“ (да плувате), „squadra“ (отбор). Правя разтягане на лапи: какъв спорт обичаш?","topicReply_musica":"Време за музика! 🎵 На италиански можете да кажете „canzone“ (песен), „chitarra“ (китара), „concerto“ (концерт). Каква музика слушате, когато учите или си почивате?","topicReply_animali":"Каква прекрасна идея да говорим за животни! 🐾 На италиански можете да кажете „cane“ (куче), „gatto“ (котка), „uccellino“ (птичка). Аз например съм “criceto” (хамстер)! Кое е любимото ти животно?","topicReply_cibo":"Да поговорим за храна! 🍕 На италиански можете да кажете „pane“ (хляб), „pasta“ (паста), „gelato“ (сладолед). Любимата ми фраза е \"semi di girasole\" (слънчогледови семки)! Кое е любимото ти ястие?","topicReply_viaggi":"Готов съм за пътешествие! ✈️ На италиански можете да кажете „treno“ (влак), „aereo“ (самолет), „valigia“ (куфар). Къде бихте искали да отидете: Рим, Флоренция или... моята уютна дупка, пълна със семена?","topicReply_scuola_lavoro":"Да поговорим за училище и работа! 📚 На италиански можете да кажете „libro“ (книга), „compito“ (домашна работа), „ufficio“ (офис). Какво учиш или каква работа би искал да работиш?","topicReply_famiglia_amici":"Каква прекрасна тема! 💛 На италиански можете да кажете „amico“ (приятел), „famiglia“ (семейство), „fratello“ (брат). Разкажете ми за някого, на когото държите: как бихте го описали на италиански?"},
  "am": {"ready":"መልስ ምረጥ!","correct1":"ቀኝ! ትናንሽ መዳፎቼ እያጨበጨቡ ነው!","correct2":"ፍጹም! ያ ትርጉሙ ግርግር ይገባዋል!","correct3":"ጎበዝ! የግራ ዊስክዬ እንኳን ተደንቋል።","correct4":"በትክክል ልክ! ያዳምጡ ፣ ሙዚቃውን ይመልከቱ!","continue1":"ቀጥሉበት! ቀጣዩ ትምህርትህ እየጠበቀ ነው።","continue2":"ወደ ፊት! እያንዳንዱ መልስ ሌላ እርምጃ ነው.","continue3":"አሁን አያቁሙ - ለሚቀጥለው ፈተና ዝግጁ ነዎት!","wrong1":"አይደለም! ያ መልስ የተሳሳተ አቅጣጫ ወሰደ። እንደገና ይሞክሩ!","wrong2":"ውይ! የኔ የሱፍ አበባ ዘር እንኳን በተሻለ ሁኔታ ገምቷል.","wrong3":"ያ ትርጉም ጠፋ። እንደገና እንሞክር!","wrong4":"የቀኝ ዊስክ ለሁለተኛ አስተያየት እየጠየቀ ነው።","wrong5":"ዝጋ... አይነት። ሂኩክ ከማግኘቴ በፊት እንደገና ይሞክሩ።","wrong6":"ውይ! ያ መልስ በዘሩ ላይ ተንሸራተተ።","joke1":"hamster ወደ ሜዳው መሰላል ለምን አመጣ? ወደ ላይ ዘሮች ለመድረስ!","joke2":"የዘር ማሰሮውን እንዲከፍት ጠየቅኩት። አንጠልጥሎ ቀረኝ!","joke3":"በጣም የምወደው ስፖርት የዘር ውድድር ነው። እኔ ሁልጊዜ አሸንፋለሁ, በተለይ እኔ ሳህን ጋር ስጀምር!","eating":"ክራንች ፣ ዘር! 🌻","mistake":"ስህተት ሰርተሃል፡ \"%1$s\"ን መርጠሃል፣ነገር ግን \"%2$s\" በጣሊያንኛ \"%3$s\" ነው። ትክክለኛው መልስ \"%3$s\" ነው።","restart":"%1$s ስህተቶችን ሰርተሃል—ከ5 በላይ! ምእራፉ ከመጀመሪያው ጀምሮ ይጀምራል.","errorTitle":"ለመገምገም ስህተቶች","errorTranslation":"የጣሊያን ትርጉም","errorYourAnswer":"መልስህ","errorMore":"…እና %1$s ቀደምት ስህተቶች","quizQuestion":"ፈጣን ጥያቄዎች! በጣሊያንኛ እንዴት \"%1$s\" ይላሉ? መልስህን ከዚህ በታች ተይብ። “ፍንጭ”፣ “ዝለል” ይበሉ ወይም “ጥያቄን ሰርዝ” ማለት ይችላሉ።","quizHint":"ፍንጭ፡ መልሱ የሚጀምረው በ\"%1$s\" ሲሆን %2$s ቁምፊዎች አሉት። እንደገና ይሞክሩ!","quizWrong":"በትክክል አይደለም፣ ግን በትክክለኛው መንገድ ላይ ነዎት! መልሱ በ\"%1$s\" ይጀምራል እና በ\"%2$s\" ያበቃል... እንደገና ይሞክሩ!","quizReveal":"ትክክለኛው መልስ \"%1$s\" (ለ\"%2$s\") ነበር። ምንም አይጨነቁ - ስህተቶች እንድናስታውስ ይረዱናል! ሌላ ጥያቄ ይፈልጋሉ? “ጥያቄ ጠይቁኝ” ይበሉ።","quizCorrect":"በትክክል ልክ! \"%1$s\" በጣሊያንኛ \"%2$s\" ነው። 🎉 ሌላ ጥያቄ ይፈልጋሉ? “ጥያቄ ጠይቁኝ” ይበሉ።","quizCancelled":"ችግር የለም፣ ጥያቄ ባለበት ቆሟል። ዝግጁ በሚሆኑበት ጊዜ ሁሉ “ጥያቄ ጠይቁኝ” ይበሉ!","wordOfDay":"አዲስ ቃል፡ \"%1$s\" በእንግሊዝኛ “%2$s” ነው። ጮክ ብለው ይናገሩ እና በአረፍተ ነገር ውስጥ ለመጠቀም ይሞክሩ!","translationWithEnglish":"ጣልያንኛ፡ “%1$s” · እንግሊዝኛ፡ “%2$s”። ጮክ ብለህ ለመናገር ሞክር፣ ከዚያ በአረፍተ ነገር ተጠቀም!","translationSingle":"\"%1$s\" የጣሊያን ቃል ነው። በአረፍተ ነገር ውስጥ ለመጠቀም ይሞክሩ!","notFoundCandidate":"በትምህርቶቹ እና በመጽሃፍቱ ውስጥ ካሉት ቃላት መካከል \"%1$s\" ማግኘት አልቻልኩም። እንደ “gatto”፣ “acqua” ወይም “grazie” ያሉ ቀላል ቃላትን ይሞክሩ ወይም “አንድ ቃል አስተምረኝ” ይበሉ!","notFoundEmpty":"በትምህርቶቹ እና በመጽሃፎቹ ውስጥ ያንን ቃል ማግኘት አልቻልኩም። እንደ “gatto”፣ “acqua” ወይም “grazie” ያሉ ቀላል ቃላትን ይሞክሩ ወይም “አንድ ቃል አስተምረኝ” ይበሉ!","topicMenu":"በእርግጠኝነት! ስለምንነጋገርበት ነገር ይኸውና፡ %1$s። ከዚህ በታች ርዕስ ይምረጡ ወይም እራስዎ ይፃፉ!","fallback":"እኔ ሁላ ጆሮ ነኝ! ስለ ፊልሞች፣ ጨዋታዎች፣ ስፖርት፣ ሙዚቃ እና ሌሎችም ማውራት፣ ቃላትን እና ሀረጎችን መተርጎም፣ ጥያቄዎችን መጫወት ወይም የሃምስተር ቀልድ ልንጋራ እንችላለን። \"ስለ ምን ማውራት እንችላለን?\"፣ \"ጋቶ እንዴት ነው የሚሉት\" ወይም \"quiz me\" ይሞክሩ።","welcome":"ሰላም%1$s! ሀሚ ነኝ 🐹 ስለ ፊልሞች ፣ ጨዋታዎች ፣ ስፖርት ፣ ሙዚቃ እና ሌሎችም ማውራት ፣ ቃላትን መተርጎም ወይም ጥያቄዎችን መጫወት እንችላለን-ከዚህ በታች አስተያየት ይምረጡ ወይም ይፃፉልኝ!","greeting":"ሰላም%1$s! እኔ ሃሚ ነኝ፣ የጥናት ጓደኛህ። መወያየት፣ ቃል መተርጎም ወይም ጥያቄዎችን መጫወት እንችላለን፡ በምን መጀመር ይፈልጋሉ?","thanks":"ምንም አይደል! ከእርስዎ ጋር መማር ያስደስተኛል. እያንዳንዱ አዲስ ቃል በእኛ ትንሽ የእድገት ማሰሮ ውስጥ ሌላ የሱፍ አበባ ዘር ነው።","goal":"ግብህ፡ %1$s ነው። የእኔ ትምህርቶች እና ምላሾች ከመስመር ውጭ ተዘጋጅተዋል እና በእነዚህ ርዕሶች ውስጥ ይቆያሉ።","suggestionTopics":"ስለ ምን ማውራት እንችላለን?","suggestionQuiz":"ጠይቁኝ","suggestionWord":"አንድ ቃል አስተምረኝ","suggestionJoke":"አንድ ቀልድ ንገረኝ","suggestionHint":"ፍንጭ","suggestionSkip":"ዝለል","suggestionCancel":"ጥያቄዎችን ሰርዝ","backToSuggestions":"↩︎ ወደ የአስተያየት ጥቆማዎች ተመለስ","placeholderAnswer":"መልስህን ተይብ…","placeholderChat":"ለሃሚ ይፃፉ…","statusOffline":"ከመስመር ውጭ · ዝግጁ ምላሾች","statusBackendMissing":"ከመስመር ውጭ · AI ጀርባ አልተዘጋጀም።","statusAiOnline":"AI በመስመር ላይ","noticeMissingUrl":"የ AI ጀርባ ዩአርኤል ይጎድላል፡ ለአሁን ከመስመር ውጭ ምላሽ መስጠት።","noticeFailure":"ይቅርታ፣ አሁን ምላሽ አላገኘሁም። ሌላ ጥያቄ ይሞክሩ ወይም ጥቆማ ይምረጡ።","statusThinking":"ሃሚ እያሰበ ነው…","noticeOfflineFallback":"ለአሁን ከመስመር ውጭ ምላሽ በመስጠት ላይ።","gameNudgeTitle":"ሀሚ ሀሳብ አለው!","gameNudgeText":"ስለ ፈጣን ሚኒ-ጨዋታስ? እየተዝናኑ ቃላትዎን ለመለማመድ ሁለት ደቂቃዎች!","gameNudgePlay":"አሁን አጫውት።","gameNudgeLater":"በኋላ","cat_film":"ፊልሞች እና ተከታታይ","cat_giochi":"ጨዋታዎች","cat_sport":"ስፖርት","cat_musica":"ሙዚቃ","cat_animali":"እንስሳት","cat_cibo":"ምግብ","cat_viaggi":"ጉዞ","cat_scuola_lavoro":"ትምህርት ቤት እና ስራ","cat_famiglia_amici":"ቤተሰብ እና ጓደኞች","topicLabel_film":"ፊልሞች እና ቲቪ","topicLabel_giochi":"ጨዋታዎች","topicLabel_sport":"ስፖርት","topicLabel_musica":"ሙዚቃ","topicLabel_animali":"እንስሳት","topicLabel_cibo":"ምግብ","topicLabel_viaggi":"ጉዞ","topicLabel_scuola_lavoro":"ትምህርት ቤት እና ስራ","topicLabel_famiglia_amici":"ቤተሰብ እና ጓደኞች","topicReply_film":"መብራቶች፣ ካሜራ፣ ተግባር! 🎬 በጣሊያንኛ “ፊልም” (ፊልም)፣ “አቶር” (ተዋናይ)፣ “episodio” (ክፍል) ማለት ይችላሉ። በእነዚህ ቀናት ምን ፊልም ወይም ተከታታይ እየተመለከቱ ነው? በጣሊያንኛ እንድትገልጹት ልረዳህ እችላለሁ!","topicReply_giochi":"ስለ ጨዋታዎች ማውራት ጥሩ ሀሳብ! 🎮 በጣሊያንኛ “gioco” (ጨዋታ)፣ “giocare” (ለመጫወት)፣ “ቪዲዮጂዮኮ” (የቪዲዮ ጨዋታ) ማለት ይችላሉ። በዚህ መተግበሪያ ውስጥ ጥያቄዎችን እና ጨዋታዎችን መጫወት እወዳለሁ! ምን ዓይነት ጨዋታዎችን ይወዳሉ፡ የሰሌዳ ጨዋታዎች፣ የቪዲዮ ጨዋታዎች ወይም ስፖርቶች?","topicReply_sport":"በጣም ብዙ ጉልበት! ⚽ በጣሊያንኛ “ፓሎን” (ኳስ)፣ “ኑኦታሬ” (ለመዋኘት)፣ “ስኳድራ” (ቡድን) ማለት ይችላሉ። እኔ paw ይወጠራል: ምን ዓይነት ስፖርት ይወዳሉ?","topicReply_musica":"የሙዚቃ ጊዜ! 🎵 በጣሊያንኛ “ካንዞን” (ዘፈን)፣ “ቺታርራ” (ጊታር)፣ “ኮንሰርቶ” (ኮንሰርት) ማለት ይችላሉ። ስታጠና ወይም ስትዝናና ምን ሙዚቃ ነው የምታዳምጠው?","topicReply_animali":"ስለ እንስሳት ማውራት እንዴት ጥሩ ሀሳብ ነው! 🐾 በጣሊያንኛ “አገዳ” (ውሻ)፣ “ጋቶ” (ድመት)፣ “uccellino” (ትንሽ ወፍ) ማለት ይችላሉ። እኔ ለምሳሌ “criceto” (hamster) ነኝ! የምትወደው እንስሳ ምንድን ነው?","topicReply_cibo":"ስለ ምግብ እንነጋገር! 🍕 በጣሊያንኛ \"ፓኔ\" (ዳቦ)፣ \"ፓስታ\" (ፓስታ)፣ \"ጌላቶ\" (አይስ ክሬም) ማለት ይችላሉ። የምወደው ሀረግ \"ከፊል ዲ ጊራሶል\" (የሱፍ አበባ ዘሮች) ነው! የምትወደው ምግብ ምንድን ነው?","topicReply_viaggi":"ለጉዞ ዝግጁ ነኝ! ✈️ በጣሊያንኛ \"ትሬኖ\" (ባቡር)፣ \"ኤሬኦ\" (አውሮፕላን)፣ \"ቫሊጂያ\" (ሻንጣ) ማለት ይችላሉ። ወዴት መሄድ ትፈልጋለህ፡ ሮም፣ ፍሎረንስ ወይስ... የእኔ ምቹ መቃብር በዘሮች የተሞላ?","topicReply_scuola_lavoro":"ስለ ትምህርት ቤት እና ስለ ሥራ እንነጋገር! 📚 በጣሊያንኛ “ሊብሮ” (መጽሐፍ)፣ “ኮምፒቶ” (የቤት ሥራ)፣ “ufficio” (ቢሮ) ማለት ይችላሉ። ምን ታጠናለህ፣ ወይም የትኛውን ሥራ መሥራት ትፈልጋለህ?","topicReply_famiglia_amici":"እንዴት ያለ አስደሳች ርዕስ ነው! 💛 በጣሊያንኛ “አሚኮ” (ጓደኛ)፣ “ፋሚግሊያ” (ቤተሰብ)፣ “ፍራቴሎ” (ወንድም) ማለት ይችላሉ። ስለምትወደው ሰው ንገረኝ፡ በጣሊያንኛ እንዴት ትገልጸዋለህ?"},
  "ha": {"ready":"Zabi amsa!","correct1":"Dama! 'Yan tatsina suna tafawa!","correct2":"Cikakku! Fassarar ta cancanci a girgiza!","correct3":"M! Ko whisker na hagu yana burgeni.","correct4":"Daidai daidai! Kunnuwa, ku kalli kiɗan!","continue1":"Ci gaba! Darasi na gaba yana jira.","continue2":"Gaba! Duk amsa wani mataki ne na gaba.","continue3":"Kada ku tsaya yanzu - kun shirya don ƙalubale na gaba!","wrong1":"A'a! Wannan amsar ta ɗauki hanya mara kyau. Gwada kuma!","wrong2":"Kash! Ko da iri na sunflower ya fi zato mafi kyau.","wrong3":"Wannan fassarar ta ɓace. Mu sake gwadawa!","wrong4":"Barasa na dama yana neman ra'ayi na biyu.","wrong5":"Kusa... irin. A sake gwadawa kafin in sami hiccups.","wrong6":"Kash! Wannan amsar ta zame akan iri.","joke1":"Me yasa hamster ya kawo tsani zuwa makiyaya? Don isa tsaba sama sama!","joke2":"Na ce tulun iri ya bude. Ya bar ni a rataye!","joke3":"Wasan da na fi so shine tseren iri. Kullum ina yin nasara, musamman idan na fara da kwanon!","eating":"Crunch, iri! 🌻","mistake":"Kun yi kuskure: kun zaɓi \"%1$s\", amma \"%2$s\" a cikin Italiyanci shine \"%3$s\". Madaidaicin amsar ita ce \"%3$s\".","restart":"Kun yi kurakurai %1$s—fiye da 5! Babin yana farawa daga farko.","errorTitle":"Kuskure don dubawa","errorTranslation":"Fassarar Italiyanci","errorYourAnswer":"amsar ku","errorMore":"…da %1$s kurakurai a baya","quizQuestion":"Tambaya mai sauri! Ta yaya za ku ce \"%1$s\" a cikin Italiyanci? Rubuta amsar ku a ƙasa. Kuna iya neman \"alamu\", a ce \"tsalle\", ko \" soke tambayoyin \".","quizHint":"Alamomi: Amsar tana farawa da \"%1$s\" kuma tana da haruffa %2$s. Gwada kuma!","quizWrong":"Ba sosai ba, amma kuna kan hanya madaidaiciya! Amsar tana farawa da \"%1$s\" kuma ta ƙare da \"%2$s\"... sake gwadawa!","quizReveal":"Amsar da ta dace ita ce \"%1$s\" (na \"%2$s\"). Babu damuwa - kurakurai suna taimaka mana mu tuna! Kuna son wata tambaya? Tace \"tambaya min\".","quizCorrect":"Daidai daidai! \"%1$s\" a cikin Italiyanci shine \"%2$s\". 🎉 Kuna son wata tambaya? Tace \"tambaya min\".","quizCancelled":"Babu matsala, an dakatar da tambayar. Duk lokacin da kuka shirya, ce “tambayoyi ni”!","wordOfDay":"Sabuwar kalma: \"%1$s\". A cikin Ingilishi “%2$s”. Faɗa shi da ƙarfi kuma gwada amfani da shi a cikin jumla!","translationWithEnglish":"Italiyanci: \"%1$s\" · Turanci: \"%2$s\". Gwada faɗin shi da ƙarfi, sannan yi amfani da shi a cikin jumla!","translationSingle":"\"%1$s\" kalmar Italiyanci ce. Gwada amfani da shi a cikin jumla!","notFoundCandidate":"Ba zan iya samun \"%1$s\" a cikin kalmomin da ke cikin darussa da littattafai ba. Gwada kalma mai sauƙi kamar \"gatto\", \"acqua\" ko \"grazie\", ko ce \"koya min kalma\"!","notFoundEmpty":"Ba zan iya samun wannan kalmar a cikin darussa da littattafai ba. Gwada kalma mai sauƙi kamar \"gatto\", \"acqua\" ko \"grazie\", ko ce \"koya min kalma\"!","topicMenu":"Tabbas! Ga abin da zamu iya magana akai: %1$s. Zaɓi batu a ƙasa ko rubuta shi da kanku!","fallback":"Ni duka kunnuwa ne! Za mu iya magana game da fina-finai, wasanni, wasanni, kiɗa da ƙari, fassara kalmomi da jimloli, kunna tambayoyi ko raba barkwancin hamster. Gwada \"me za mu iya magana akai?\", \"Yaya kuke ce gatto\" ko \"tambaya ni\".","welcome":"Sannu%1$s! Ni Hammy 🐹. Za mu iya yin taɗi game da fina-finai, wasanni, wasanni, kiɗa da ƙari, fassara kalmomi ko kunna tambaya: zaɓi shawara a ƙasa ko rubuta mini kawai!","greeting":"Sannu%1$s! Ni Hammy abokin karatun ku ne. Za mu iya yin taɗi, fassara kalma ko kunna tambaya: me kuke so ku fara da shi?","thanks":"Marabanku! Ina jin daɗin koyo tare da ku. Kowace sabuwar kalma wata iri ce ta sunflower a cikin ƙaramin ci gaban mu.","goal":"Manufar ku ita ce: %1$s. Ana shirya darussa da amsoshi na a layi kuma su kasance cikin waɗannan batutuwa.","suggestionTopics":"Me zamu iya magana akai?","suggestionQuiz":"Tambayoyi da ni","suggestionWord":"Koya min kalma","suggestionJoke":"Fada min da wasa","suggestionHint":"Alama","suggestionSkip":"Tsallake","suggestionCancel":"Soke tambayoyin","backToSuggestions":"↩︎ Komawa ga shawarwari","placeholderAnswer":"Buga amsar ku…","placeholderChat":"Rubuce wa Hammy…","statusOffline":"Offline · shirye-shiryen amsa","statusBackendMissing":"Offline · AI baya saita","statusAiOnline":"AI online","noticeMissingUrl":"URL ɗin baya na AI ya ɓace: ba da amsa a layi a yanzu.","noticeFailure":"Yi hakuri, ban sami amsa ba a yanzu. Gwada wata tambaya ko zaɓi shawara.","statusThinking":"Hammy yana tunani…","noticeOfflineFallback":"Ana ba da amsa a layi a yanzu.","gameNudgeTitle":"Hammy yana da tunani!","gameNudgeText":"Yaya game da karamin wasa mai sauri? Minti biyu don aiwatar da kalmominku yayin jin daɗi!","gameNudgePlay":"Kunna yanzu","gameNudgeLater":"Daga baya","cat_film":"fina-finai da jerin","cat_giochi":"wasanni","cat_sport":"wasanni","cat_musica":"kiɗa","cat_animali":"dabbobi","cat_cibo":"abinci","cat_viaggi":"tafiya","cat_scuola_lavoro":"makaranta da aiki","cat_famiglia_amici":"'yan uwa da abokan arziki","topicLabel_film":"Fina-finai & TV","topicLabel_giochi":"Wasanni","topicLabel_sport":"Wasanni","topicLabel_musica":"Kiɗa","topicLabel_animali":"Dabbobi","topicLabel_cibo":"Abinci","topicLabel_viaggi":"Tafiya","topicLabel_scuola_lavoro":"Makaranta & aiki","topicLabel_famiglia_amici":"Iyali & abokai","topicReply_film":"Haske, kamara, aiki! 🎬 A cikin Italiyanci zaka iya cewa \"fim\" (fim), \"attore\" (actor), \"episodio\" (episode). Wane fim ko silsila kuke kallo a kwanakin nan? Zan iya taimaka muku kwatanta shi cikin Italiyanci!","topicReply_giochi":"Babban ra'ayin magana game da wasanni! 🎮 A cikin Italiyanci zaku iya cewa \"gioco\" (wasan), \"giocare\" (don kunnawa), \"videogioco\" (wasan bidiyo). Ina kuma son yin tambayoyi da wasanni a cikin wannan app! Wane irin wasanni kuke jin daɗi: wasannin allo, wasannin bidiyo ko wasanni?","topicReply_sport":"Makamashi da yawa! ⚽ A cikin Italiyanci zaka iya cewa \"pallon\" (ball), \"nuotare\" (don iyo), \"squadra\" (kungiyar). Ina yi paw mikewa: wane wasa kuke so?","topicReply_musica":"Lokacin kiɗa! 🎵 A cikin Italiyanci zaku iya faɗi \"canzone\" (waƙa), \"chitarra\" (guitar), \"concerto\" (concert). Wace kida kuke ji lokacin da kuke karatu ko shakatawa?","topicReply_animali":"Wani kyakkyawan ra'ayi don magana game da dabbobi! 🐾 A cikin Italiyanci zaka iya cewa \"kare\" (kare), \"gatto\" (cat), \"uccellino\" (karamin tsuntsu). Ni, alal misali, ni \"criceto\" (hamster)! Menene dabbar da kuka fi so?","topicReply_cibo":"Bari muyi magana game da abinci! A cikin Italiyanci zaka iya cewa \"pane\" (gurasa), \"taliya\" ( taliya), \"gelato\" (ice cream). Maganar da na fi so ita ce \"Semi di girasole\" (tsaran sunflower)! Menene abincin da kuka fi so?","topicReply_viaggi":"Ina shirye don tafiya! ✈️ A cikin Italiyanci zaka iya cewa \"treno\" (jirgin ƙasa), \"aereo\" (jirgin sama), \"valigia\" (akwati). Ina kuke so ku je: Rome, Florence ko ... burrowna mai jin daɗi cike da iri?","topicReply_scuola_lavoro":"Mu yi maganar makaranta da aiki! 📚 A cikin Italiyanci zaka iya cewa \"libro\" (littafi), \"compito\" (aikin gida), \"ufficio\" (ofis). Me kuke karantawa, ko wane aiki kuke so ku yi?","topicReply_famiglia_amici":"Abin da ke da kyau batu! 💛 A cikin Italiyanci zaka iya cewa \"amico\" (aboki), \"famiglia\" (iyali), \"fratello\" (dan'uwa). Faɗa mini game da wani da kuke damu da shi: ta yaya za ku kwatanta su da Italiyanci?"},
  "yo": {"ready":"Yan idahun!","correct1":"Ọtun! Awọn owo kekere mi ti n ṣapẹ!","correct2":"Pipe! Ìtumọ̀ yẹn tọ́ sí twirl!","correct3":"O wuyi! Paapa whisker osi mi jẹ iwunilori.","correct4":"Gangan ọtun! Teti soke, ṣe akiyesi orin naa!","continue1":"Tẹsiwaju laisi idiwọ! Ẹkọ ti o tẹle n duro de.","continue2":"Siwaju! Gbogbo idahun jẹ igbesẹ miiran siwaju.","continue3":"Maṣe dawọ duro ni bayi - o ti ṣetan fun ipenija atẹle!","wrong1":"Bẹẹkọ! Idahun yẹn gba iyipada ti ko tọ. Gbiyanju lẹẹkansi!","wrong2":"Ops! Ani mi sunflower irugbin kiye si dara.","wrong3":"Ìtumọ̀ yẹn ti rìn gbéregbère. Jẹ ká gbiyanju lẹẹkansi!","wrong4":"Whisker ọtun mi n beere fun ero keji.","wrong5":"Pade... too ti. Gbiyanju lẹẹkansi ṣaaju ki Mo to gba osuke naa.","wrong6":"Eku! Idahun yẹn yọ lori irugbin kan.","joke1":"Kini idi ti hamster fi mu akaba kan wa si igbo? Lati de awọn irugbin soke ga!","joke2":"Mo beere ikoko irugbin lati ṣii. O fi mi silẹ!","joke3":"Idaraya ayanfẹ mi ni ije irugbin. Mo ti nigbagbogbo win, paapa nigbati mo bẹrẹ nipasẹ awọn ekan!","eating":"Crunch, irugbin kan! 🌻","mistake":"O ṣe aṣiṣe: o yan \"%1$s\", ṣugbọn \"%2$s\" ni Itali jẹ \"%3$s\". Idahun to pe ni \"%3$s\".","restart":"O ṣe %1$s awọn aṣiṣe — diẹ sii ju 5! Ipin naa bẹrẹ lati ibẹrẹ.","errorTitle":"Awọn aṣiṣe lati ṣe ayẹwo","errorTranslation":"Itumọ Itali","errorYourAnswer":"idahun rẹ","errorMore":"…ati %1$s awọn aṣiṣe iṣaaju","quizQuestion":"Idanwo iyara! Bawo ni o ṣe sọ \"%1$s\" ni Itali? Tẹ idahun rẹ si isalẹ. O le beere fun “itanna”, sọ “fo”, tabi “fagilee adanwo”.","quizHint":"Imọran: idahun bẹrẹ pẹlu \"%1$s\" o si ni awọn ohun kikọ %2$s. Gbiyanju lẹẹkansi!","quizWrong":"Ko oyimbo, ṣugbọn ti o ba wa lori ọtun orin! Idahun naa bẹrẹ pẹlu “%1$s” o si pari pẹlu “%2$s”... Gbiyanju lẹẹkansi!","quizReveal":"Idahun ti o tọ ni “%1$s” (fun “%2$s”). Ko si aibalẹ-awọn aṣiṣe ṣe iranlọwọ fun wa lati ranti! Ṣe o fẹ ibeere miiran? Sọ \"ṣe ibeere mi\".","quizCorrect":"Gangan ọtun! \"%1$s\" ni Itali jẹ \"%2$s\". 🎉 Ṣe o fẹ ibeere miiran? Sọ \"ṣe ibeere mi\".","quizCancelled":"Ko si iṣoro, adanwo da duro. Nigbakugba ti o ba ṣetan, sọ “ṣe ibeere mi”!","wordOfDay":"Ọrọ titun: \"%1$s\". Ni ede Gẹẹsi o jẹ “%2$s”. Sọ ni ariwo ki o gbiyanju lilo rẹ ni gbolohun ọrọ kan!","translationWithEnglish":"Itali: \"%1$s\" · English: \"%2$s\". Gbiyanju lati sọ ni ariwo, lẹhinna lo ninu gbolohun ọrọ kan!","translationSingle":"\"%1$s\" jẹ ọrọ Itali. Gbiyanju lati lo ninu gbolohun ọrọ kan!","notFoundCandidate":"Nko ri “%1$s” laarin awọn ọrọ ti o wa ninu awọn ẹkọ ati awọn iwe. Gbiyanju ọrọ ti o rọrun bi “gatto”, “acqua” tabi “grazie”, tabi sọ “kọ mi ni ọrọ kan”!","notFoundEmpty":"Emi ko le rii ọrọ yẹn ninu awọn ẹkọ ati awọn iwe. Gbiyanju ọrọ ti o rọrun bi “gatto”, “acqua” tabi “grazie”, tabi sọ “kọ mi ni ọrọ kan”!","topicMenu":"Daju! Eyi ni ohun ti a le sọrọ nipa: %1$s. Yan koko kan ni isalẹ tabi tẹ sii funrararẹ!","fallback":"Gbogbo mi ni eti! A le sọrọ nipa awọn fiimu, awọn ere, ere idaraya, orin ati diẹ sii, tumọ awọn ọrọ ati awọn gbolohun ọrọ, mu adanwo kan tabi pin awada hamster kan. Gbiyanju \"kini a le sọrọ nipa?\", \"Bawo ni o ṣe sọ gatto\" tabi \"ṣe ibeere mi\".","welcome":"Hello%1$s! Emi ni Hammy 🐹. A le sọrọ nipa awọn fiimu, awọn ere, ere idaraya, orin ati diẹ sii, tumọ awọn ọrọ tabi mu ibeere kan: mu aba kan ni isalẹ tabi kan kọ si mi!","greeting":"Hello%1$s! Emi ni Hammy, ọrẹ ikẹkọ rẹ. A le iwiregbe, tumọ ọrọ kan tabi mu adanwo kan: kini iwọ yoo fẹ lati bẹrẹ pẹlu?","thanks":"A ki dupe ara eni! Mo gbadun ikẹkọ pẹlu rẹ. Gbogbo ọrọ tuntun jẹ irugbin sunflower miiran ninu idẹ ilọsiwaju kekere wa.","goal":"Ibi-afẹde rẹ ni: %1$s. Awọn ẹkọ mi ati awọn idahun ti pese sile ni aisinipo ati duro laarin awọn akọle wọnyi.","suggestionTopics":"Kini a le sọrọ nipa?","suggestionQuiz":"Idanwo mi","suggestionWord":"Kọ mi ọrọ kan","suggestionJoke":"Sọ fun mi awada","suggestionHint":"Imọran","suggestionSkip":"Rekọja","suggestionCancel":"Fagilee adanwo","backToSuggestions":"↩︎ Pada si awọn imọran","placeholderAnswer":"Tẹ idahun rẹ sii…","placeholderChat":"Kọ si Hammy…","statusOffline":"Aisinipo · awọn idahun setan","statusBackendMissing":"Aisinipo · Afẹyinti AI ko ṣeto","statusAiOnline":"AI lori ayelujara","noticeMissingUrl":"URL backend AI sonu: fesi aisinipo fun bayi.","noticeFailure":"Ma binu, Emi ko le ri esi kan ni bayi. Gbiyanju ibeere miiran tabi mu aba kan.","statusThinking":"Hammy n ronu…","noticeOfflineFallback":"Fesi offline fun bayi.","gameNudgeTitle":"Hammy ni imọran!","gameNudgeText":"Bawo ni nipa ere kekere ti o yara kan? Iṣẹju meji lati ṣe adaṣe awọn ọrọ rẹ lakoko igbadun!","gameNudgePlay":"Play bayi","gameNudgeLater":"Nigbamii","cat_film":"fiimu ati jara","cat_giochi":"awọn ere","cat_sport":"idaraya","cat_musica":"orin","cat_animali":"eranko","cat_cibo":"ounje","cat_viaggi":"ajo","cat_scuola_lavoro":"ile-iwe ati iṣẹ","cat_famiglia_amici":"ebi ati awọn ọrẹ","topicLabel_film":"Sinima & TV","topicLabel_giochi":"Awọn ere","topicLabel_sport":"Idaraya","topicLabel_musica":"Orin","topicLabel_animali":"Awọn ẹranko","topicLabel_cibo":"Ounjẹ","topicLabel_viaggi":"Irin-ajo","topicLabel_scuola_lavoro":"Ile-iwe & iṣẹ","topicLabel_famiglia_amici":"Ebi & awọn ọrẹ","topicReply_film":"Awọn imọlẹ, kamẹra, iṣe! 🎬 Ni Itali o le sọ \"fiimu\" (fiimu), \"attore\" (oṣere), \"episodio\" (isele). Fiimu tabi jara wo ni o nwo awọn ọjọ wọnyi? Mo le ran o se apejuwe ti o ni Italian!","topicReply_giochi":"Nla agutan lati soro nipa awọn ere! Ni Itali o le sọ \"gioco\" (ere), \"giocare\" (lati ṣere), \"videogioco\" (ere fidio). Mo tun nifẹ ṣiṣere awọn ibeere ati awọn ere inu ohun elo yii! Iru awọn ere wo ni o gbadun: awọn ere igbimọ, awọn ere fidio tabi awọn ere idaraya?","topicReply_sport":"Elo agbara! ⚽ Ni Itali o le sọ \"pallon\" (bọọlu), \"nuotare\" (lati we), \"squadra\" (ẹgbẹ). Mo ṣe paw stretches: kini ere idaraya ti o nifẹ?","topicReply_musica":"Akoko orin! 🎵 Ni Ilu Italia o le sọ “canzone” (orin), “chitarra” (guitar), “concerto” (ere orin). Orin wo ni o gbọ nigbati o ba kawe tabi sinmi?","topicReply_animali":"Kini imọran ẹlẹwà lati sọrọ nipa awọn ẹranko! Ni Itali o le sọ \"irèke\" (aja), \"gatto\" (ologbo), \"uccellino\" (ẹyẹ kekere). Emi, fun apẹẹrẹ, jẹ “criceto” (hamster)! Kini eranko ayanfẹ rẹ?","topicReply_cibo":"Jẹ ki a sọrọ nipa ounjẹ! 🍕 Ni Ilu Italia o le sọ “pane” (akara), “pasita” (pasita), “gelato” (yinyin ipara). Gbolohun ayanfẹ mi ni \"ologbele di girasole\" (awọn irugbin sunflower)! Kini ounjẹ ti o fẹran julọ?","topicReply_viaggi":"Mo setan fun irin ajo! ✈️ Ni Ilu Italia o le sọ \"treno\" (ọkọ-irin), \"aereo\" (ọkọ ofurufu), \"valigia\" (apoti). Nibo ni iwọ yoo fẹ lati lọ: Rome, Florence tabi ... burrow igbadun mi ti o kún fun awọn irugbin?","topicReply_scuola_lavoro":"Jẹ ki a sọrọ nipa ile-iwe ati iṣẹ! 📚 Ni Itali o le sọ \"libro\" (iwe), \"compito\" (iṣẹ amurele), \"ufficio\" (ọfiisi). Kini o nkọ, tabi iṣẹ wo ni iwọ yoo fẹ lati ṣe?","topicReply_famiglia_amici":"Ohun ti a ẹlẹwà koko! 💛 Ni Itali o le sọ \"amico\" (ọrẹ), \"famiglia\" (ẹbi), \"fratello\" (arakunrin). Sọ fun mi nipa ẹnikan ti o bikita: bawo ni iwọ yoo ṣe ṣe apejuwe wọn ni Itali?"},
  "zu": {"ready":"Khetha impendulo!","correct1":"Kulungile! Izidladla zami ezincane ziyashaya izandla!","correct2":"Iphelele! Leyo nguqulo idinga i-twirl!","correct3":"Kuyakhanya! Ngisho nedevu lami langakwesokunxele lihlabeke umxhwele.","correct4":"Impela! Lalela, lalela umculo!","continue1":"Qhubeka! Isifundo sakho esilandelayo silindile.","continue2":"Qhubeka! Yonke impendulo ingesinye isinyathelo esiya phambili.","continue3":"Ungami manje—ulungele inselele elandelayo!","wrong1":"Cha! Leyo mpendulo yathatha ithuba elingalungile. Zama futhi!","wrong2":"Eshu! Ngisho nembewu yami kabhekilanga yaqagela kangcono.","wrong3":"Leyo nguqulo yaduka. Ake sizame futhi!","wrong4":"Idevu lami langakwesokudla licela umbono wesibili.","wrong5":"Vala... uhlobo. Zama futhi ngaphambi kokuthi ngithole i-hiccups.","wrong6":"Eshu! Leyo mpendulo yashibilika embewini.","joke1":"Kungani i-hamster ilethe iladi edlelweni? Ukufinyelela imbewu phezulu!","joke2":"Ngacela imbiza yembewu ukuthi ivule. Kwangishiya ngilenga!","joke3":"Umdlalo engiwukhonzile owomjaho wezimbewu. Ngihlala ngiwina, ikakhulukazi uma ngiqala ngesitsha!","eating":"Gcoba, imbewu! 🌻","mistake":"Wenze iphutha: ukhethe i-“%1$s”, kodwa i-“%2$s” ngesi-Italian ithi “%3$s”. Impendulo elungile ithi “%3$s”.","restart":"Wenze amaphutha angu-%1$s—ngaphezu kuka-5! Isahluko siqala phansi kusukela ekuqaleni.","errorTitle":"Amaphutha okufanele abuyekezwe","errorTranslation":"Ukuhumusha kwesiNtaliyane","errorYourAnswer":"impendulo yakho","errorMore":"…kanye namaphutha angaphambili angu-%1$s","quizQuestion":"Imibuzo esheshayo! Usho kanjani ukuthi “%1$s” ngesi-Italian? Thayipha impendulo yakho ngezansi. Ungacela “ukusikisela”, uthi “yeqa”, noma “khansela imibuzo”.","quizHint":"Ukusikisela: impendulo iqala ngokuthi “%1$s” futhi inezinhlamvu ezingu-%2$s. Zama futhi!","quizWrong":"Hhayi impela, kodwa usendleleni efanele! Impendulo iqala ngokuthi “%1$s” futhi igcine ngokuthi “%2$s”... Zama futhi!","quizReveal":"Impendulo elungile ithi “%1$s” (ye-“%2$s”). Azikho izinkathazo—amaphutha asisiza ukuba sikhumbule! Ufuna omunye umbuzo? Ithi “ngibuze imibuzo”.","quizCorrect":"Impela! I-“%1$s” ngesi-Italian ithi “%2$s”. 🎉 Ufuna omunye umbuzo? Ithi “ngibuze imibuzo”.","quizCancelled":"Akunankinga, imibuzo imisiwe. Noma nini lapho usukulungele, ithi “ngibuze imibuzo”!","wordOfDay":"Igama elisha: “%1$s”. NgesiNgisi ithi “%2$s”. Lisho uphimisele bese uzama ukulisebenzisa emshweni!","translationWithEnglish":"Isi-Italian: “%1$s” · IsiNgisi: “%2$s”. Zama ukukusho uphimisele, bese ukusebenzise emshweni!","translationSingle":"“%1$s” igama lesi-Italian. Zama ukuyisebenzisa emshweni!","notFoundCandidate":"Angikwazanga ukuthola okuthi “%1$s” phakathi kwamagama asezifundweni nasezincwadini. Zama igama elilula njengokuthi “gatto”, “acqua” noma “grazie”, noma uthi “ngifundise igama”!","notFoundEmpty":"Angikwazanga ukulithola lelo gama ezifundweni nasezincwadini. Zama igama elilula njengokuthi “gatto”, “acqua” noma “grazie”, noma uthi “ngifundise igama”!","topicMenu":"Impela! Nakhu esingakhuluma ngakho: %1$s. Khetha isihloko ngezansi noma uzibhalele wena!","fallback":"Ngiyizindlebe zonke! Singakhuluma ngamafilimu, imidlalo, ezemidlalo, umculo nokunye, sihumushe amagama nemishwana, sidlale imibuzo noma sabelane ngehlaya le-hamster. Zama ukuthi “singakhuluma ngani?”, “usho kanjani ukuthi gatto” noma “ngibuze imibuzo”.","welcome":"Sawubona%1$s! Mina nginguHammy 🐹. Singaxoxa ngamafilimu, imidlalo, ezemidlalo, umculo nokunye, sihumushe amagama noma sidlale imibuzo: khetha isiphakamiso ngezansi noma vele ungibhalele!","greeting":"Sawubona%1$s! NginguHammy, umngane wakho wokufunda. Singaxoxa, sihumushe igama noma sidlale imibuzo: ungathanda ukuqala ngani?","thanks":"Wamukelekile! Ngiyakujabulela ukufunda nawe. Wonke amagama amasha angenye imbewu kabhekilanga embizeni yethu encane yenqubekelaphambili.","goal":"Umgomo wakho uthi: %1$s. Izifundo zami nezimpendulo zilungiselelwa ngokungaxhunyiwe ku-inthanethi futhi zihlala ngaphakathi kwalezi zihloko.","suggestionTopics":"Singakhuluma ngani?","suggestionQuiz":"Ngibuze imibuzo","suggestionWord":"Ngifundise izwi","suggestionJoke":"Ngitshele ihlaya","suggestionHint":"Ukusikisela","suggestionSkip":"Yeqa","suggestionCancel":"Khansela imibuzo","backToSuggestions":"↩︎ Buyela eziphakamisweni","placeholderAnswer":"Thayipha impendulo yakho...","placeholderChat":"Bhalela u-Hammy...","statusOffline":"Okungaxhunyiwe ku-inthanethi · izimpendulo ezilungile","statusBackendMissing":"Okungaxhunyiwe ku-inthanethi · I-AI backend ayimisiwe","statusAiOnline":"I-AI ku-intanethi","noticeMissingUrl":"I-URL ye-backend ye-AI ayikho: ukuphendula ungaxhunyiwe ku-inthanethi okwamanje.","noticeFailure":"Uxolo, angikwazanga ukuthola impendulo khona manje. Zama omunye umbuzo noma khetha isiphakamiso.","statusThinking":"UHammy uyacabanga...","noticeOfflineFallback":"Ukuphendula ungaxhunyiwe ku-inthanethi okwamanje.","gameNudgeTitle":"U-Hammy unombono!","gameNudgeText":"Kuthiwani ngomdlalo omncane osheshayo? Imizuzu emibili yokuzijwayeza amagama akho ngenkathi uzijabulisa!","gameNudgePlay":"Dlala manje","gameNudgeLater":"Kamuva","cat_film":"amafilimu nochungechunge","cat_giochi":"imidlalo","cat_sport":"ezemidlalo","cat_musica":"umculo","cat_animali":"izilwane","cat_cibo":"ukudla","cat_viaggi":"ukuhamba","cat_scuola_lavoro":"isikole nomsebenzi","cat_famiglia_amici":"umndeni nabangane","topicLabel_film":"Amamuvi ne-TV","topicLabel_giochi":"Imidlalo","topicLabel_sport":"Ezemidlalo","topicLabel_musica":"Umculo","topicLabel_animali":"Izilwane","topicLabel_cibo":"Ukudla","topicLabel_viaggi":"Ukuhamba","topicLabel_scuola_lavoro":"Isikole nomsebenzi","topicLabel_famiglia_amici":"Umndeni nabangane","topicReply_film":"Izibani, ikhamera, isenzo! 🎬 NgesiNtaliyane ungathi \"ifilimu\" (ifilimu), \"ummeli\" (umlingisi), \"isiqephu\" (isiqephu). Iyiphi ifilimu noma uchungechunge olubukele kulezi zinsuku? Ngingakusiza ukukuchaza ngesi-Italian!","topicReply_giochi":"Umqondo omuhle ukukhuluma ngemidlalo! 🎮 Ngesi-Italian ungathi “gioco” (igeyimu), “giocare” (ukuze uyidlale), “videogioco” (igeyimu yevidiyo). Ngiphinde ngithande ukudlala imibuzo kanye nemidlalo ekulolu hlelo lokusebenza! Hlobo luni lwemidlalo oluthandayo: imidlalo yebhodi, imidlalo yevidiyo noma ezemidlalo?","topicReply_sport":"Amandla amaningi! ⚽ Ngesi-Italian ungathi “pallone” (ibhola), “nuotare” (ukubhukuda), “squadra” (iqembu). Ngenza izidladla: yimuphi umdlalo owuthandayo?","topicReply_musica":"Isikhathi somculo! 🎵 Ngesi-Italian ungathi \"canzone\" (ingoma), \"chitarra\" (isiginci), \"ikhonsathi\" (ikhonsathi). Yimuphi umculo owulalelayo lapho ufunda noma uziphumulele?","topicReply_animali":"Yeka umqondo omuhle ukukhuluma ngezilwane! 🐾 NgesiNtaliyane ungathi “umhlanga” (inja), “gatto” (ikati), “uccellino” (inyoni encane). Mina, isibonelo, ngiyi-\"criceto\" (hamster)! Isiphi isilwane osithandayo?","topicReply_cibo":"Ake sikhulume ngokudla! 🍕 NgesiNtaliyane ungathi “ifasitelana” (isinkwa), “pasta” (pasta), “gelato” (u-ayisikhilimu). Inkulumo engiyithandayo ithi “semi di girasole” (imbewu kabhekilanga)! Isiphi isidlo osithandayo?","topicReply_viaggi":"Sengilungele uhambo! ✈️ Ngesi-Italian ungathi “treno” (isitimela), “aereo” (indiza), “valigia” (ipotimende). Ungathanda ukuya kuphi: eRoma, eFlorence noma... umgodi wami othokomele ogcwele imbewu?","topicReply_scuola_lavoro":"Ake sikhulume ngesikole nomsebenzi! 📚 Ngesi-Italian ungathi “libro” (incwadi), “compito” (umsebenzi wasekhaya), “ufficio” (ihhovisi). Ufundani, noma yimuphi umsebenzi ongathanda ukuwenza?","topicReply_famiglia_amici":"Yeka isihloko esihle! 💛 NgesiNtaliyane ungathi “amico” (umngane), “famiglia” (umndeni), “fratello” (umfowethu). Ngitshele ngothile omkhathalelayo: ungamchaza kanjani ngesi-Italian?"}
};
const hamsterLanguagePacks = {};
Object.keys(hamsterLanguagePackData).forEach(code => {
  const raw = hamsterLanguagePackData[code];
  const pickByCategory = prefix => Object.fromEntries(chapterCategories.map(category => {
    const suffix = category.id.replace(/-/g, "_");
    return [category.id, raw[`${prefix}_${suffix}`]];
  }));
  hamsterLanguagePacks[code] = {
    code,
    locale: lessonLanguages.find(language => language.code === code)?.locale || "en-US",
    strings: {
      ...raw,
      categoryNames: pickByCategory("cat"),
      topicLabels: pickByCategory("topicLabel"),
      topicReplies: pickByCategory("topicReply"),
      jokes: [raw.joke1, raw.joke2, raw.joke3]
    }
  };
});

function isCoreHamsterLanguage(language = hamsterLanguage) {
  return hamsterCoreLanguages.includes(language);
}

function getHamsterPack(language = hamsterLanguage) {
  return hamsterLanguagePacks[language] || null;
}

function getHamsterLocale(language = hamsterLanguage) {
  if (isCoreHamsterLanguage(language)) {
    return (hamsterDialogues[language] || hamsterDialogues.it).locale;
  }
  return getHamsterPack(language)?.locale ||
    lessonLanguages.find(item => item.code === language)?.locale ||
    "en-US";
}

function formatHamsterTemplate(template, ...args) {
  return String(template ?? "").replace(/%(\d+)\$s/g, (match, index) => {
    const value = args[Number(index) - 1];
    return value === undefined || value === null ? match : String(value);
  });
}

function getHamsterString(key, fallback = "", ...args) {
  const pack = getHamsterPack();
  const value = pack?.strings?.[key];
  return formatHamsterTemplate(typeof value === "string" && value ? value : fallback, ...args);
}

function getHamsterDialogue(language = hamsterLanguage) {
  if (isCoreHamsterLanguage(language)) return hamsterDialogues[language] || hamsterDialogues.it;
  const pack = getHamsterPack(language);
  if (!pack) return hamsterDialogues.en;
  const strings = pack.strings;
  return {
    locale: pack.locale,
    eatingMessage: strings.eating,
    readyMessage: strings.ready,
    correctMessages: [strings.correct1, strings.correct2, strings.correct3, strings.correct4],
    continuationMessages: [strings.continue1, strings.continue2, strings.continue3],
    wrongMessages: [strings.wrong1, strings.wrong2, strings.wrong3, strings.wrong4, strings.wrong5, strings.wrong6],
    jokes: [strings.joke1, strings.joke2, strings.joke3]
  };
}

let index = 0;
let soundEnabled = true;
let locked = false;
let lessonTimeout;
let activeChapter = null;
let chapterMistakes = 0;
let chapterRestartPending = false;
let lessonRestartNotice = "";
let lessonMistakes = [];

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
const personalizeSummary = document.querySelector("#personalizeSummary");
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
const chatSuggestions = document.querySelector("#chatSuggestions");
const chatModeLabel = document.querySelector("#chatModeLabel");
const chatProviderSelect = document.querySelector("#chatProviderSelect");
const chatEndpointInput = document.querySelector("#chatEndpointInput");
const prefAdvanced = document.querySelector("#prefAdvanced");
const chatModeHint = document.querySelector("#chatModeHint");
const memoryEdit = document.querySelector("#memoryEdit");
const booksDialog = document.querySelector("#booksDialog");
const bookList = document.querySelector("#bookList");
const booksStatus = document.querySelector("#booksStatus");
const showErrorsCheckbox = document.querySelector("#showErrorsCheckbox");
const errorPanel = document.querySelector("#errorPanel");
const chapterLevelSelect = document.querySelector("#chapterLevelSelect");
const chapterCategorySelect = document.querySelector("#chapterCategorySelect");
const chapterSelect = document.querySelector("#chapterSelect");
const chapterStatus = document.querySelector("#chapterStatus");
const startChapterButton = document.querySelector("#startChapterButton");
const browseChaptersButton = document.querySelector("#browseChaptersButton");
const libraryChapterLevel = document.querySelector("#libraryChapterLevel");
const libraryChapterCategory = document.querySelector("#libraryChapterCategory");
const chapterList = document.querySelector("#chapterList");
const chapterListMeta = document.querySelector("#chapterListMeta");
const courseStatus = document.querySelector("#courseStatus");
const memoryStorageKey = "hamster-italiano-memory-v1";
const learningGoals = chapterCategories.map(category => category.id);
const legacyLearningGoalMap = {
  "Parole e vocaboli": "scuola-lavoro",
  "Frasi utili per tutti i giorni": "famiglia-amici",
  "Conversazione in italiano": "viaggi",
  "Parole per parlare di anime": "film"
};
const learningGoalTranslations = {
  film: { it: "film e serie", hi: "फ़िल्में और सीरीज़", en: "films and series" },
  giochi: { it: "giochi", hi: "गेम्स", en: "games" },
  sport: { it: "sport", hi: "खेल", en: "sport" },
  musica: { it: "musica", hi: "संगीत", en: "music" },
  animali: { it: "animali", hi: "जानवर", en: "animals" },
  cibo: { it: "cibo", hi: "खाना", en: "food" },
  viaggi: { it: "viaggi", hi: "यात्रा", en: "travel" },
  "scuola-lavoro": { it: "scuola e lavoro", hi: "पढ़ाई और काम", en: "school and work" },
  "famiglia-amici": { it: "famiglia e amici", hi: "परिवार और दोस्त", en: "family and friends" }
};
function normalizeLearningGoal(value) {
  if (learningGoals.includes(value)) return value;
  if (legacyLearningGoalMap[value]) return legacyLearningGoalMap[value];
  return learningGoals[0];
}
function getLearningGoalLabel(goal = memory.goal) {
  return chapterCategories.find(category => category.id === goal)?.label || chapterCategoryLabels[goal] || goal;
}
function fillLearningGoalSelect(select) {
  if (!select) return;
  const previous = select.value;
  select.replaceChildren();
  chapterCategories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = `${category.emoji} ${category.label}`;
    select.appendChild(option);
  });
  select.value = normalizeLearningGoal(previous);
}
const courseLevels = {
  A1: {
    name: "Base",
    matches: lesson => lesson.level === "easy" && lesson.topic === "base"
  },
  A2: {
    name: "Elementare",
    matches: lesson =>
      (lesson.level === "easy" && lesson.topic === "vocabolario") ||
      (lesson.level === "medium" && lesson.topic === "frasi")
  },
  B1: {
    name: "Intermedio",
    matches: lesson => lesson.level === "hard"
  }
};
const lessonLevelToChapterLevel = { easy: "A1", medium: "A2", hard: "B1" };
const chapterLevelToLessonLevel = { A1: "easy", A2: "medium", B1: "hard" };
function getChapterLevelForLessonLevel(level) {
  return lessonLevelToChapterLevel[level] || "A1";
}
function getLessonLevelForChapterLevel(chapterLevel) {
  return chapterLevelToLessonLevel[chapterLevel] || "easy";
}
let activeCourse = null;

function createEmptyCourseProgress() {
  return { A1: [], A2: [], B1: [] };
}

function normalizeCourseProgress(savedProgress) {
  const progress = createEmptyCourseProgress();
  if (!savedProgress || typeof savedProgress !== "object") return progress;
  Object.keys(courseLevels).forEach(code => {
    const config = courseLevels[code];
    const raw = Array.isArray(savedProgress[code]) ? savedProgress[code] : [];
    progress[code] = [...new Set(raw.filter(index =>
      Number.isInteger(index) &&
      index >= 0 &&
      index < allLessons.length &&
      config.matches(allLessons[index])
    ))];
  });
  return progress;
}

function getCourseLessonEntries(code) {
  const config = courseLevels[code];
  if (!config) return [];
  return allLessons
    .map((lesson, index) => ({ lesson, index }))
    .filter(entry => config.matches(entry.lesson));
}

function getCourseLanguageEntries(code, languageCode) {
  const entries = getCourseLessonEntries(code);
  if (languageCode === "all") return entries;
  if (languageCode === "en" || languageCode === "hi") {
    return entries.filter(entry => entry.lesson.lang === languageCode);
  }
  return entries.filter(entry => entry.lesson.lang === "en");
}

function getCourseChapters(code) {
  return chapterData
    .filter(chapter => chapter.level === code)
    .sort((a, b) => a.number - b.number);
}

function getCourseResumeIndex(code, courseLessons) {
  const completedLessons = new Set(memory.courseProgress?.[code] || []);
  const completedChapters = new Set(memory.completedChapters || []);
  for (let i = 0; i < courseLessons.length; i += 1) {
    const question = courseLessons[i];
    if (question.chapterId) {
      if (!completedChapters.has(question.chapterId)) return i;
    } else if (!completedLessons.has(question.sourceIndex)) {
      return i;
    }
  }
  return 0;
}

function localizedLearningGoal(language) {
  const goal = normalizeLearningGoal(memory.goal);
  const translations = learningGoalTranslations[goal];
  const pack = getHamsterPack(language);
  return pack?.strings?.categoryNames?.[goal] || translations?.[language] || translations?.en || getLearningGoalLabel(goal).toLowerCase();
}
function renderPersonalizeSummary() {
  if (!personalizeSummary) return;
  const cefr = chapterLevels.includes(memory.chapterLevel) ? memory.chapterLevel : "A1";
  const levelName = courseLevels[cefr]?.name || "";
  const goalLabel = getLearningGoalLabel(memory.chapterCategory);
  const language = hamsterLanguageChoices.find(item => item.code === memory.language);
  personalizeSummary.textContent = `Il tuo piano: ${cefr} ${levelName} · ${goalLabel} · Hammy in ${language?.name || "Italiano"}`;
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
let chatQuiz = null;
let chatTopicsOpen = false;
let chatDictionaryCache = null;
let chatLastWordIndex = -1;
let memory = readLocalMemory();
hamsterLanguageSelect.replaceChildren();
hamsterLanguageChoices.forEach(language => {
  const option = document.createElement("option");
  option.value = language.code;
  option.textContent = `${language.flag} ${language.name}`;
  hamsterLanguageSelect.appendChild(option);
});
fillLearningGoalSelect(learningGoalSelect);
fillLearningGoalSelect(onboardingGoalSelect);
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
  honey: { face: "#e8a75b", body: "#dfa154", paw: "#f0b66e", ear: "#c88745", innerEar: "#efa4a0", outline: "#552638", belly: "#ffffff" },
  cream: { face: "#f0d7ad", body: "#ddc092", paw: "#f5e5c9", ear: "#b99b72", innerEar: "#e8b9ad", outline: "#5b4638", belly: "#fffdf8" },
  gray: { face: "#c1c8d1", body: "#a3adb9", paw: "#d3d8df", ear: "#778391", innerEar: "#d6aeb0", outline: "#3f4652", belly: "#f7f9fb" },
  white: { face: "#f1eee8", body: "#dedad3", paw: "#faf8f4", ear: "#aaa39a", innerEar: "#e4b8b3", outline: "#5a5048", belly: "#ffffff" },
  black: { face: "#34313a", body: "#232128", paw: "#3c3943", ear: "#24222a", innerEar: "#cf9aa0", outline: "#17151b", belly: "#ece7df" }
};

function readLocalMemory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(memoryStorageKey) || "{}");
    const saved = parsed && typeof parsed === "object" ? parsed : {};
    const goal = normalizeLearningGoal(saved.goal);
    const validSavedGoal = learningGoals.includes(saved.goal) || Boolean(legacyLearningGoalMap[saved.goal]);
    const chapterLevel = chapterLevels.includes(saved.chapterLevel)
      ? saved.chapterLevel
      : getChapterLevelForLessonLevel(saved.level);
    const level = getLessonLevelForChapterLevel(chapterLevel);
    return {
      name: typeof saved.name === "string" ? saved.name.trim().slice(0, 24) : "",
      correctAnswers: Number.isSafeInteger(saved.correctAnswers) && saved.correctAnswers >= 0
        ? saved.correctAnswers
        : 0,
      lastActivity: typeof saved.lastActivity === "string" ? saved.lastActivity : "",
      goal,
      level,
      lessonLanguage: lessonLanguages.some(language => language.code === saved.lessonLanguage)
        ? saved.lessonLanguage
        : "all",
      language: hamsterLanguageChoices.some(language => language.code === saved.language) ? saved.language : "it",
      color: ["honey", "cream", "gray", "white", "black"].includes(saved.color) ? saved.color : "honey",
      showErrors: saved.showErrors !== false,
      chapterLevel,
      chapterCategory: goal,
      completedChapters: [...new Set((Array.isArray(saved.completedChapters) ? saved.completedChapters : [])
        .filter(id => typeof id === "string" && chapterById.has(id)))],
      chatProvider: ["openai", "gemini", "custom", "offline"].includes(saved.chatProvider)
        ? saved.chatProvider
        : "offline",
      chatEndpoint: typeof saved.chatEndpoint === "string" ? saved.chatEndpoint.trim().slice(0, 500) : "",
      courseProgress: normalizeCourseProgress(saved.courseProgress),
      onboardingComplete: saved.onboardingComplete === true &&
        typeof saved.name === "string" && saved.name.trim().length > 0 &&
        validSavedGoal,
      storageWarning: false
    };
  } catch (error) {
    console.warn("Memoria locale non disponibile:", error);
    return {
      name: "", correctAnswers: 0, lastActivity: "", goal: learningGoals[0],
      level: "easy", language: "it", color: "honey",
      showErrors: true, chapterLevel: "A1", chapterCategory: "film",
      completedChapters: [],
      lessonLanguage: "all", chatProvider: "offline", chatEndpoint: "",
      courseProgress: createEmptyCourseProgress(),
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
      showErrors: memory.showErrors,
      chapterLevel: memory.chapterLevel,
      chapterCategory: memory.chapterCategory,
      completedChapters: memory.completedChapters,
      chatProvider: memory.chatProvider,
      chatEndpoint: memory.chatEndpoint,
      courseProgress: memory.courseProgress,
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

function renderCourseProgress() {
  const languageCode = memory.lessonLanguage;
  document.querySelectorAll(".course-level-card").forEach(card => {
    const code = card.dataset.course;
    const config = courseLevels[code];
    if (!config) return;
    const available = getCourseLanguageEntries(code, languageCode);
    const availableIndexes = new Set(available.map(entry => entry.index));
    const completedLessons = new Set(memory.courseProgress?.[code] || []);
    const doneLessons = [...completedLessons].filter(index => availableIndexes.has(index)).length;
    const chapters = getCourseChapters(code);
    const completedChapters = new Set(memory.completedChapters || []);
    const doneChapters = chapters.filter(chapter => completedChapters.has(chapter.id)).length;
    const total = available.length + chapters.length;
    const done = doneLessons + doneChapters;
    const ratio = total ? Math.min(1, done / total) : 0;
    const bar = card.querySelector(".course-level-bar > span");
    if (bar) bar.style.width = `${ratio * 100}%`;
    const meta = card.querySelector(".course-level-meta");
    const desc = card.querySelector(".course-level-desc");
    if (desc) desc.textContent = `${available.length} lezioni + ${chapters.length} capitoli`;
    const complete = total > 0 && done >= total;
    const label = total === 0
      ? "Non disponibile in questa lingua"
      : complete
        ? `${total} / ${total} · Completato ✓`
        : `${done} / ${total} · ${done > 0 ? "Continua" : "Inizia"}`;
    if (meta) meta.textContent = label;
    card.setAttribute("aria-label", `Corso ${code} ${config.name} con ${chapters.length} capitoli: ${label}`);
  });
}

function refreshHomeChatHint() {
  if (chatModeHint) {
    const providerNames = { openai: "OpenAI", gemini: "Gemini", custom: "endpoint personale" };
    if (memory.chatProvider === "offline") {
      chatModeHint.textContent = "Offline · risposte pronte sul dispositivo";
    } else if (!chatEndpointInput.value.trim()) {
      chatModeHint.textContent = "IA online · manca l'URL del backend";
    } else {
      chatModeHint.textContent = `IA online · ${providerNames[memory.chatProvider] || memory.chatProvider}`;
    }
  }
  if (prefAdvanced && memory.chatProvider !== "offline") prefAdvanced.open = true;
}

function renderMemory() {
  userNameInput.value = memory.name;
  learningGoalSelect.value = memory.goal;
  homeGreeting.textContent = memory.name
    ? `Ciao ${memory.name}! Impariamo l’italiano: ${getLearningGoalLabel(memory.goal).toLowerCase()}.`
    : "Impara l’italiano con Hammy: scegli le tue preferenze e comincia quando vuoi.";
  const answersLabel = memory.correctAnswers === 1 ? "risposta corretta" : "risposte corrette";
  memorySummary.textContent = `${memory.name ? `Ciao ${memory.name}! ` : ""}Il tuo obiettivo: ${getLearningGoalLabel(memory.goal).toLowerCase()}. Hai completato ${memory.correctAnswers} ${answersLabel}.`;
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
  if (showErrorsCheckbox) showErrorsCheckbox.checked = memory.showErrors !== false;
  renderPersonalizeSummary();
  refreshHomeChatHint();
  if (memoryEdit && !memory.name) memoryEdit.open = true;
  renderCourseProgress();
  if (typeof updateChapterPickerStatus === "function") updateChapterPickerStatus();
}

function applyHamsterColor(colorName) {
  const selectedName = hamsterColors[colorName] ? colorName : "honey";
  const color = hamsterColors[selectedName];
  const root = document.documentElement.style;
  root.setProperty("--hamster-face", color.face);
  root.setProperty("--hamster-body", color.body);
  root.setProperty("--hamster-paw", color.paw);
  root.setProperty("--hamster-ear", color.ear);
  root.setProperty("--hamster-inner-ear", color.innerEar);
  root.setProperty("--hamster-outline", color.outline);
  root.setProperty("--hamster-belly", color.belly);
  document.documentElement.dataset.hamsterColor = selectedName;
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
  const dialogue = getHamsterDialogue(language);
  const options = jokes[language] ||
    (Array.isArray(dialogue.jokes) && dialogue.jokes.length ? dialogue.jokes : jokes.en);
  return options[Math.floor(Math.random() * options.length)];
}

function playWithHamster() {
  openChat(false);
  const joke = getHamsterJoke();
  addChatMessage(joke, "hamster");
  chatHistory.push({ role: "assistant", content: joke });
  chatHistory = chatHistory.slice(-12);
  speak(joke, getHamsterLocale());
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
  if (memoryEdit) memoryEdit.open = !memory.name;
  refreshLessonLanguageStatus();
  if (saved) {
    memoryStatus.textContent = memory.name
      ? `Piacere, ${memory.name}! Da ora ti chiamerò così.`
      : "Nome rimosso. I progressi sono ancora salvati.";
  }
});

learningGoalSelect.addEventListener("change", () => {
  memory.goal = normalizeLearningGoal(learningGoalSelect.value);
  memory.chapterCategory = memory.goal;
  saveLocalMemory();
  renderMemory();
  syncChapterPickerControls();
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
  memory.goal = normalizeLearningGoal(onboardingGoalSelect.value);
  memory.chapterCategory = memory.goal;
  memory.onboardingComplete = true;
  const saved = saveLocalMemory();
  renderMemory();
  if (memoryEdit) memoryEdit.open = !memory.name;
  syncChapterPickerControls();
  scheduleGameNudge();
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
    showErrors: true, chapterLevel: "A1", chapterCategory: "film",
    completedChapters: [],
    lessonLanguage: "all", chatProvider: "offline", chatEndpoint: "",
    courseProgress: createEmptyCourseProgress(),
    onboardingComplete: false, storageWarning: false
  };
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  locked = false;
  hideErrorPanel();
  courseStatus.textContent = "";
  chapterStatus.textContent = "";
  chatHistory = [];
  chatQuiz = null;
  chatTopicsOpen = false;
  activeChatRecognition?.abort();
  activeChatRecognition = undefined;
  chatMessages.replaceChildren();
  removeChatTypingIndicator();
  chatStatus.textContent = "";
  setChatBusy(false);
  stopSpeech();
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
  syncChapterPickerControls();
  const saved = saveLocalMemory();
  renderMemory();
  renderLesson();
  onboardingNameInput.value = "";
  onboardingGoalSelect.value = memory.goal;
  onboardingStatus.textContent = saved
    ? ""
    : "Il browser non riesce a conservare le tue scelte, ma puoi continuare a usare l'app.";
  if (saved) {
    memoryStatus.textContent = "Memoria e preferenze cancellate da questo dispositivo.";
  }
  if (!onboardingDialog.open) onboardingDialog.showModal();
});

document.querySelector("#startLessonButton").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  locked = false;
  hideErrorPanel();
  courseStatus.textContent = "";
  lessonLanguageStatus.textContent = "Hammy prepara la lezione…";
  const ready = await loadLessonsForPreferences();
  button.disabled = false;
  if (!ready) return;
  homeScreen.hidden = true;
  lessonScreen.hidden = false;
  renderLesson();
  roamHamster();
});

document.querySelectorAll(".course-level-card").forEach(button => {
  button.addEventListener("click", async () => {
    const code = button.dataset.course;
    if (!courseLevels[code]) return;
    const cards = [...document.querySelectorAll(".course-level-card")];
    cards.forEach(card => { card.disabled = true; });
    memory.chapterLevel = code;
    memory.level = getLessonLevelForChapterLevel(code);
    lessonLevelSelect.value = memory.level;
    saveLocalMemory();
    syncChapterPickerControls();
    renderMemory();
    activeCourse = code;
    activeChapter = null;
    chapterMistakes = 0;
    chapterRestartPending = false;
    lessonRestartNotice = "";
    lessonMistakes = [];
    locked = false;
    hideErrorPanel();
    courseStatus.textContent = `Hammy prepara il corso ${code}…`;
    const ready = await loadCourseLessons(code);
    cards.forEach(card => { card.disabled = false; });
    if (!ready) {
      activeCourse = null;
      return;
    }
    courseStatus.textContent = "";
    homeScreen.hidden = true;
    lessonScreen.hidden = false;
    renderLesson();
    roamHamster();
  });
});

document.querySelector("#homeButton").addEventListener("click", () => {
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  locked = false;
  hideErrorPanel();
  renderMemory();
  lessonScreen.hidden = true;
  homeScreen.hidden = false;
  roamHamster();
});

function applyLevelSelection(level, chapterLevel) {
  memory.level = ["easy", "medium", "hard"].includes(level)
    ? level
    : getLessonLevelForChapterLevel(chapterLevel);
  memory.chapterLevel = chapterLevels.includes(chapterLevel)
    ? chapterLevel
    : getChapterLevelForLessonLevel(memory.level);
  lessonLevelSelect.value = memory.level;
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  locked = false;
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  hideErrorPanel();
  lessons = allLessons.filter(lesson => lesson.level === memory.level);
  index = 0;
  saveLocalMemory();
  refreshLessonLanguageStatus();
  renderLesson();
  syncChapterPickerControls();
  renderMemory();
}

lessonLevelSelect.addEventListener("change", () => {
  const level = lessonLevelSelect.value;
  applyLevelSelection(level, getChapterLevelForLessonLevel(level));
});

lessonSourceLanguageSelect.addEventListener("change", () => {
  memory.lessonLanguage = lessonSourceLanguageSelect.value;
  saveLocalMemory();
  index = 0;
  refreshLessonLanguageStatus();
  renderCourseProgress();
});

hamsterLanguageSelect.addEventListener("change", () => {
  activeChatRecognition?.abort();
  setHamsterLanguage(hamsterLanguageSelect.value);
});

function setHamsterLanguage(language) {
  const nextLanguage = hamsterLanguageChoices.some(item => item.code === language) ? language : "it";
  hamsterLanguage = nextLanguage;
  memory.language = nextLanguage;
  saveLocalMemory();
  hamsterLanguageSelect.value = nextLanguage;
  chatQuiz = null;
  chatTopicsOpen = false;
  setSpeechBubble(getHamsterDialogue(nextLanguage).readyMessage);
  renderPersonalizeSummary();
  if (chatDialog.open) {
    updateChatVoiceStatus();
    updateChatModeLabel();
    renderChatSuggestions();
  }
}

hamsterColorSelect.addEventListener("change", () => {
  memory.color = hamsterColorSelect.value;
  saveLocalMemory();
  applyHamsterColor(hamsterColorSelect.value);
});

if (showErrorsCheckbox) {
  showErrorsCheckbox.addEventListener("change", () => {
    memory.showErrors = showErrorsCheckbox.checked;
    saveLocalMemory();
    if (!memory.showErrors) hideErrorPanel();
  });
}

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

async function loadCourseLessons(code) {
  const generation = ++lessonLoadGeneration;
  const baseEntries = getCourseLessonEntries(code);
  const chapters = getCourseChapters(code);
  const languageCode = memory.lessonLanguage;
  const language = lessonLanguages.find(item => item.code === languageCode);
  if (!language) {
    courseStatus.textContent = "Seleziona una lingua valida per il corso.";
    return false;
  }

  let standardLessons = [];
  if (languageCode === "all" || languageCode === "en" || languageCode === "hi") {
    standardLessons = baseEntries
      .filter(entry => languageCode === "all" || entry.lesson.lang === languageCode)
      .map(entry => ({ ...entry.lesson, sourceIndex: entry.index }));
  } else {
    if (memory.chatProvider === "offline") {
      courseStatus.textContent =
        `${language.flag} Per le lezioni del corso in ${language.name} serve una connessione IA online; scegli English o हिन्दी oppure attiva l'IA.`;
      return false;
    }
    const templates = baseEntries.filter(entry => entry.lesson.lang === "en");
    if (!templates.length && !chapters.length) {
      courseStatus.textContent = "Non ci sono ancora frasi modello per questo corso.";
      return false;
    }
    if (templates.length) {
      courseStatus.textContent = `Hammy sta preparando il corso in ${language.name}…`;
      try {
        const translations = await requestLessonTranslations(
          languageCode,
          templates.map(entry => entry.lesson.prompt)
        );
        if (generation !== lessonLoadGeneration) return false;
        if (!Array.isArray(translations) || translations.length !== templates.length ||
            translations.some(text => typeof text !== "string" || !text.trim())) {
          throw new Error("Il backend non ha restituito tutte le traduzioni del corso.");
        }
        standardLessons = templates.map((entry, lessonIndex) => ({
          ...entry.lesson,
          sourceIndex: entry.index,
          hint: `Scegli la traduzione italiana della frase in ${language.name}`,
          prompt: translations[lessonIndex],
          lang: languageCode
        }));
      } catch (error) {
        if (generation !== lessonLoadGeneration) return false;
        console.error("Non riesco a preparare il corso tradotto:", error);
        courseStatus.textContent = error instanceof Error
          ? error.message
          : "Non riesco a preparare il corso. Controlla il backend e riprova.";
        return false;
      }
    }
  }

  if (generation !== lessonLoadGeneration) return false;
  const unitCount = standardLessons.length + chapters.length;
  if (!unitCount) {
    courseStatus.textContent = `Non ci sono ancora lezioni o capitoli per il corso ${code}.`;
    return false;
  }

  const courseQuestions = [];
  let unitIndex = 0;
  standardLessons.forEach(lesson => {
    courseQuestions.push({
      ...lesson,
      unitType: "lesson",
      unitIndex,
      unitCount,
      unitQuestionIndex: 0,
      unitQuestionCount: 1
    });
    unitIndex += 1;
  });
  chapters.forEach(chapter => {
    const questions = buildChapterQuestions(chapter);
    const chapterUnitIndex = unitIndex;
    unitIndex += 1;
    questions.forEach((question, questionIndex) => {
      courseQuestions.push({
        ...question,
        unitType: "chapter",
        unitIndex: chapterUnitIndex,
        unitCount,
        unitQuestionIndex: questionIndex,
        unitQuestionCount: questions.length
      });
    });
  });

  lessons = courseQuestions;
  index = getCourseResumeIndex(code, lessons);
  return true;
}

function shuffleAnswers(answers) {
  const list = [...answers];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function renderLesson() {
  locked = false;
  hamster.className = "hamster walking";
  const lesson = lessons[index];
  if (!lesson) {
    lessonLanguageStatus.textContent = "Non è stato possibile caricare una lezione.";
    return;
  }
  activeChapter = lesson.chapterId ? chapterById.get(lesson.chapterId) || null : null;
  promptHint.textContent = activeChapter ? `${activeChapter.title} · ${lesson.hint}` : lesson.hint;
  promptText.textContent = lesson.prompt;
  promptText.lang = lesson.lang;
  if (activeChapter && activeCourse) {
    const questionPart = lesson.unitQuestionCount > 1
      ? ` · ${lesson.unitQuestionIndex + 1}/${lesson.unitQuestionCount}`
      : "";
    progressLabel.textContent = `${activeCourse} · Cap. ${activeChapter.number}${questionPart}`;
  } else if (activeChapter) {
    progressLabel.textContent = `${activeChapter.level} · ${index + 1} / ${lessons.length}`;
  } else if (activeCourse) {
    progressLabel.textContent = `${activeCourse} · ${(Number.isInteger(lesson.unitIndex) ? lesson.unitIndex : index) + 1} / ${lesson.unitCount || lessons.length}`;
  } else {
    progressLabel.textContent = `${index + 1} / ${lessons.length}`;
  }
  if (activeCourse && Number.isInteger(lesson.unitIndex) && lesson.unitCount) {
    const partial = lesson.unitQuestionCount > 1
      ? (lesson.unitQuestionIndex + 1) / lesson.unitQuestionCount
      : 1;
    progressBar.style.width = `${Math.min(100, ((lesson.unitIndex + partial) / lesson.unitCount) * 100)}%`;
  } else {
    progressBar.style.width = `${((index + 1) / lessons.length) * 100}%`;
  }
  setSpeechBubble(getHamsterDialogue(hamsterLanguage).readyMessage);
  answerList.replaceChildren();

  shuffleAnswers(lesson.answers).forEach(answer => {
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
  if (!lesson) return;
  const chapter = lesson.chapterId ? chapterById.get(lesson.chapterId) || null : null;
  if (chapter) activeChapter = chapter;

  if (answer === lesson.correct) {
    locked = true;
    memory.correctAnswers += 1;
    if (activeCourse && memory.courseProgress[activeCourse] &&
        !chapter && Number.isInteger(lesson.sourceIndex)) {
      const sourceIndex = lesson.sourceIndex;
      if (sourceIndex >= 0 && !memory.courseProgress[activeCourse].includes(sourceIndex)) {
        memory.courseProgress[activeCourse].push(sourceIndex);
      }
    }
    let chapterJustCompleted = false;
    if (chapter) {
      const isLastChapterQuestion = Number.isInteger(lesson.unitQuestionIndex) &&
        Number.isInteger(lesson.unitQuestionCount)
        ? lesson.unitQuestionIndex >= lesson.unitQuestionCount - 1
        : (!activeCourse && index >= lessons.length - 1);
      if (isLastChapterQuestion && !memory.completedChapters.includes(chapter.id)) {
        memory.completedChapters.push(chapter.id);
        chapterJustCompleted = true;
      }
    }
    button.classList.add("correct");
    const dialogue = getHamsterDialogue(hamsterLanguage);
    const praise = dialogue.correctMessages[index % dialogue.correctMessages.length];
    const encouragement = dialogue.continuationMessages[
      Math.floor(Math.random() * dialogue.continuationMessages.length)
    ];
    const message = `${praise} ${encouragement}`;
    setSpeechBubble(message);
    hamster.classList.add("dancing");
    speak(message, dialogue.locale);
    clearTimeout(lessonTimeout);
    if (activeCourse && index >= lessons.length - 1) {
      lessonTimeout = setTimeout(finishCourse, 2400);
    } else if (chapter && !activeCourse && index >= lessons.length - 1) {
      lessonTimeout = setTimeout(finishChapter, 2400);
    } else {
      lessonTimeout = setTimeout(nextLesson, 2400);
    }
    if (chapterJustCompleted) syncChapterPickerControls();
  } else {
    button.classList.add("wrong");
    const dialogue = getHamsterDialogue(hamsterLanguage);
    const message = mistakeExplanation(lesson, answer);
    setSpeechBubble(message, true);
    hamster.classList.add("angry");
    speak(message, dialogue.locale);
    setTimeout(() => hamster.classList.remove("angry"), 1100);
    if (!lessonScreen.hidden) setTimeout(roamHamster, 80);

    lessonMistakes.push({
      prompt: lesson.prompt,
      promptLang: lesson.lang,
      yourAnswer: answer,
      correctAnswer: lesson.correct,
      translation: lesson.translation || lesson.correct
    });
    if (lessonMistakes.length > 20) lessonMistakes = lessonMistakes.slice(-20);

    if (chapter) {
      chapterMistakes += 1;
      if (chapterMistakes > 5) {
        chapterRestartPending = true;
        locked = true;
        const mistakeCount = chapterMistakes;
        const restartNotice = chapterRestartText(mistakeCount);
        const restartChapterId = chapter.id;
        const restartCourse = activeCourse;
        setSpeechBubble(restartNotice, true);
        speak(restartNotice, dialogue.locale);
        if (!lessonScreen.hidden) setTimeout(roamHamster, 80);
        renderErrorPanel(restartNotice);
        clearTimeout(lessonTimeout);
        lessonTimeout = setTimeout(() => {
          lessonTimeout = undefined;
          const currentChapterId = lessons[index]?.chapterId;
          const sameSession = restartCourse
            ? activeCourse === restartCourse
            : !activeCourse && activeChapter?.id === restartChapterId;
          if (!sameSession || currentChapterId !== restartChapterId) return;
          chapterRestartPending = false;
          chapterMistakes = 0;
          const chapterStart = lessons.findIndex(item => item.chapterId === restartChapterId);
          index = chapterStart === -1 ? 0 : chapterStart;
          locked = false;
          renderLesson();
          renderErrorPanel(restartNotice);
        }, 2800);
        memory.lastActivity = new Date().toISOString();
        saveLocalMemory();
        renderMemory();
        return;
      }
    }
    renderErrorPanel();
  }
  memory.lastActivity = new Date().toISOString();
  saveLocalMemory();
  renderMemory();
}

function nextLesson() {
  lessonTimeout = undefined;
  const previous = lessons[index];
  if (activeCourse) {
    if (index >= lessons.length - 1) {
      finishCourse();
      return;
    }
    index += 1;
  } else if (activeChapter) {
    if (index >= lessons.length - 1) {
      finishChapter();
      return;
    }
    index += 1;
  } else {
    index = (index + 1) % lessons.length;
  }
  const next = lessons[index];
  if (!next || next.chapterId !== previous?.chapterId) {
    chapterMistakes = 0;
    chapterRestartPending = false;
  }
  renderLesson();
  applyHamsterColor(hamsterColorSelect.value);
}

function hasNativeVoice() {
  try {
    return typeof window.AndroidVoice !== "undefined" && window.AndroidVoice !== null;
  } catch (error) {
    return false;
  }
}

function hasSpeechSupport() {
  return hasNativeVoice() || "speechSynthesis" in window;
}

function hasEnhancedSpeechVoice(voice) {
  if (!voice) return false;
  return /natural|neural|online|enhanced|premium|wavenet|studio|google/i.test(`${voice.name || ""} ${voice.voiceURI || ""}`);
}

function getSpeechVoices() {
  if (!("speechSynthesis" in window)) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch (error) {
    return [];
  }
}

function speechVoiceScore(voice, locale, preferLocal) {
  if (!voice) return -1;
  const target = String(locale || "it-IT").toLowerCase().replace("_", "-");
  const lang = String(voice.lang || "").toLowerCase().replace("_", "-");
  const base = target.split("-")[0];
  if (!lang) return -1;
  let score = 0;
  if (lang === target) score += 60;
  else if (lang === base) score += 50;
  else if (lang.startsWith(`${base}-`)) score += 40;
  else if (lang.startsWith(base)) score += 30;
  else return -1;

  const name = `${voice.name || ""} ${voice.voiceURI || ""}`.toLowerCase();
  if (/natural|neural/.test(name)) score += 140;
  else if (/online|wavenet|studio|premium|enhanced/.test(name)) score += 95;
  if (/google/.test(name)) score += 75;
  if (/compact|espeak|festival|pico|robot|synthetic/.test(name)) score -= 80;
  if (!voice.localService) {
    // Le voci online (es. Microsoft ... Online Natural) suonano molto meglio,
    // ma non funzionano senza connessione: restano dietro alle locali se offline.
    score += preferLocal ? -150 : 30;
  } else {
    score += 12;
  }
  if (voice.default) score += 4;
  return score;
}

function findSpeechVoice(locale, options = {}) {
  const voices = getSpeechVoices();
  if (!voices.length) return null;
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;
  const preferLocal = options.preferLocal ?? offline;
  let best = null;
  let bestScore = -1;
  let bestLocal = null;
  let bestLocalScore = -1;
  voices.forEach(voice => {
    const score = speechVoiceScore(voice, locale, preferLocal);
    if (score < 0) return;
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
    if (voice.localService && score > bestLocalScore) {
      bestLocal = voice;
      bestLocalScore = score;
    }
  });
  // Quando chiediamo una voce locale (es. dopo un errore di rete) non
  // ricadiamo su una voce online che potrebbe fallire di nuovo.
  if (preferLocal) return bestLocal;
  return best;
}

function speechLanguageName(locale) {
  const languageNames = { "it-IT": "italiana", "hi-IN": "hindi", "en-US": "inglese", "en-GB": "inglese" };
  return languageNames[locale] || locale;
}

function missingVoiceMessage(locale) {
  if (hasNativeVoice()) {
    return `La voce ${speechLanguageName(locale)} non è disponibile sul dispositivo. Puoi installarla dalle impostazioni di sintesi vocale di Android.`;
  }
  return `Non trovo una voce ${speechLanguageName(locale)} installata. Aggiungila nelle impostazioni vocali del dispositivo per ascoltare Hammy in questa lingua.`;
}

function speechVoiceStatus(locale, voice) {
  if (!voice) {
    if (hasNativeVoice()) return missingVoiceMessage(locale);
    return "Voce predefinita del browser in uso. Per un suono più naturale puoi installare una voce neurale nelle impostazioni vocali.";
  }
  if (hasEnhancedSpeechVoice(voice)) return "";
  return `Voce di sistema: ${voice.name}. Per un suono più naturale puoi installare una voce neurale nelle impostazioni vocali del dispositivo.`;
}

function getNativeVoiceInfo(locale) {
  if (!hasNativeVoice() || typeof window.AndroidVoice.getVoiceInfo !== "function") return null;
  try {
    const raw = window.AndroidVoice.getVoiceInfo(locale);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function updateChatVoiceStatus() {
  if (!chatDialog.open) return;
  const locale = getHamsterLocale();
  if (hasNativeVoice()) {
    const info = getNativeVoiceInfo(locale);
    if (!info || info.ready === false) {
      chatStatus.textContent = "Voce del dispositivo in preparazione…";
      return;
    }
    chatStatus.textContent = info.available ? "" : missingVoiceMessage(locale);
    return;
  }
  if (!("speechSynthesis" in window)) {
    chatStatus.textContent = "La sintesi vocale non è supportata da questo browser.";
    return;
  }
  chatStatus.textContent = speechVoiceStatus(locale, findSpeechVoice(locale));
}

let browserSpeechUnlocked = false;

function unlockBrowserSpeech() {
  if (browserSpeechUnlocked || hasNativeVoice() || !("speechSynthesis" in window)) return;
  browserSpeechUnlocked = true;
  try {
    const synth = window.speechSynthesis;
    if (typeof synth.resume === "function") synth.resume();
    if (synth.speaking || synth.pending) return;
    // Su iOS/Safari la prima sintesi deve partire dentro un gesto dell'utente:
    // questa utterance muta sblocca anche le successive risposte asincrone.
    const warmup = new SpeechSynthesisUtterance(" ");
    warmup.volume = 0;
    warmup.rate = 5;
    warmup.lang = "it-IT";
    synth.speak(warmup);
  } catch (error) {
    // ignora: alcuni browser non permettono la voce di prova
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    if (chatDialog.open) updateChatVoiceStatus();
  });
  // In fase di bolla: se il clic avvia già Hammy, la voce parte prima dello sblocco.
  ["click", "keydown"].forEach(type => {
    window.addEventListener(type, unlockBrowserSpeech, { passive: true });
  });
}

function cleanSpeechText(text) {
  return String(text || "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{20E3}]/gu, " ")
    .replace(/[\u{1F3FB}-\u{1F3FF}]/gu, " ")
    .replace(/[«»“”"]/g, " ")
    .replace(/[—–]/g, ", ")
    .replace(/[…·•|]/g, ", ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/,\s*([.!?;:])/g, "$1")
    .replace(/\s+([.!?;:,])/g, "$1")
    .replace(/^[,\s]+|[,\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSpeechText(text, maxLength = 180) {
  const clean = cleanSpeechText(text);
  if (!clean) return [];
  const sentences = clean.match(/[^.!?;]+[.!?;]*/g) || [clean];
  const grouped = [];
  let current = "";
  sentences.forEach(sentence => {
    const piece = sentence.trim();
    if (!piece) return;
    if (current && (current.length + 1 + piece.length) > maxLength) {
      grouped.push(current);
      current = piece;
    } else {
      current = current ? `${current} ${piece}` : piece;
    }
  });
  if (current) grouped.push(current);

  const chunks = [];
  grouped.forEach(chunk => {
    let rest = chunk.trim();
    while (rest.length > maxLength) {
      let cut = rest.lastIndexOf(", ", maxLength);
      if (cut < Math.floor(maxLength * 0.5)) cut = rest.lastIndexOf(" ", maxLength);
      if (cut <= 0) cut = maxLength;
      chunks.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) chunks.push(rest);
  });
  return chunks;
}

let speechRunId = 0;

function stopSpeech() {
  speechRunId += 1;
  if (hasNativeVoice()) {
    try {
      window.AndroidVoice.stop?.();
    } catch (error) {
      // ignora: il bridge nativo potrebbe non essere pronto
    }
  }
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (error) {
      // ignora: alcuni browser lanciano errori se la sintesi non è pronta
    }
  }
}

function buildSpeechPlans(locale) {
  const preferred = findSpeechVoice(locale);
  const local = findSpeechVoice(locale, { preferLocal: true });
  const plans = [];
  if (preferred) plans.push({ voice: preferred, local: Boolean(preferred.localService) });
  if (local && local !== preferred) plans.push({ voice: local, local: true });
  // Ultimo tentativo: nessuna voce esplicita, il browser sceglie quella predefinita.
  plans.push({ voice: null, local: false });
  return plans;
}

function speak(text, locale = "it-IT", options = {}) {
  if (!soundEnabled) return;
  const chunks = splitSpeechText(text);
  if (!chunks.length) return;
  const rate = options.rate ?? 0.95;
  const pitch = options.pitch ?? 1;
  const runId = ++speechRunId;

  if (hasNativeVoice()) {
    try {
      const info = getNativeVoiceInfo(locale);
      if (info && info.ready && info.available === false) {
        if (chatDialog.open) chatStatus.textContent = missingVoiceMessage(locale);
        return;
      }
      window.AndroidVoice.stop?.();
      chunks.forEach((chunk, index) => {
        window.AndroidVoice.speak(chunk, locale, rate, pitch, index === 0);
      });
      return;
    } catch (error) {
      console.warn("Voce Android non disponibile:", error);
    }
  }

  if (!("speechSynthesis" in window)) {
    if (chatDialog.open) chatStatus.textContent = "La sintesi vocale non è supportata da questo browser.";
    return;
  }

  const synth = window.speechSynthesis;
  let index = 0;
  let attemptToken = 0;
  let watchdog = null;

  const clearWatchdog = () => {
    clearTimeout(watchdog);
    watchdog = null;
  };

  const failSpeech = () => {
    clearWatchdog();
    if (chatDialog.open) {
      chatStatus.textContent = "Il browser non riesce a riprodurre la voce. Controlla il volume del dispositivo e che sia attiva una voce di sintesi.";
    }
  };

  const speakCurrentChunk = () => {
    if (runId !== speechRunId || index >= chunks.length) return;
    const chunk = chunks[index];
    const plans = buildSpeechPlans(locale);
    let planIndex = 0;

    const tryPlan = () => {
      if (runId !== speechRunId) return;
      if (planIndex >= plans.length) {
        if (index === 0) {
          failSpeech();
          return;
        }
        index += 1;
        if (index < chunks.length) speakCurrentChunk();
        return;
      }
      const plan = plans[planIndex];
      planIndex += 1;
      const token = ++attemptToken;
      const isCurrent = () => runId === speechRunId && token === attemptToken;
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = locale;
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = 1;
      if (plan.voice) utterance.voice = plan.voice;

      const tryNextPlan = (delay = 60) => {
        if (!isCurrent()) return;
        clearWatchdog();
        attemptToken += 1;
        const startNext = () => {
          if (runId === speechRunId) tryPlan();
        };
        // Chrome ignora l'utterance se speak() segue subito cancel().
        if (synth.speaking || synth.pending) {
          try {
            synth.cancel();
          } catch (error) {
            // ignora
          }
          setTimeout(startNext, delay + 90);
        } else {
          setTimeout(startNext, delay);
        }
      };

      utterance.onstart = () => {
        if (!isCurrent()) return;
        clearWatchdog();
        if (chatDialog.open) chatStatus.textContent = speechVoiceStatus(locale, plan.voice);
      };
      utterance.onend = () => {
        if (!isCurrent()) return;
        clearWatchdog();
        index += 1;
        if (index < chunks.length) {
          setTimeout(() => {
            if (runId === speechRunId) speakCurrentChunk();
          }, 45);
        }
      };
      utterance.onerror = event => {
        if (!isCurrent()) return;
        const reason = event?.error || "";
        if (reason === "canceled" || reason === "interrupted") return;
        tryNextPlan(30);
      };

      watchdog = setTimeout(() => {
        if (!isCurrent()) return;
        // Il browser non ha iniziato a parlare: annulla e prova con un'altra voce.
        tryNextPlan(60);
      }, plan.local ? 2200 : 3200);

      try {
        if (typeof synth.resume === "function") synth.resume();
        synth.speak(utterance);
      } catch (error) {
        tryNextPlan(30);
      }
    };

    tryPlan();
  };

  const wasBusy = synth.speaking || synth.pending;
  if (wasBusy) {
    try {
      synth.cancel();
    } catch (error) {
      // ignora
    }
  }
  if (typeof synth.resume === "function") {
    try {
      synth.resume();
    } catch (error) {
      // ignora
    }
  }
  if (chatDialog.open) chatStatus.textContent = speechVoiceStatus(locale, findSpeechVoice(locale));
  if (wasBusy) {
    setTimeout(() => {
      if (runId === speechRunId) speakCurrentChunk();
    }, 110);
  } else {
    speakCurrentChunk();
  }
}

function chatNormalize(text) {
  return String(text || "")
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`]/g, " ")
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const chatStopWords = new Set([
  "il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "di", "a", "da", "in", "con", "su", "per", "tra", "fra",
  "e", "o", "che", "cosa", "come", "si", "dice", "scrive", "significa", "vuol", "dire", "traduci", "traduzione",
  "parola", "parole", "frase", "frasi", "italiano", "italiana", "inglese", "hindi", "favore", "dimmi", "sai",
  "the", "an", "to", "of", "is", "are", "what", "does", "do", "mean", "means", "how", "say", "you", "your",
  "it", "and", "or", "please", "word", "words", "phrase", "italian", "english", "translate", "translation",
  "meaning", "tell", "me",
  "है", "हैं", "का", "की", "के", "को", "में", "से", "और", "क्या", "कैसे", "बताओ", "कृपया", "शब्द", "इतालवी",
  "इतालियन", "अंग्रेज़ी", "हिंदी", "मतलब", "अर्थ", "अनुवाद", "वाक्य"
]);

const chatQuestionPhrases = [
  "come si dice", "come si scrive", "come si traduce", "come si pronuncia",
  "che cosa significa", "cosa significa", "che significa", "cosa vuol dire", "che vuol dire",
  "come si chiama", "in italiano", "in inglese", "in hindi", "per favore", "dimmi", "scusa", "hammy",
  "how do you say", "how to say", "what does", "what is the meaning of", "what is the meaning",
  "what s the meaning of", "translate", "translation", "meaning of", "meaning", "in italian",
  "in english", "in hindi", "please",
  "क्या मतलब", "क्या अर्थ", "कैसे कहते", "कैसे बोलते", "इतालवी में", "अंग्रेज़ी में", "हिंदी में",
  "अनुवाद", "मतलब", "बताओ", "कृपया", "क्या है"
].map(chatNormalize).filter(Boolean).sort((a, b) => b.length - a.length);

const chatTranslatePhrases = [
  "come si dice", "come si scrive", "come si traduce", "come si pronuncia",
  "cosa significa", "che cosa significa", "che significa", "cosa vuol dire", "che vuol dire",
  "significa", "significato", "traduci", "traduzione", "tradurre",
  "in italiano", "in inglese", "in hindi",
  "how do you say", "how to say", "what does", "what is the meaning", "meaning of",
  "translate", "translation", "in italian", "in english", "in hindi",
  "क्या मतलब", "क्या अर्थ", "कैसे कहते", "कैसे बोलते", "अनुवाद", "मतलब", "इतालवी में", "अंग्रेज़ी में", "हिंदी में"
].map(chatNormalize).filter(Boolean);

function chatStripQuestionWords(normalized) {
  let result = ` ${normalized} `;
  chatQuestionPhrases.forEach(phrase => {
    const needle = ` ${phrase} `;
    while (result.includes(needle)) result = result.replace(needle, " ");
  });
  return result.replace(/\s+/g, " ").trim();
}

function buildChatDictionary() {
  if (chatDictionaryCache) return chatDictionaryCache;
  const entries = [];
  const byItalian = new Map();
  const add = (italian, english, hindi) => {
    const it = italian ? String(italian).trim() : "";
    const itKey = chatNormalize(it);
    if (!itKey) return;
    let entry = byItalian.get(itKey);
    if (!entry) {
      entry = { it, en: "", hi: "", keys: [] };
      byItalian.set(itKey, entry);
      entries.push(entry);
    }
    if (!entry.en && english) entry.en = String(english).trim();
    if (!entry.hi && hindi) entry.hi = String(hindi).trim();
  };
  allLessons.forEach(lesson => {
    if (lesson.lang === "hi") add(lesson.correct, "", lesson.prompt);
    else add(lesson.correct, lesson.prompt, "");
  });
  if (typeof hamsterBooks !== "undefined" && Array.isArray(hamsterBooks)) {
    hamsterBooks.forEach(book => {
      (book.vocabulary || []).forEach(word => add(word.italian, word.english, word.hindi));
    });
  }
  const map = new Map();
  entries.forEach(entry => {
    entry.keys = [entry.it, entry.en, entry.hi].map(chatNormalize).filter(Boolean);
    entry.keys.forEach(key => {
      if (!map.has(key)) map.set(key, entry);
    });
  });
  chatDictionaryCache = { entries, map };
  return chatDictionaryCache;
}

function findChatDictionaryEntry(message) {
  const { entries, map } = buildChatDictionary();
  const normalized = chatNormalize(message);
  if (!normalized) return null;
  const stripped = chatStripQuestionWords(normalized);
  const bases = [stripped, normalized].filter(Boolean);
  const tokens = [];
  bases.forEach(base => {
    base.split(" ").forEach(token => {
      if (token.length >= 3 && !chatStopWords.has(token) && !tokens.includes(token)) tokens.push(token);
    });
  });
  tokens.sort((a, b) => b.length - a.length);
  for (const candidate of [...bases, ...tokens]) {
    if (map.has(candidate)) return map.get(candidate);
  }
  const tokenSet = new Set(bases.flatMap(base => base.split(" ")));
  if (!tokenSet.size || tokenSet.size > 7) return null;
  let best = null;
  entries.forEach(entry => {
    entry.keys.forEach(key => {
      const keyTokens = key.split(" ").filter(Boolean);
      if (!keyTokens.length || keyTokens.length > 4) return;
      const meaningful = keyTokens.filter(token => token.length >= 3 && !chatStopWords.has(token));
      if (!meaningful.length) return;
      if (!keyTokens.every(token => tokenSet.has(token))) return;
      const score = meaningful.length * 10 - keyTokens.length;
      if (!best || score > best.score) best = { entry, score };
    });
  });
  return best ? best.entry : null;
}

function getChatTranslationReply(entry) {
  const pack = getHamsterPack();
  if (pack) {
    return entry.en
      ? getHamsterString("translationWithEnglish", "", entry.it, entry.en)
      : getHamsterString("translationSingle", "", entry.it);
  }
  if (hamsterLanguage === "it") {
    const pieces = [];
    if (entry.en) pieces.push(`in inglese «${entry.en}»`);
    if (entry.hi) pieces.push(`in hindi «${entry.hi}»`);
    return pieces.length
      ? `«${entry.it}» ${pieces.join(" e ")}. Prova a ripeterlo ad alta voce e poi usalo in una frase!`
      : `«${entry.it}» è una parola italiana. Prova a usarla in una frase!`;
  }
  if (hamsterLanguage === "hi") {
    const pieces = [];
    if (entry.en) pieces.push(`अंग्रेज़ी में «${entry.en}»`);
    if (entry.hi) pieces.push(`हिंदी में «${entry.hi}»`);
    return pieces.length
      ? `«${entry.it}» (इतालवी) · ${pieces.join(" · ")}। इसे ज़ोर से दोहराओ और फिर एक वाक्य में इस्तेमाल करो!`
      : `«${entry.it}» एक इतालवी शब्द है। इसे एक वाक्य में इस्तेमाल करके देखो!`;
  }
  const pieces = [];
  if (entry.en) pieces.push(`English: “${entry.en}”`);
  if (entry.hi) pieces.push(`Hindi: “${entry.hi}”`);
  return pieces.length
    ? `Italian: “${entry.it}” · ${pieces.join(" · ")}. Try saying it aloud, then use it in a sentence!`
    : `“${entry.it}” is an Italian word. Try using it in a sentence!`;
}

function getChatNotFoundReply(message) {
  const candidate = chatStripQuestionWords(chatNormalize(message)).slice(0, 40);
  const pack = getHamsterPack();
  if (pack) {
    return candidate
      ? getHamsterString("notFoundCandidate", "", candidate)
      : getHamsterString("notFoundEmpty");
  }
  if (hamsterLanguage === "hi") {
    return candidate
      ? `«${candidate}» मुझे पाठों और किताबों के शब्दों में नहीं मिला। «पानी» या «बिल्ली» जैसा आसान शब्द आज़माओ, या «नया शब्द सिखाओ» लिखो!`
      : `वह शब्द मुझे पाठों और किताबों में नहीं मिला। «पानी» या «बिल्ली» जैसा आसान शब्द आज़माओ, या «नया शब्द सिखाओ» लिखो!`;
  }
  if (hamsterLanguage === "en") {
    return candidate
      ? `I couldn't find “${candidate}” among the words in the lessons and books. Try an easy word like “gatto”, “acqua” or “grazie”, or say “teach me a word”!`
      : `I couldn't find that word in the lessons and books. Try an easy word like “gatto”, “acqua” or “grazie”, or say “teach me a word”!`;
  }
  return candidate
    ? `Non ho trovato «${candidate}» tra le parole delle lezioni e dei libri. Prova con una parola semplice come «gatto», «acqua» o «grazie», oppure chiedimi «insegnami una parola»!`
    : `Non ho trovato quella parola tra le lezioni e i libri. Prova con una parola semplice come «gatto», «acqua» o «grazie», oppure chiedimi «insegnami una parola»!`;
}

function pickRandomChatEntry() {
  const { entries } = buildChatDictionary();
  const pool = entries.filter(entry => entry.it && entry.en);
  if (!pool.length) return null;
  let randomIndex = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && randomIndex === chatLastWordIndex) randomIndex = (randomIndex + 1) % pool.length;
  chatLastWordIndex = randomIndex;
  return pool[randomIndex];
}

function getChatWordOfDayReply(entry) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("wordOfDay", "", entry.it, entry.en || entry.hi || "");
  if (hamsterLanguage === "hi") {
    return `नया शब्द: «${entry.it}»। अंग्रेज़ी में «${entry.en}»${entry.hi ? ` और हिंदी में «${entry.hi}»` : ""}। ज़ोर से दोहराओ और फिर इसे एक वाक्य में इस्तेमाल करने की कोशिश करो!`;
  }
  if (hamsterLanguage === "en") {
    return `New word: “${entry.it}”. In English it's “${entry.en}”${entry.hi ? `, in Hindi “${entry.hi}”` : ""}. Say it aloud and try using it in a sentence!`;
  }
  return `Parola nuova: «${entry.it}». In inglese si dice «${entry.en}»${entry.hi ? `, in hindi «${entry.hi}»` : ""}. Ripetila ad alta voce e prova a usarla in una frase!`;
}

function pickChatQuizLesson() {
  const preferredLang = hamsterLanguage === "hi" ? "hi" : "en";
  const pool = lessons.length ? lessons : allLessons;
  const matching = pool.filter(lesson => lesson.lang === preferredLang);
  const choices = matching.length ? matching : pool;
  return choices[Math.floor(Math.random() * choices.length)];
}

function chatQuizQuestionText(lesson) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("quizQuestion", "", lesson.prompt);
  if (hamsterLanguage === "hi") {
    return `झटपट सवाल! इतालवी में कैसे कहेंगे: «${lesson.prompt}»?\nजवाब यहीं नीचे लिखो। तुम «संकेत» माँग सकते हो, «अगला सवाल» कह सकते हो या «रद्द करो» कह सकते हो।`;
  }
  if (hamsterLanguage === "en") {
    return `Quick quiz! How do you say “${lesson.prompt}” in Italian?\nType your answer below. You can ask for a “hint”, say “skip”, or “cancel quiz”.`;
  }
  return `Quiz lampo! Come si dice in italiano: «${lesson.prompt}»?\nScrivi la risposta qui sotto. Puoi chiedere un «indizio», dire «passa» oppure «annulla quiz».`;
}

function chatQuizHintText(lesson) {
  const answer = lesson.correct.trim();
  const words = answer.split(/\s+/);
  const first = words[0][0].toUpperCase();
  const details = words.length > 1 ? ` (${words.length} ${hamsterLanguage === "hi" ? "शब्द" : hamsterLanguage === "en" ? "words" : "parole"})` : "";
  const pack = getHamsterPack();
  if (pack) return getHamsterString("quizHint", "", first, answer.length);
  if (hamsterLanguage === "hi") return `संकेत: जवाब «${first}» से शुरू होता है और उसमें ${answer.length} अक्षर हैं${details}। फिर कोशिश करो!`;
  if (hamsterLanguage === "en") return `Hint: the answer starts with “${first}” and has ${answer.length} characters${details}. Try again!`;
  return `Indizio: la risposta comincia con «${first}» e ha ${answer.length} caratteri${details}. Riprova!`;
}

function chatQuizWrongText(lesson) {
  const answer = lesson.correct.trim();
  const first = answer[0].toUpperCase();
  const last = answer[answer.length - 1];
  const pack = getHamsterPack();
  if (pack) return getHamsterString("quizWrong", "", first, last);
  if (hamsterLanguage === "hi") return `यह सही नहीं है, लेकिन तुम सही रास्ते पर हो! जवाब «${first}» से शुरू होता है और «${last}» पर खत्म होता है... फिर कोशिश करो!`;
  if (hamsterLanguage === "en") return `Not quite, but you're on the right track! The answer starts with “${first}” and ends with “${last}”... Try again!`;
  return `Non è giusta, ma sei sulla strada giusta! La risposta comincia con «${first}» e finisce con «${last}»... Riprova!`;
}

function chatQuizRevealText(lesson) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("quizReveal", "", lesson.correct, lesson.prompt);
  if (hamsterLanguage === "hi") return `सही जवाब था «${lesson.correct}» («${lesson.prompt}» के लिए)। कोई बात नहीं—गलती से ही याद रहता है! अगला सवाल चाहिए? «सवाल पूछो» लिखो।`;
  if (hamsterLanguage === "en") return `The right answer was “${lesson.correct}” (for “${lesson.prompt}”). No worries—mistakes help us remember! Want another question? Say “quiz me”.`;
  return `La risposta giusta era «${lesson.correct}» (per «${lesson.prompt}»). Niente paura: sbagliare aiuta a ricordare! Vuoi un'altra domanda? Scrivi «fammi una domanda».`;
}

function chatQuizCorrectText(lesson) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("quizCorrect", "", lesson.prompt, lesson.correct);
  if (hamsterLanguage === "hi") return `बिल्कुल सही! «${lesson.prompt}» का इतालवी अनुवाद «${lesson.correct}» है। 🎉 अगला सवाल चाहिए? «सवाल पूछो» लिखो।`;
  if (hamsterLanguage === "en") return `Exactly right! “${lesson.prompt}” in Italian is “${lesson.correct}”. 🎉 Want another question? Say “quiz me”.`;
  return `Esatto! «${lesson.prompt}» in italiano è «${lesson.correct}». 🎉 Vuoi un'altra domanda? Scrivi «fammi una domanda».`;
}

function chatAnswerMatches(message, correct) {
  const userNorm = chatNormalize(message);
  const correctNorm = chatNormalize(correct);
  if (!userNorm || !correctNorm) return false;
  if (correctNorm.length <= 3) return userNorm.split(" ").includes(correctNorm);
  if (userNorm.includes(correctNorm)) return true;
  if (userNorm.replace(/\s+/g, "").includes(correctNorm.replace(/\s+/g, ""))) return true;
  const userTokens = new Set(userNorm.split(" "));
  const correctTokens = correctNorm.split(" ").filter(Boolean);
  return correctTokens.length > 1 && correctTokens.every(token => userTokens.has(token));
}

const chatTopics = [
  {
    id: "film",
    label: { it: "Film e serie", en: "Movies & TV", hi: "फ़िल्में" },
    keywords: ["film", "cinema", "serie tv", "movie", "movies", "tv series", "फिल्म", "फिल्में", "सिनेमा"],
    reply: {
      it: "Luci, camera, azione! 🎬 In italiano puoi dire: «film» (movie), «attore» (actor), «episodio» (episode). Che film o serie guardi in questi giorni? Posso aiutarti a raccontarlo in italiano!",
      en: "Lights, camera, action! 🎬 In Italian you can say “film” (movie), “attore” (actor), “episodio” (episode). What film or series are you watching these days? I can help you describe it in Italian!",
      hi: "लाइट्स, कैमरा, एक्शन! 🎬 इतालवी में कह सकते हो: «film» (फिल्म), «attore» (अभिनेता), «episodio» (एपिसोड)। आजकल तुम कौन-सी फिल्म या सीरीज़ देख रहे हो? मैं उसे इतालवी में बताने में मदद कर सकता हूँ!"
    }
  },
  {
    id: "giochi",
    label: { it: "Giochi", en: "Games", hi: "गेम्स" },
    keywords: ["giochi", "gioco", "giocare", "videogiochi", "videogioco", "games", "game", "gaming", "board game", "card game", "गेम", "गेम्स", "वीडियो गेम"],
    reply: {
      it: "Che bella idea parlare di giochi! 🎮 In italiano puoi dire: «gioco» (game), «giocare» (to play), «videogioco» (video game). A me piace anche giocare con i quiz e i giochi di questa app! A te che tipo di giochi piace: da tavolo, videogiochi o sport?",
      en: "Great idea to talk about games! 🎮 In Italian you can say “gioco” (game), “giocare” (to play), “videogioco” (video game). I also love playing quizzes and the games in this app! What kind of games do you enjoy: board games, video games or sports?",
      hi: "गेम्स के बारे में बात करना मज़ेदार है! 🎮 इतालवी में कह सकते हो: «gioco» (गेम), «giocare» (खेलना), «videogioco» (वीडियो गेम)। मुझे इस ऐप के क्विज़ और गेम्स खेलना भी पसंद है! तुम्हें किस तरह के गेम पसंद हैं: बोर्ड गेम, वीडियो गेम या खेल?"
    }
  },
  {
    id: "sport",
    label: { it: "Sport", en: "Sport", hi: "खेल" },
    keywords: ["sport", "calcio", "basket", "palestra", "खेल", "फुटबॉल"],
    reply: {
      it: "Che energia! ⚽ In italiano puoi dire: «pallone» (ball), «nuotare» (to swim), «squadra» (team). Io faccio stretching alle zampette: tu che sport ami?",
      en: "So much energy! ⚽ In Italian you can say “pallone” (ball), “nuotare” (to swim), “squadra” (team). I do paw stretches: what sport do you love?",
      hi: "कितनी ऊर्जा है! ⚽ इतालवी में कह सकते हो: «pallone» (गेंद), «nuotare» (तैरना), «squadra» (टीम)। मैं अपने पंजों की कसरत करता हूँ: तुम्हें कौन-सा खेल पसंद है?"
    }
  },
  {
    id: "musica",
    label: { it: "Musica", en: "Music", hi: "संगीत" },
    keywords: ["musica", "canzoni", "canzone", "music", "song", "songs", "संगीत", "गाने", "गाना"],
    reply: {
      it: "Evviva la musica! 🎵 In italiano puoi dire: «canzone» (song), «chitarra» (guitar), «concerto» (concert). Che musica ascolti quando studi o ti rilassi?",
      en: "Music time! 🎵 In Italian you can say “canzone” (song), “chitarra” (guitar), “concerto” (concert). What music do you listen to when you study or relax?",
      hi: "संगीत की बातें! 🎵 इतालवी में कह सकते हो: «canzone» (गाना), «chitarra» (गिटार), «concerto» (कॉन्सर्ट)। पढ़ाई या आराम करते समय तुम कौन-सा संगीत सुनते हो?"
    }
  },
  {
    id: "animali",
    label: { it: "Animali", en: "Animals", hi: "जानवर" },
    keywords: ["animali", "animale", "animal", "animals", "pets", "pet", "जानवर", "पालतू"],
    reply: {
      it: "Che bella idea parlare di animali! 🐾 In italiano puoi dire: «cane» (dog), «gatto» (cat), «uccellino» (little bird). Io, per esempio, sono un «criceto» (hamster)! Qual è il tuo animale preferito?",
      en: "What a lovely idea to talk about animals! 🐾 In Italian you can say “cane” (dog), “gatto” (cat), “uccellino” (little bird). I, for example, am a “criceto” (hamster)! What's your favourite animal?",
      hi: "जानवरों के बारे में बात करना बहुत अच्छा विचार है! 🐾 इतालवी में कह सकते हो: «cane» (कुत्ता), «gatto» (बिल्ली), «uccellino» (छोटी चिड़िया)। मैं, उदाहरण के लिए, «criceto» (हम्सटर) हूँ! तुम्हारा पसंदीदा जानवर कौन है?"
    }
  },
  {
    id: "cibo",
    label: { it: "Cibo", en: "Food", hi: "खाना" },
    keywords: ["cibo", "cibi", "alimentazione", "food", "खाना", "भोजन"],
    reply: {
      it: "Parliamo di cibo! 🍕 In italiano puoi dire: «pane» (bread), «pasta» (pasta), «gelato» (ice cream). La mia parola preferita è «semi di girasole» (sunflower seeds)! Qual è il tuo piatto preferito?",
      en: "Let's talk about food! 🍕 In Italian you can say “pane” (bread), “pasta” (pasta), “gelato” (ice cream). My favourite phrase is “semi di girasole” (sunflower seeds)! What's your favourite dish?",
      hi: "चलो खाने के बारे में बात करते हैं! 🍕 इतालवी में कह सकते हो: «pane» (रोटी/ब्रेड), «pasta» (पास्ता), «gelato» (आइसक्रीम)। मेरा पसंदीदा शब्द है «semi di girasole» (सूरजमुखी के बीज)! तुम्हारा पसंदीदा खाना क्या है?"
    }
  },
  {
    id: "viaggi",
    label: { it: "Viaggi", en: "Travel", hi: "यात्रा" },
    keywords: ["viaggi", "viaggio", "travel", "trip", "vacanza", "vacanze", "यात्रा", "घूमना", "सफर"],
    reply: {
      it: "Che voglia di partire! ✈️ In italiano puoi dire: «treno» (train), «aereo» (plane), «valigia» (suitcase). Dove vorresti andare: Roma, Firenze o... la mia tana piena di semi?",
      en: "I'm ready for a trip! ✈️ In Italian you can say “treno” (train), “aereo” (plane), “valigia” (suitcase). Where would you like to go: Rome, Florence or... my cosy burrow full of seeds?",
      hi: "यात्रा की सोचकर मन खुश हो जाता है! ✈️ इतालवी में कह सकते हो: «treno» (ट्रेन), «aereo» (हवाई जहाज़), «valigia» (सूटकेस)। तुम कहाँ जाना चाहोगे: रोम, फ्लोरेंस या... बीजों से भरी मेरी ताने?"
    }
  },
  {
    id: "scuola-lavoro",
    label: { it: "Scuola e lavoro", en: "School & work", hi: "पढ़ाई और काम" },
    keywords: ["scuola", "lavoro", "studio", "studiare", "school", "work", "job", "study", "स्कूल", "पढ़ाई", "काम", "नौकरी"],
    reply: {
      it: "Parliamo di scuola e lavoro! 📚 In italiano puoi dire: «libro» (book), «compito» (homework), «ufficio» (office). Cosa studi o che lavoro ti piacerebbe fare?",
      en: "Let's talk about school and work! 📚 In Italian you can say “libro” (book), “compito” (homework), “ufficio” (office). What do you study, or what job would you like to do?",
      hi: "पढ़ाई और काम की बात करते हैं! 📚 इतालवी में कह सकते हो: «libro» (किताब), «compito» (होमवर्क), «ufficio» (ऑफ़िस)। तुम क्या पढ़ते हो या कौन-सा काम करना चाहोगे?"
    }
  },
  {
    id: "famiglia-amici",
    label: { it: "Famiglia e amici", en: "Family & friends", hi: "परिवार और दोस्त" },
    keywords: ["famiglia", "amici", "amico", "family", "friends", "friend", "परिवार", "दोस्त", "दोस्ती"],
    reply: {
      it: "Che bel tema! 💛 In italiano puoi dire: «amico» (friend), «famiglia» (family), «fratello» (brother). Raccontami di una persona a cui vuoi bene: come la chiameresti in italiano?",
      en: "What a lovely topic! 💛 In Italian you can say “amico” (friend), “famiglia” (family), “fratello” (brother). Tell me about someone you care about: how would you describe them in Italian?",
      hi: "कितना अच्छा विषय है! 💛 इतालवी में कह सकते हो: «amico» (दोस्त), «famiglia» (परिवार), «fratello» (भाई)। अपने किसी प्रिय व्यक्ति के बारे में बताओ: उसे इतालवी में कैसे बताओगे?"
    }
  }
];

const chatTopicMenuTerms = [
  "di cosa parliamo", "di cosa possiamo parlare", "di cosa puoi parlare", "di cosa sai parlare",
  "di che cosa parliamo", "di cosa vuoi parlare", "che argomenti", "quali argomenti", "gli argomenti",
  "argomenti", "parliamo di qualcosa", "cambiamo argomento", "cambiamo discorso", "di che parliamo",
  "what can we talk about", "what do you want to talk about", "what can you talk about",
  "what shall we talk about", "what should we talk about", "what topics", "which topics", "topics",
  "किस बारे में बात", "किस विषय", "किन विषयों", "विषय", "क्या बात करें", "किस चीज़ पर बात"
];

function getChatTopicBackLabel() {
  const pack = getHamsterPack();
  if (pack) return pack.strings.backToSuggestions;
  if (hamsterLanguage === "hi") return "↩︎ सुझावों पर वापस";
  if (hamsterLanguage === "en") return "↩︎ Back to suggestions";
  return "↩︎ Torna ai suggerimenti";
}

function getChatTopicLabel(topic) {
  const pack = getHamsterPack();
  return topic.label[hamsterLanguage] ||
    pack?.strings?.topicLabels?.[topic.id] ||
    topic.label.en ||
    topic.label.it;
}

function getChatTopicReply(topic) {
  const pack = getHamsterPack();
  return topic.reply[hamsterLanguage] ||
    pack?.strings?.topicReplies?.[topic.id] ||
    topic.reply.en ||
    topic.reply.it;
}

function getChatTopicsMenuReply() {
  const names = chatTopics.map(getChatTopicLabel);
  const list = names.join(" · ");
  const pack = getHamsterPack();
  if (pack) return getHamsterString("topicMenu", "", list);
  if (hamsterLanguage === "hi") {
    return `ज़रूर! हम इन विषयों पर बात कर सकते हैं: ${list}। नीचे कोई विषय चुनो या सीधे लिखो, जैसे «जानवरों के बारे में बात करें»!`;
  }
  if (hamsterLanguage === "en") {
    return `Sure! Here's what we can talk about: ${list}. Pick a topic below or type it yourself, for example “let's talk about animals”!`;
  }
  return `Certo! Ecco di cosa possiamo parlare: ${list}. Scegli un argomento qui sotto oppure scrivilo direttamente, per esempio «parliamo di animali»!`;
}

const nativeChatGreetings = {
  "am": ["ሰላም", "ጤና ይስጥልኝ", "እንደምን አደሩ"],
  "ar": ["مرحبا", "اهلا", "صباح الخير", "مساء الخير"],
  "bg": ["здравей", "здравейте", "добър ден", "добро утро"],
  "bn": ["নমস্কার", "হ্যালো", "সুপ্রভাত"],
  "ca": ["hola", "bon dia", "bones tardes"],
  "cs": ["ahoj", "dobry den", "cau", "nazdar"],
  "da": ["hej", "godmorgen", "godaften"],
  "de": ["hallo", "guten tag", "guten morgen", "guten abend"],
  "el": ["γεια σου", "γεια", "καλημερα", "καλησπερα"],
  "es": ["hola", "buenos dias", "buenas tardes", "buenas noches"],
  "fa": ["سلام", "درود", "صبح بخیر"],
  "fi": ["hei", "moi", "huomenta", "hyvaa paivaa"],
  "fr": ["bonjour", "salut", "bonsoir"],
  "gu": ["નમસ્તે", "નમસ્કાર", "સુપ્રભાત"],
  "ha": ["sannu", "salam", "barka da rana", "barka da yamma"],
  "he": ["שלום", "היי", "בוקר טוב"],
  "hr": ["bok", "zdravo", "dobar dan", "dobro jutro"],
  "hu": ["szia", "hello", "jo reggelt", "jo estet"],
  "id": ["halo", "hai", "selamat pagi", "selamat malam"],
  "ja": ["こんにちは", "こんばんは", "おはよう", "やあ"],
  "ko": ["안녕하세요", "안녕", "좋은 아침"],
  "mr": ["नमस्कार", "सुप्रभात"],
  "ms": ["hai", "helo", "selamat pagi", "selamat malam"],
  "nl": ["hallo", "hoi", "goedemorgen", "goedenavond"],
  "no": ["hei", "hallo", "god morgen", "god kveld"],
  "pa": ["ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ", "ਨਮਸਕਾਰ"],
  "pl": ["czesc", "dzien dobry", "hej", "dobry wieczor"],
  "pt": ["ola", "oi", "bom dia", "boa tarde", "boa noite"],
  "ro": ["buna", "salut", "buna ziua", "buna seara"],
  "ru": ["привет", "здравствуйте", "доброе утро", "добрый день"],
  "sr": ["здраво", "ћао", "добро јутро", "добар дан", "zdravo", "cao", "dobar dan"],
  "sv": ["hej", "halla", "god morgon"],
  "sw": ["habari", "jambo", "habari za asubuhi", "shikamoo"],
  "ta": ["வணக்கம்", "காலை வணக்கம்"],
  "th": ["สวัสดี", "หวัดดี", "สวัสดีครับ", "สวัสดีค่ะ"],
  "tl": ["kumusta", "helo", "magandang umaga"],
  "tr": ["merhaba", "selam", "gunaydin", "iyi aksamlar"],
  "uk": ["привіт", "добрий день", "доброго ранку", "вітаю"],
  "ur": ["سلام", "ہیلو", "السلام علیکم"],
  "vi": ["xin chao", "chao ban", "chao"],
  "yo": ["bawo", "pele o", "e n le", "eku aaro"],
  "zh": ["你好", "您好", "嗨", "早上好"],
  "zu": ["sawubona", "sanibonani", "unjani"]
};
const nativeChatThanks = {
  "am": ["አመሰግናለሁ", "እናመሰግናለን"],
  "ar": ["شكرا", "شكرًا", "مشكور"],
  "bg": ["благодаря", "мерси", "благодаря ти"],
  "bn": ["ধন্যবাদ", "শুকরিয়া"],
  "ca": ["gracies", "merci"],
  "cs": ["dekuji", "diky", "mockrat dekuji"],
  "da": ["tak", "mange tak"],
  "de": ["danke", "vielen dank"],
  "el": ["ευχαριστω", "ευχαριστω πολυ"],
  "es": ["gracias"],
  "fa": ["ممنون", "متشکرم", "مرسی"],
  "fi": ["kiitos", "kiitos paljon"],
  "fr": ["merci"],
  "gu": ["આભાર", "ધન્યવાદ"],
  "ha": ["na gode", "nagode", "godiya"],
  "he": ["תודה", "תודה רבה"],
  "hr": ["hvala", "hvala ti", "puno hvala"],
  "hu": ["koszonom", "koszi", "halas vagyok"],
  "id": ["terima kasih", "makasih"],
  "ja": ["ありがとう", "ありがとうございます"],
  "ko": ["감사합니다", "고마워", "고맙습니다"],
  "mr": ["धन्यवाद", "आभारी आहे"],
  "ms": ["terima kasih", "terima kasih banyak"],
  "nl": ["dank je", "bedankt", "dank u"],
  "no": ["takk", "tusen takk"],
  "pa": ["ਧੰਨਵਾਦ", "ਸ਼ੁਕਰੀਆ"],
  "pl": ["dziekuje", "dzieki", "dziekuje bardzo"],
  "pt": ["obrigado", "obrigada", "valeu"],
  "ro": ["multumesc", "mersi"],
  "ru": ["спасибо", "благодарю"],
  "sr": ["хвала", "хвала ти", "хвала пуно", "hvala"],
  "sv": ["tack", "tack sa mycket"],
  "sw": ["asante", "asante sana"],
  "ta": ["நன்றி", "நன்றி நண்பரே"],
  "th": ["ขอบคุณ", "ขอบใจ"],
  "tl": ["salamat", "salamat po", "maraming salamat"],
  "tr": ["tesekkurler", "tesekkur ederim", "sagol"],
  "uk": ["дякую", "спасибі"],
  "ur": ["شکریہ", "مہربانی"],
  "vi": ["cam on", "cam on ban"],
  "yo": ["e se", "ese", "o ṣe", "a dupe"],
  "zh": ["谢谢", "多谢", "感谢"],
  "zu": ["ngiyabonga", "ngiyabonga kakhulu", "siyabonga"]
};

function findChatTopic(normalized) {
  const pack = getHamsterPack();
  return chatTopics.find(topic => {
    if (pack) {
      const nativeLabel = chatNormalize(pack.strings.topicLabels?.[topic.id] || "");
      if (nativeLabel && (normalized === nativeLabel || normalized.includes(nativeLabel))) return true;
    }
    return topic.keywords.some(keyword => {
      const needle = chatNormalize(keyword);
      return needle && normalized.includes(needle);
    });
  }) || null;
}

function getOfflineChatReply(message) {
  const topicCommand = String(message || "").match(/^topic:([a-z-]+)$/);
  if (topicCommand) {
    const topic = chatTopics.find(item => item.id === topicCommand[1]);
    if (topic) {
      chatTopicsOpen = false;
      return getChatTopicReply(topic);
    }
  }
  const normalized = chatNormalize(message);
  const includesAny = (...terms) => terms.some(term => normalized.includes(chatNormalize(term)));
  const activePack = getHamsterPack();
  const matchesLocalizedSuggestion = (...keys) => Boolean(activePack) && keys.some(key => {
    const translated = chatNormalize(activePack.strings[key] || "");
    return translated && normalized === translated;
  });
  const matchesNativeWords = (dictionary) => Boolean(activePack) &&
    (dictionary[hamsterLanguage] || []).some(word => {
      const needle = chatNormalize(word);
      return needle && normalized.includes(needle);
    });
  const currentLesson = lessons[index];
  const coreLanguage = isCoreHamsterLanguage();
  const levelNames = {
    it: { easy: "Facile", medium: "Medio", hard: "Difficile" },
    hi: { easy: "आसान", medium: "मध्यम", hard: "कठिन" },
    en: { easy: "easy", medium: "medium", hard: "difficult" }
  };
  const selectedLevel = (levelNames[hamsterLanguage] || levelNames.en)[lessonLevelSelect.value];

  if (chatQuiz) {
    const lesson = chatQuiz.lesson;
    if (includesAny("annulla", "basta", "stop", "lascia perdere", "non mi va", "cancel", "quit", "never mind", "रद्द", "बंद करो", "छोड़ दो") || matchesLocalizedSuggestion("suggestionCancel")) {
      chatQuiz = null;
      const pack = getHamsterPack();
      if (pack) return getHamsterString("quizCancelled");
      if (hamsterLanguage === "hi") return "ठीक है, क्विज़ रोक देते हैं। जब चाहो «सवाल पूछो» लिखो!";
      if (hamsterLanguage === "en") return "No problem, quiz paused. Whenever you're ready, say “quiz me”!";
      return "Va bene, metto il quiz in pausa. Quando vuoi, scrivi «fammi una domanda»!";
    }
    if (includesAny("indizio", "suggerimento", "aiutino", "aiuto", "hint", "clue", "संकेत", "इशारा") || matchesLocalizedSuggestion("suggestionHint")) {
      return chatQuizHintText(lesson);
    }
    if (includesAny("passa", "salta", "non lo so", "boh", "skip", "next question", "no idea", "i don t know", "i dont know", "अगला सवाल", "अगला", "नहीं पता", "पता नहीं", "स्किप") || matchesLocalizedSuggestion("suggestionSkip")) {
      chatQuiz = null;
      return chatQuizRevealText(lesson);
    }
    if (chatAnswerMatches(message, lesson.correct)) {
      chatQuiz = null;
      memory.correctAnswers += 1;
      saveLocalMemory();
      return chatQuizCorrectText(lesson);
    }
    chatQuiz.tries += 1;
    if (chatQuiz.tries >= 2) {
      chatQuiz = null;
      return chatQuizRevealText(lesson);
    }
    return chatQuizWrongText(lesson);
  }

  chatTopicsOpen = false;

  if (includesAny("fammi una domanda", "fai una domanda", "chiedimi una domanda", "chiedimi qualcosa", "mettimi alla prova", "interrogami", "facciamo un quiz", "un quiz", "quiz", "domanda di italiano", "esercitiamoci", "alleniamoci", "quiz me", "ask me a question", "give me a question", "test me", "let s do a quiz", "सवाल पूछो", "सवाल पूछ", "मुझसे पूछो", "क्विज़", "क्विज", "परीक्षा लो", "अभ्यास कराओ") || normalized === "domanda" || matchesLocalizedSuggestion("suggestionQuiz")) {
    const lesson = pickChatQuizLesson();
    chatQuiz = { lesson, tries: 0 };
    return chatQuizQuestionText(lesson);
  }

  if (includesAny("insegnami una parola", "dimmi una parola", "una parola nuova", "parola nuova", "parola del giorno", "vocabolo nuovo", "insegnami qualcosa", "dammi una parola", "teach me a word", "new word", "word of the day", "teach me something", "give me a word", "नया शब्द", "एक शब्द सिखाओ", "शब्द सिखाओ", "कुछ सिखाओ", "नया इतालवी शब्द") || matchesLocalizedSuggestion("suggestionWord")) {
    const entry = pickRandomChatEntry();
    if (entry) return getChatWordOfDayReply(entry);
  }

  if (coreLanguage && currentLesson && includesAny("la lezione", "questa lezione", "frase attuale", "frase di oggi", "spiegami la lezione", "current lesson", "this lesson", "this question", "इस पाठ", "यह पाठ", "मौजूदा पाठ", "वाला पाठ")) {
    if (hamsterLanguage === "hi") return `इस पाठ में «${currentLesson.prompt}» दिया गया है। इसका सही इतालवी अनुवाद «${currentLesson.correct}» है। इसे ज़ोर से बोलकर देखो, फिर स्क्रीन पर सही जवाब चुनो।`;
    if (hamsterLanguage === "en") return `The current lesson says “${currentLesson.prompt}”. Its correct Italian translation is “${currentLesson.correct}”. Try saying it aloud, then choose your answer on the screen.`;
    return `Nella lezione attuale trovi «${currentLesson.prompt}». La traduzione corretta è «${currentLesson.correct}». Prova a ripeterla ad alta voce, poi scegli la risposta sullo schermo.`;
  }
  if (coreLanguage && currentLesson && includesAny("ripeti", "ripetere", "repeat") && !includesAny("parola", "word", "शब्द")) {
    if (hamsterLanguage === "hi") return `इस पाठ में «${currentLesson.prompt}» दिया गया है और सही जवाब «${currentLesson.correct}» है। इसे ज़ोर से दोहराओ!`;
    if (hamsterLanguage === "en") return `This lesson shows “${currentLesson.prompt}” and the correct answer is “${currentLesson.correct}”. Say it aloud!`;
    return `In questa lezione trovi «${currentLesson.prompt}» e la risposta corretta è «${currentLesson.correct}». Ripetila ad alta voce!`;
  }

  if (chatTranslatePhrases.some(phrase => normalized.includes(phrase))) {
    const entry = findChatDictionaryEntry(message);
    return entry ? getChatTranslationReply(entry) : getChatNotFoundReply(message);
  }

  if (chatTopicMenuTerms.some(term => includesAny(term)) || matchesLocalizedSuggestion("suggestionTopics")) {
    chatTopicsOpen = true;
    return getChatTopicsMenuReply();
  }
  const matchedTopic = findChatTopic(normalized);
  if (matchedTopic) return getChatTopicReply(matchedTopic);

  if (!coreLanguage) {
    if (includesAny("grazie", "thank", "thanks", "धन्यवाद", "शुक्रिया") || matchesNativeWords(nativeChatThanks)) return getHamsterString("thanks");
    if (includesAny("barzelletta", "battuta", "joke", "funny", "चुटकुला", "मज़ाक") || matchesLocalizedSuggestion("suggestionJoke")) return getHamsterJoke(hamsterLanguage);
    if (includesAny("my goal", "what am i learning", "what should i learn", "what are you teaching me", "il mio obiettivo", "cosa sto imparando", "मेरा लक्ष्य")) {
      return getHamsterString("goal", "", localizedLearningGoal(hamsterLanguage));
    }
    if (includesAny("hello", "ciao", "salve", "buongiorno", "buonasera", "नमस्ते", "नमस्कार") || /\bhi\b/.test(normalized) || matchesNativeWords(nativeChatGreetings)) {
      return getHamsterString("greeting", "", memory.name ? ` ${memory.name}` : "");
    }
    return getHamsterString("fallback");
  }

  if (hamsterLanguage === "it") {
    const introMatch = message.match(/^\s*(?:mi chiamo|io sono)\s+([\p{L}][\p{L}\s'-]{1,24})/iu);
    if (introMatch && !includesAny("come si dice", "in inglese", "in hindi", "italiano", "criceto")) {
      const introName = introMatch[1].trim().replace(/\s+/g, " ");
      return `Piacere, ${introName}! Io sono Hammy. Se vuoi, salva il tuo nome nella home così me lo ricorderò; intanto dimmi, da cosa vuoi cominciare?`;
    }
    if (includesAny("ti voglio bene", "ti amo", "ti adoro", "sei bravo", "sei brava", "sei forte", "sei simpatico", "sei simpatica", "sei carino", "sei carina", "sei il migliore", "sei la migliore", "che dolce", "sei un amore")) {
      return "Ma grazie! Mi fai arrossire sotto il pelo... Ti voglio bene anch'io, piccolo umano. Ora studiamo qualcosa insieme?";
    }
    if (includesAny("cosa sai fare", "cosa puoi fare", "come funzioni", "in cosa mi puoi aiutare", "cosa fai", "che fai", "cosa stai facendo", "come mi puoi aiutare")) {
      return `Posso chiacchierare di film, giochi, sport, musica, animali, cibo, viaggi, scuola e famiglia, tradurre parole e frasi delle ${allLessons.length} lezioni, insegnarti una parola nuova, farti un quiz lampo e raccontarti barzellette da criceto. Prova a scrivere «di cosa parliamo?» oppure «fammi una domanda»!`;
    }
    if (includesAny("sono triste", "sono giu", "mi sento giu", "sono stanco", "sono stanca", "sto male", "sono annoiato", "sono annoiata", "che noia", "mi annoio", "ho sonno", "sono preoccupato", "sono preoccupata")) {
      const who = memory.name ? `${memory.name}, mi dispiace` : "Mi dispiace";
      return `${who} che tu ti senta così. Posso starti vicino in due modi: una barzelletta per tirarti su oppure un quiz facile facile per distrarti. Cosa preferisci?`;
    }
    if (includesAny("sono felice", "sono contento", "sono contenta", "sto bene", "mi sento bene", "che bello", "che bella giornata", "sono emozionato", "sono emozionata")) {
      return "Che meraviglia! Contagiami pure con questa energia: le mie orecchie stanno già ballando. Vuoi festeggiare con un quiz lampo?";
    }
    if (includesAny("cosa mangi", "cosa ti piace mangiare", "cibo preferito", "che cosa mangi", "cosa bevi")) {
      return "Semi di girasole, noccioline e ogni tanto una carota croccante! Ma il mio piatto preferito è una bella frase d'italiano appena imparata.";
    }
    if (includesAny("quanti anni hai", "la tua eta", "quando sei nato")) {
      return "In anni criceto ne ho giusto... tanti quanti i semi nel mio barattolo! Diciamo che sono giovane dentro e saggio sulle zampette.";
    }
    if (includesAny("dove abiti", "dove vivi", "dove sei", "casa tua", "la tua tana")) {
      return "Vivo in una tana accogliente dietro la schermata iniziale, con una scorta di semi e tante frasi pronte per te.";
    }
    if (includesAny("voglio imparare l italiano", "mi insegni l italiano", "insegname l italiano", "parliamo italiano", "facciamo conversazione", "come imparo l italiano", "da dove comincio", "come inizio", "come si impara l italiano")) {
      return "Volentieri! Cominciamo con una frase facile: «Come stai?» significa «How are you?» e si risponde «Sto bene, grazie!». Ripetila ad alta voce, poi scrivimi «fammi una domanda» e passiamo alla pratica.";
    }
    if (includesAny("buonanotte", "buon natale", "buon anno", "buon compleanno", "buon weekend", "buon fine settimana", "buona domenica", "buon appetito", "buon pomeriggio", "buona giornata", "buona serata")) {
      return "Grazie, altrettanto! Che la giornata ti porti una parola nuova e tanti piccoli sorrisi.";
    }
    if (includesAny("come mi chiamo", "chi sono", "mi ricordi", "cosa ricordi", "il mio nome")) {
      return memory.name
        ? `Ti chiami ${memory.name}. Ricordo anche che hai completato ${memory.correctAnswers} risposte corrette; non salvo i messaggi della chat.`
        : "Non conosco ancora il tuo nome. Puoi salvarlo nella home; ricorderò il nome e i progressi, non i messaggi della chat.";
    }
    if (includesAny("i miei progressi", "cosa ho fatto", "quante risposte", "quanti punti", "come sto andando", "il mio punteggio")) {
      return memory.name
        ? `${memory.name}, hai completato ${memory.correctAnswers} risposte corrette. Il conteggio è salvato solo su questo dispositivo.`
        : `Hai completato ${memory.correctAnswers} risposte corrette. Il conteggio è salvato solo su questo dispositivo.`;
    }
    if (includesAny("cosa mi insegni", "cosa devo imparare", "il mio obiettivo", "qual e il mio obiettivo", "cosa sto imparando")) {
      return `Il tuo obiettivo è ${localizedLearningGoal(hamsterLanguage)}. Le mie lezioni e risposte sono preparate offline e restano su questi argomenti.`;
    }
    if (includesAny("come stai", "come va", "tutto bene", "come ti senti")) {
      return "Sto benissimo, grazie: ho fatto stretching alle zampette e sono pronto a studiare. E tu, vuoi raccontarmi come va o preferisci una domanda d'italiano?";
    }
    if (includesAny("come ti chiami", "chi sei", "il tuo nome", "presentati")) {
      return "Mi chiamo Hammy. Sono un criceto curioso e il mio lavoro è aiutarti a imparare l'italiano, un'espressione alla volta.";
    }
    if (includesAny("chi ti ha creato", "chi ti ha fatto", "cosa sei", "sei vero", "sei un robot", "sei un programma")) {
      return "Sono Hammy, un criceto digitale: vivo dentro questa app e parlo con risposte preparate offline. Non sono un'IA collegata, ma metto tutto l'entusiasmo che ho!";
    }
    if (includesAny("anime", "manga", "cartoni giapponesi")) {
      return "Certo! Posso aiutarti a parlare di anime in italiano: «personaggio» significa character, «trama» significa plot e «episodio» significa episode. Dimmi che genere ti piace o scrivi una frase breve da chiarire. Le mie risposte sono offline, quindi potrei non conoscere ogni serie e non fornisco copioni completi.";
    }
    if (includesAny("arrivederci", "a dopo", "devo andare", "ciao ciao", "a presto")) {
      return "A presto! Riposati e torna quando vuoi: terrò da parte un semino e una nuova frase per la prossima lezione.";
    }
    if (includesAny("ciao", "salve", "buongiorno", "buonasera")) {
      return `Ciao${memory.name ? ` ${memory.name}` : ""}! Sono Hammy, il tuo compagno di studio. Possiamo chiacchierare, tradurre una parola o fare un quiz: da cosa vuoi cominciare?`;
    }
    if (includesAny("grazie", "gentile", "gentilissimo")) {
      return "Prego! Mi fa piacere studiare con te. Ogni parola imparata è un semino in più nel nostro barattolo dei progressi.";
    }
    if (includesAny("battuta", "barzelletta", "fai ridere", "fammi ridere", "divertent", "scherzo", "qualcosa di divertente")) {
      return getHamsterJoke("it");
    }
    if (includesAny("aiuto", "insegn", "impar", "consiglio", "suggerimento", "come si studia")) {
      return `Volentieri! Hai selezionato il livello ${selectedLevel}. Leggi la frase, prova a tradurla senza fretta e poi confronta la tua risposta: sbagliare fa parte dell'allenamento.`;
    }
    const entry = normalized.split(" ").length <= 5 && !chatStopWords.has(normalized)
      ? findChatDictionaryEntry(message)
      : null;
    if (entry) return getChatTranslationReply(entry);
    return `Ciao! Sono Hammy e ti ascolto volentieri. Possiamo parlare di film, giochi, sport, musica e altri argomenti, tradurre parole e frasi, fare un quiz o raccontare una barzelletta. Prova a scrivere «di cosa parliamo?», «come si dice gatto» oppure «fammi una domanda». Nel frattempo puoi allenarti con le ${lessons.length} frasi del livello ${selectedLevel}.`;
  }

  if (hamsterLanguage === "hi") {
    if (includesAny("तुम बहुत अच्छे", "तुम बहुत प्यारे", "तुम प्यारे हो", "तुम मेरे दोस्त", "मुझे तुम पसंद")) {
      return "अरे, शुक्रिया! तुम्हारी बातों से मेरे कान गुलाबी हो गए। चलो, अब कुछ मज़ेदार सीखते हैं!";
    }
    if (includesAny("क्या कर सकते", "क्या करते हो", "कैसे काम करते", "मेरी मदद कैसे", "क्या सकते हो")) {
      return `मैं फिल्मों, गेम्स, खेल, संगीत, जानवरों, खाने, यात्रा, पढ़ाई और परिवार के बारे में बात कर सकता हूँ, ${allLessons.length} पाठों के शब्द और वाक्यों का अनुवाद कर सकता हूँ, नया शब्द सिखा सकता हूँ, झटपट क्विज़ ले सकता हूँ और चुटकुले सुना सकता हूँ। «किस बारे में बात करें?» या «सवाल पूछो» लिखकर देखो!`;
    }
    if (includesAny("मैं उदास", "मैं दुखी", "मैं थक", "मुझे नींद", "बोर हो", "मन नहीं", "डर लग")) {
      return "मुझे बहुत बुरा लगा सुनकर! चलो, थोड़ा मन हल्का करते हैं: एक चुटकुला सुनना चाहोगे या आसान सा क्विज़ खेलना चाहोगे?";
    }
    if (includesAny("मैं खुश", "बहुत अच्छा लग", "मज़ा आ रहा", "दिन अच्छा")) {
      return "वाह, यह सुनकर मेरे पंजे नाच उठे! इसी खुशी के साथ एक झटपट क्विज़ कर लें?";
    }
    if (includesAny("क्या खाते", "पसंदीदा खाना", "क्या पसंद है खाने")) {
      return "सूरजमुखी के बीज, मूँगफली और कभी-कभी एक कुरकुरी गाजर! लेकिन मेरा सबसे पसंदीदा व्यंजन है—इतालवी का कोई नया वाक्य।";
    }
    if (includesAny("कितने साल", "तुम्हारी उम्र", "कब पैदा")) {
      return "हम्सटर के सालों में मेरी उम्र उतनी ही है जितने मेरे डिब्बे में बीज! मन से मैं जवान हूँ और पंजों से समझदार।";
    }
    if (includesAny("कहाँ रहते", "कहां रहते", "कहाँ रहती", "तुम्हारा घर")) {
      return "मैं होम स्क्रीन के पीछे एक आरामदायक बिल में रहता हूँ, जहाँ बीजों का भंडार और तुम्हारे लिए ढेरों वाक्य तैयार हैं।";
    }
    if (includesAny("इतालवी सीखना", "इतालवी सिखाओ", "इतालवी में बात", "बातचीत करें", "कहाँ से शुरू", "शुरुआत कैसे", "इतालवी कैसे सीखूँ")) {
      return "बिल्कुल! एक आसान वाक्य से शुरू करते हैं: «Come stai?» का मतलब है «तुम कैसे हो?» और जवाब है «Sto bene, grazie!» यानी «मैं ठीक हूँ, धन्यवाद!»। ज़ोर से दोहराओ, फिर «सवाल पूछो» लिखो और अभ्यास करते हैं।";
    }
    if (includesAny("मेरा नाम", "मुझे याद", "मैं कौन", "क्या याद")) {
      return memory.name
        ? `तुम्हारा नाम ${memory.name} है। मुझे यह भी याद है कि तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। मैं चैट के संदेश सेव नहीं करता।`
        : "मुझे अभी तुम्हारा नाम नहीं पता। उसे होम पेज पर सेव कर सकते हो। मैं नाम और पढ़ाई की प्रगति याद रखूँगा, चैट के संदेश नहीं।";
    }
    if (includesAny("मेरी प्रगति", "मैंने क्या किया", "कितने जवाब", "कितने अंक", "मेरा स्कोर")) {
      return memory.name
        ? `${memory.name}, तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। यह गिनती सिर्फ़ इसी डिवाइस पर सेव है।`
        : `तुमने ${memory.correctAnswers} सही जवाब पूरे किए हैं। यह गिनती सिर्फ़ इसी डिवाइस पर सेव है।`;
    }
    if (includesAny("मुझे क्या सिखाओगे", "मुझे क्या सीखना", "मेरा लक्ष्य", "क्या सीख रहा")) {
      return `तुम्हारा लक्ष्य ${localizedLearningGoal(hamsterLanguage)} है। मेरे पाठ और जवाब offline तैयार हैं और इन्हीं विषयों तक सीमित हैं।`;
    }
    if (includesAny("कैसे हो", "कैसा चल रहा", "सब ठीक", "तुम कैसे")) {
      return "मैं बढ़िया हूँ—पंजों की थोड़ी कसरत करके तैयार हूँ! तुम बताओ, तुम्हारा दिन कैसा है? चाहो तो एक इतालवी सवाल भी कर सकते हैं।";
    }
    if (includesAny("नाम क्या", "तुम्हारा नाम", "कौन हो", "तुम कौन")) {
      return "मेरा नाम हैमी है। मैं एक जिज्ञासु हम्सटर हूँ और हर दिन तुम्हें इतालवी की एक नई अभिव्यक्ति सीखने में मदद करता हूँ।";
    }
    if (includesAny("किसने बनाया", "क्या हो तुम", "रोबोट", "असली हो")) {
      return "मैं हैमी हूँ, इसी ऐप के अंदर रहने वाला डिजिटल हम्सटर। मेरे जवाब offline तैयार हैं, मैं इंटरनेट से जुड़ी कोई AI नहीं हूँ—लेकिन मेरा जोश पूरा है!";
    }
    if (includesAny("एनीमे", "ऐनिमे", "मंगा", "anime")) {
      return "बिल्कुल! मैं तुम्हें इतालवी में एनीमे के बारे में बात करने में मदद कर सकता हूँ: «personaggio» का अर्थ character, «trama» का अर्थ कहानी और «episodio» का अर्थ episode है। तुम्हें कौन-सी शैली पसंद है? कोई छोटा वाक्य लिखो, मैं समझाने की कोशिश करूँगा। मेरे जवाब offline हैं, इसलिए मुझे हर series की जानकारी नहीं होती और मैं पूरे scripts नहीं दे सकता।";
    }
    if (includesAny("अलविदा", "फिर मिलेंगे", "जाना है", "चलता हूँ")) {
      return "जल्दी फिर मिलेंगे! आराम करो और जब चाहो लौट आना—मैं अगली इतालवी पंक्ति और एक बीज तैयार रखूँगा।";
    }
    if (includesAny("नमस्ते", "नमस्कार", "हैलो", "सलाम")) {
      return `नमस्ते${memory.name ? ` ${memory.name}` : ""}! मैं हैमी हूँ, तुम्हारा पढ़ाई का साथी। हम बातचीत कर सकते हैं, किसी शब्द का अनुवाद कर सकते हैं या क्विज़ खेल सकते हैं—कहाँ से शुरू करना चाहोगे?`;
    }
    if (includesAny("धन्यवाद", "शुक्रिया", "थैंक")) {
      return "तुम्हारा स्वागत है! तुम्हारे साथ पढ़ना अच्छा लगता है। सीखा हुआ हर नया शब्द हमारी प्रगति के डिब्बे में एक और सूरजमुखी का बीज है।";
    }
    if (includesAny("मज़ाक", "मजाक", "चुटकुला", "हँसाओ", "हंसाओ")) {
      return getHamsterJoke("hi");
    }
    if (includesAny("मदद", "सीख", "सिखा", "सलाह", "कैसे पढ़ूँ")) {
      return `ज़रूर! तुमने ${selectedLevel} स्तर चुना है। वाक्य को ध्यान से पढ़ो, इतालवी में अनुवाद करने की कोशिश करो, और फिर अपना जवाब जाँचो। गलती करना सीखने का हिस्सा है।`;
    }
    const entry = normalized.split(" ").length <= 6 && !chatStopWords.has(normalized)
      ? findChatDictionaryEntry(message)
      : null;
    if (entry) return getChatTranslationReply(entry);
    return `मैं सुन रहा हूँ! हम फिल्मों, गेम्स, खेल, संगीत और अन्य विषयों पर बात कर सकते हैं, «सवाल पूछो» से क्विज़ शुरू कर सकते हैं, «नया शब्द सिखाओ» से शब्द सीख सकते हैं, या «पानी इतालवी में कैसे कहते हैं» जैसा सवाल पूछ सकते हैं। हम मिलकर मज़े से इतालवी सीखेंगे!`;
  }

  const englishIntro = message.match(/^\s*my name is\s+([a-z][a-z\s'-]{1,24})/i);
  if (englishIntro) {
    const introName = englishIntro[1].trim().replace(/\s+/g, " ");
    return `Nice to meet you, ${introName}! I'm Hammy. If you like, save your name on the home page so I can remember it; in the meantime, what would you like to start with?`;
  }
  if (includesAny("i love you", "love you", "you are great", "you re great", "you re cute", "you are cute", "you re the best", "you are the best", "good job", "well done", "you re sweet", "you are sweet")) {
    return "Aww, thank you! You're making my whiskers blush. I love studying with you too—now shall we learn something fun together?";
  }
  if (includesAny("what can you do", "how do you work", "what do you do", "what are you doing", "how can you help", "what are you for")) {
    return `I can chat about films, games, sport, music, animals, food, travel, school and family, translate words and sentences from ${allLessons.length} lessons, teach you a new word, quiz you with quick questions and tell hamster jokes. Try “what can we talk about?” or “quiz me”!`;
  }
  if (includesAny("i am sad", "i m sad", "i feel sad", "i am tired", "i m tired", "i feel bad", "i am bored", "i m bored", "i am worried", "i m worried", "i am sick", "i m sick")) {
    const who = memory.name ? `${memory.name}, I'm sorry` : "I'm sorry";
    return `${who} you're feeling that way. I can cheer you up in two ways: with a hamster joke or with a super-easy quiz. Which one would you like?`;
  }
  if (includesAny("i am happy", "i m happy", "i feel great", "great day", "i am excited", "i m excited", "i feel good")) {
    return "That's wonderful! Your good mood has reached my little paws—they're already dancing. Shall we celebrate with a quick quiz?";
  }
  if (includesAny("what do you eat", "favourite food", "favorite food", "what do you like to eat", "what do you drink")) {
    return "Sunflower seeds, peanuts and the occasional crunchy carrot! But my favourite dish is a freshly learned Italian phrase.";
  }
  if (includesAny("how old are you", "your age", "when were you born")) {
    return "In hamster years I'm exactly... as old as the seeds in my jar! Let's just say I'm young at heart and wise on my paws.";
  }
  if (includesAny("where do you live", "where are you from", "where is your home", "your home")) {
    return "I live in a cosy burrow behind the home screen, with a stash of seeds and lots of phrases ready for you.";
  }
  if (includesAny("teach me italian", "i want to learn italian", "let s speak italian", "lets speak italian", "how do i learn italian", "how do i start", "where do i start", "help me learn italian")) {
    return "Happy to help! Let's begin with an easy phrase: “Come stai?” means “How are you?” and you can answer “Sto bene, grazie!”—“I'm fine, thanks!”. Say it aloud, then type “quiz me” to practise.";
  }
  if (includesAny("good night", "merry christmas", "happy new year", "happy birthday", "happy weekend", "enjoy your meal", "good afternoon")) {
    return "Thank you, same to you! May your day bring you a new word and plenty of little smiles.";
  }
  if (includesAny("my name", "who am i", "remember me", "what do you remember")) {
    return memory.name
      ? `Your name is ${memory.name}. I also remember that you've completed ${memory.correctAnswers} correct answers; I don't save chat messages.`
      : "I don't know your name yet. You can save it on the home page; I'll remember your name and learning progress, not your chat messages.";
  }
  if (includesAny("my progress", "what have i done", "how many answers", "how many points", "how am i doing", "my score")) {
    return memory.name
      ? `${memory.name}, you've completed ${memory.correctAnswers} correct answers. This count is saved only on this device.`
      : `You've completed ${memory.correctAnswers} correct answers. This count is saved only on this device.`;
  }
  if (includesAny("what are you teaching me", "what should i learn", "my goal", "what am i learning")) {
    return `Your goal is ${localizedLearningGoal(hamsterLanguage)}. My lessons and replies are prepared offline and stay within these topics.`;
  }
  if (includesAny("how are you", "how s it going", "how are things", "how do you feel")) {
    return "I'm doing well, thank you. I've stretched my tiny paws and I'm ready to learn. How are you—and would you like to chat or try an Italian question?";
  }
  if (includesAny("your name", "who are you", "what is your name", "introduce yourself")) {
    return "I'm Hammy, a curious little hamster and your Italian-learning companion. I'll help you practise one useful expression at a time.";
  }
  if (includesAny("who made you", "who created you", "are you real", "are you a robot", "are you an ai", "are you a program")) {
    return "I'm Hammy, a digital hamster living inside this app. My replies are prepared offline—I'm not a connected AI, but I bring plenty of enthusiasm!";
  }
  if (includesAny("anime", "manga")) {
    return "Sure! I can help you talk about anime in Italian: «personaggio» means character, «trama» means plot, and «episodio» means episode. Tell me what kind of story you enjoy or type a short phrase you'd like to understand. My replies are offline, so I may not know every series and can't provide full scripts.";
  }
  if (includesAny("goodbye", "bye", "see you", "got to go", "good bye")) {
    return "See you soon! Come back whenever you're ready; I'll have another Italian phrase and a sunflower seed waiting for you.";
  }
  if (includesAny("hello", "hey", "good morning", "good evening") || /\bhi\b/.test(normalized)) {
    return `Hello${memory.name ? ` ${memory.name}` : ""}! I'm Hammy, your study buddy. We can chat, translate a word or play a quiz: what would you like to start with?`;
  }
  if (includesAny("thank", "thanks", "you re kind", "so kind")) {
    return "You're welcome! I enjoy learning with you. Every new word is another sunflower seed in our little progress jar.";
  }
  if (includesAny("joke", "funny", "make me laugh", "tell me a joke", "cheer me up")) {
    return getHamsterJoke("en");
  }
  if (includesAny("help", "teach", "learn", "advice", "tip", "how do i study")) {
    return `Of course. You've selected the ${selectedLevel} level. Read the prompt, try translating it, then check your answer. Making mistakes is a normal part of learning.`;
  }
  const entry = normalized.split(" ").length <= 5 && !chatStopWords.has(normalized)
    ? findChatDictionaryEntry(message)
    : null;
  if (entry) return getChatTranslationReply(entry);
  return `I'm all ears! We can talk about films, games, sport, music and more, translate words and phrases, play a quiz or share a hamster joke. Try “what can we talk about?”, “how do you say gatto” or “quiz me”. You can also practise with ${lessons.length} phrases at the ${selectedLevel} level.`;
}

function addChatMessage(text, role) {
  const message = document.createElement("div");
  message.className = `chat-line ${role}`;
  const content = document.createElement("span");
  content.className = "chat-text";
  content.textContent = text;
  content.lang = getHamsterLocale();
  message.appendChild(content);
  if (role === "hamster") {
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "chat-listen";
    listen.setAttribute("aria-label", "Ascolta Hammy");
    listen.title = "Ascolta";
    listen.textContent = "🔊";
    listen.addEventListener("click", () => {
      speak(text, getHamsterLocale());
    });
    message.appendChild(listen);
  }
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeChatTypingIndicator() {
  chatMessages.querySelector("#chatTypingIndicator")?.remove();
}

function showChatTypingIndicator() {
  removeChatTypingIndicator();
  const typing = document.createElement("div");
  typing.className = "chat-line hamster typing";
  typing.id = "chatTypingIndicator";
  typing.setAttribute("role", "status");
  typing.setAttribute("aria-label", "Hammy sta scrivendo…");
  typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getChatSuggestions() {
  const pack = getHamsterPack();
  if (chatQuiz) {
    if (pack) return [pack.strings.suggestionHint, pack.strings.suggestionSkip, pack.strings.suggestionCancel];
    return hamsterLanguage === "hi"
      ? ["संकेत", "अगला सवाल", "रद्द करो"]
      : hamsterLanguage === "en"
        ? ["Hint", "Skip", "Cancel quiz"]
        : ["Indizio", "Passa", "Annulla quiz"];
  }
  if (chatTopicsOpen) {
    const topics = chatTopics.map(getChatTopicLabel);
    return [...topics, getChatTopicBackLabel()];
  }
  if (pack) return [pack.strings.suggestionTopics, pack.strings.suggestionQuiz, pack.strings.suggestionWord, pack.strings.suggestionJoke];
  if (hamsterLanguage === "hi") return ["किस बारे में बात करें?", "सवाल पूछो", "नया शब्द सिखाओ", "एक चुटकुला"];
  if (hamsterLanguage === "en") return ["What can we talk about?", "Quiz me", "Teach me a word", "Tell me a joke"];
  return ["Di cosa parliamo?", "Fammi una domanda", "Insegnami una parola", "Una barzelletta"];
}

function updateChatModeLabel() {
  if (!chatModeLabel) return;
  const providerNames = { openai: "OpenAI", gemini: "Gemini", custom: "endpoint personale" };
  const endpointReady = chatEndpointInput.value.trim().length > 0;
  const pack = getHamsterPack();
  let text;
  if (memory.chatProvider === "offline") {
    text = pack
      ? pack.strings.statusOffline
      : hamsterLanguage === "hi"
        ? "Offline · तैयार जवाब"
        : hamsterLanguage === "en"
          ? "Offline · ready replies"
          : "Offline · risposte pronte";
  } else if (!endpointReady) {
    text = pack
      ? pack.strings.statusBackendMissing
      : hamsterLanguage === "hi"
        ? "Offline · AI बैकएंड नहीं जुड़ा"
        : hamsterLanguage === "en"
          ? "Offline · AI backend not set"
          : "Offline · backend IA non impostato";
  } else {
    const onlineLabel = pack
      ? pack.strings.statusAiOnline
      : hamsterLanguage === "hi" ? "AI ऑनलाइन" : hamsterLanguage === "en" ? "AI online" : "IA online";
    text = `${onlineLabel} · ${providerNames[memory.chatProvider] || memory.chatProvider}`;
  }
  chatModeLabel.textContent = text;
}

function renderChatSuggestions() {
  if (!chatSuggestions) return;
  chatSuggestions.replaceChildren();
  const pack = getHamsterPack();
  const labels = getChatSuggestions();
  const backLabel = getChatTopicBackLabel();
  const commands = chatQuiz
    ? ["hint", "skip", "cancel quiz"]
    : chatTopicsOpen
      ? chatTopics.map(topic => `topic:${topic.id}`)
      : ["what can we talk about?", "quiz me", "teach me a word", "tell me a joke"];
  labels.forEach((label, index) => {
    const isBack = chatTopicsOpen && label === backLabel;
    const isTopic = chatTopicsOpen && !isBack;
    const command = isBack ? label : (commands[index] || label);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chat-suggestion${isTopic ? " topic" : ""}${isBack ? " back" : ""}`;
    button.textContent = label;
    button.dataset.command = command;
    button.disabled = chatSending;
    button.addEventListener("click", () => {
      if (isBack) {
        chatTopicsOpen = false;
        renderChatSuggestions();
        chatInput.focus();
        return;
      }
      sendChatMessage(label, command);
    });
    chatSuggestions.appendChild(button);
  });
  if (chatQuiz) {
    chatInput.placeholder = pack
      ? pack.strings.placeholderAnswer
      : hamsterLanguage === "hi"
        ? "जवाब यहाँ लिखो…"
        : hamsterLanguage === "en"
          ? "Type your answer…"
          : "Scrivi la risposta…";
  } else {
    chatInput.placeholder = pack
      ? pack.strings.placeholderChat
      : hamsterLanguage === "hi"
        ? "हैमी को संदेश लिखो…"
        : hamsterLanguage === "en"
          ? "Write to Hammy…"
          : "Scrivi a Hammy…";
  }
}

function setChatBusy(isBusy) {
  chatSending = isBusy;
  chatForm.querySelector(".chat-send").disabled = isBusy;
  chatMicButton.disabled = isBusy;
  chatInput.disabled = isBusy;
  chatSuggestions?.querySelectorAll("button").forEach(button => {
    button.disabled = isBusy;
  });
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

function appendHamsterReply(reply) {
  removeChatTypingIndicator();
  addChatMessage(reply, "hamster");
  chatHistory.push({ role: "assistant", content: reply });
  chatHistory = chatHistory.slice(-12);
  renderChatSuggestions();
  speak(reply, getHamsterLocale());
}

async function sendChatMessage(rawMessage, command) {
  const message = String(rawMessage || "").trim();
  if (!message || chatSending) return;
  const logicMessage = typeof command === "string" && command.trim() ? command.trim() : message;
  const pack = getHamsterPack();
  addChatMessage(message, "user");
  chatInput.value = "";
  chatHistory.push({ role: "user", content: message });
  chatHistory = chatHistory.slice(-12);
  const endpoint = chatEndpointInput.value.trim();
  const wantsOnline = memory.chatProvider !== "offline" && Boolean(endpoint);
  if (wantsOnline) {
    chatTopicsOpen = false;
    chatQuiz = null;
  }

  setChatBusy(true);
  showChatTypingIndicator();

  if (!wantsOnline) {
    let notice = "";
    if (memory.chatProvider !== "offline" && !endpoint) {
      notice = pack
        ? pack.strings.noticeMissingUrl
        : hamsterLanguage === "hi"
          ? "AI बैकएंड का URL सेट नहीं है: अभी offline जवाब दे रहा हूँ।"
          : hamsterLanguage === "en"
            ? "The AI backend URL is missing: replying offline for now."
            : "Manca l'URL del backend IA: ti rispondo in modalità offline.";
    }
    let reply;
    try {
      await new Promise(resolve => setTimeout(resolve, 420));
      reply = getOfflineChatReply(logicMessage);
    } catch (error) {
      console.error("La risposta offline di Hammy non è riuscita:", error);
      reply = pack
        ? pack.strings.noticeFailure
        : hamsterLanguage === "hi"
          ? "क्षमा करो, अभी मैं जवाब नहीं ढूँढ पाया। कोई दूसरा सवाल पूछो या कोई सुझाव चुनो।"
          : hamsterLanguage === "en"
            ? "Sorry, I couldn't find a reply just now. Try another question or pick a suggestion."
            : "Scusa, ora non trovo una risposta. Prova un'altra domanda o scegli un suggerimento.";
    } finally {
      removeChatTypingIndicator();
      setChatBusy(false);
    }
    appendHamsterReply(reply);
    if (notice) chatStatus.textContent = notice;
    return;
  }

  chatStatus.textContent = pack
    ? pack.strings.statusThinking
    : hamsterLanguage === "hi"
      ? "हैमी सोच रहा है…"
      : hamsterLanguage === "en"
        ? "Hammy is thinking…"
        : "Hammy sta pensando…";
  try {
    const reply = await requestOnlineChatReply();
    chatStatus.textContent = "";
    setChatBusy(false);
    appendHamsterReply(reply);
  } catch (error) {
    console.error("La risposta online di Hammy non è riuscita:", error);
    const fallback = getOfflineChatReply(logicMessage);
    const reason = error instanceof Error ? error.message : "Non riesco a raggiungere il backend IA.";
    removeChatTypingIndicator();
    setChatBusy(false);
    appendHamsterReply(fallback);
    chatStatus.textContent = reason + (pack
      ? ` ${pack.strings.noticeOfflineFallback}`
      : hamsterLanguage === "hi"
        ? " अभी offline जवाब दे रहा हूँ।"
        : hamsterLanguage === "en"
          ? " Replying offline for now."
          : " Ti rispondo in modalità offline.");
  }
}

function openChat(shouldFocusInput = true) {
  if (chatMessages.childElementCount === 0) {
    const welcome = {
      it: `Ciao${memory.name ? ` ${memory.name}` : ""}! Sono Hammy 🐹. Possiamo chiacchierare di film, giochi, sport, musica e tanto altro, tradurre parole o fare un quiz: scegli un suggerimento qui sotto oppure scrivimi!`,
      hi: `नमस्ते${memory.name ? ` ${memory.name}` : ""}! मैं हैमी हूँ 🐹। हम फिल्मों, गेम्स, खेल, संगीत और बहुत कुछ पर बात कर सकते हैं, शब्दों का अनुवाद कर सकते हैं या क्विज़ खेल सकते हैं—नीचे कोई सुझाव चुनो या सीधे लिखो!`,
      en: `Hello${memory.name ? ` ${memory.name}` : ""}! I'm Hammy 🐹. We can chat about films, games, sport, music and more, translate words or play a quiz: pick a suggestion below or just write to me!`
    };
    const pack = getHamsterPack();
    const welcomeMessage = pack
      ? getHamsterString("welcome", "", memory.name ? ` ${memory.name}` : "")
      : (welcome[hamsterLanguage] || welcome.en);
    addChatMessage(welcomeMessage, "hamster");
  }
  updateChatModeLabel();
  renderChatSuggestions();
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

const chapterQuestionCache = new Map();

function chapterSourceLanguage() {
  return memory.lessonLanguage === "hi" ? "hi" : "en";
}

function getChapterGroupVocabulary(level, category) {
  const seen = new Set();
  const words = [];
  getChapterGroup(level, category).forEach(chapter => {
    (chapter.vocabulary || []).forEach(word => {
      if (!word || seen.has(word.italian)) return;
      seen.add(word.italian);
      words.push(word);
    });
  });
  return words;
}

function pickChapterDistractors(pool, correct, count = 3) {
  const picked = [];
  const used = new Set([correct]);
  shuffleAnswers(pool).forEach(item => {
    if (picked.length >= count || used.has(item)) return;
    used.add(item);
    picked.push(item);
  });
  return picked;
}

function buildChapterQuestions(chapter) {
  const sourceLang = chapterSourceLanguage();
  const cacheKey = `${chapter.id}|${sourceLang}`;
  if (chapterQuestionCache.has(cacheKey)) return chapterQuestionCache.get(cacheKey);
  const sourceKey = sourceLang === "hi" ? "hindi" : "english";
  const sourceLabel = sourceLang === "hi" ? "hindi" : "inglese";
  const sentencePool = [...new Set(getChapterGroup(chapter.level, chapter.category)
    .flatMap(item => item.italian || []))];
  const wordPool = getChapterGroupVocabulary(chapter.level, chapter.category)
    .map(word => word.italian);
  const questions = [];

  (chapter.italian || []).forEach((italian, sentenceIndex) => {
    const source = (chapter[sourceKey] || [])[sentenceIndex] ||
      (chapter.english || [])[sentenceIndex] || italian;
    questions.push({
      level: chapter.level,
      topic: "capitolo",
      chapterId: chapter.id,
      lang: sourceLang,
      kind: "frase",
      hint: `Scegli la traduzione italiana della frase in ${sourceLabel}`,
      prompt: source,
      correct: italian,
      translation: italian,
      answers: shuffleAnswers([italian, ...pickChapterDistractors(sentencePool, italian)])
    });
  });

  (chapter.vocabulary || []).forEach(word => {
    questions.push({
      level: chapter.level,
      topic: "capitolo",
      chapterId: chapter.id,
      lang: sourceLang,
      kind: "parola",
      hint: "Scegli la parola italiana",
      prompt: word[sourceKey] || word.english || word.italian,
      correct: word.italian,
      translation: word.italian,
      answers: shuffleAnswers([word.italian, ...pickChapterDistractors(wordPool, word.italian)])
    });
  });

  chapterQuestionCache.set(cacheKey, questions);
  return questions;
}

function buildChapterHtml(chapter) {
  const categoryLabel = chapterCategoryLabels[chapter.category] || chapter.category;
  const sentenceRows = (chapter.italian || []).map((italian, sentenceIndex) => `
      <tr>
        <td>${escapeHtml(italian)}</td>
        <td lang="en">${escapeHtml((chapter.english || [])[sentenceIndex] || "")}</td>
        <td lang="hi">${escapeHtml((chapter.hindi || [])[sentenceIndex] || "")}</td>
      </tr>`).join("");
  const vocabularyRows = (chapter.vocabulary || []).map(word => `
      <tr>
        <td>${escapeHtml(word.italian)}</td>
        <td lang="en">${escapeHtml(word.english || "")}</td>
        <td lang="hi">${escapeHtml(word.hindi || "")}</td>
      </tr>`).join("");

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(chapter.title)} · Capitolo ${chapter.number} · Hamster Italiano</title>
  <style>
    :root{font-family:system-ui,sans-serif;color:#302820;background:#fff8ed}
    body{max-width:760px;margin:0 auto;padding:24px;line-height:1.7}
    h1{color:#805a37}h2{margin-top:2rem;color:#805a37}
    .chapter-meta{color:#9a7549;font-weight:700}
    section{padding:16px;margin:16px 0;background:#fff;border-radius:16px}
    table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #eadbbd;text-align:left;vertical-align:top}
    @media(max-width:480px){body{padding:16px}th,td{padding:6px;font-size:14px}}
  </style>
</head>
<body>
  <main>
    <h1>Capitolo ${chapter.number} · ${escapeHtml(chapter.title)}</h1>
    <p class="chapter-meta">${escapeHtml(chapter.level)} · ${escapeHtml(categoryLabel)} · Hamster Italiano</p>
    <section>
      <h2>Italiano facile · English · हिंदी</h2>
      <table>
        <thead><tr><th>Italiano</th><th lang="en">English</th><th lang="hi">हिन्दी</th></tr></thead>
        <tbody>${sentenceRows}</tbody>
      </table>
    </section>
    <section>
      <h2>Parole utili · Useful words · उपयोगी शब्द</h2>
      <table>
        <thead><tr><th>Italiano</th><th lang="en">English</th><th lang="hi">हिन्दी</th></tr></thead>
        <tbody>${vocabularyRows}</tbody>
      </table>
    </section>
  </main>
</body>
</html>`;
}

function downloadHtmlFile(filename, html, statusNode) {
  const file = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  if (statusNode) {
    statusNode.textContent = "Download avviato. Su iPhone, se si apre un'anteprima, usa Condividi > Salva su File.";
  }
}

function getSelectedChapterFromPicker() {
  return chapterSelect ? chapterById.get(chapterSelect.value) || null : null;
}

function updateChapterPickerStatus() {
  if (!chapterStatus) return;
  const group = getChapterGroup(memory.chapterLevel, memory.chapterCategory);
  if (!group.length) {
    chapterStatus.textContent = "Nessun capitolo disponibile per questa scelta.";
    return;
  }
  const completed = new Set(memory.completedChapters || []);
  const done = group.filter(chapter => completed.has(chapter.id)).length;
  const selected = getSelectedChapterFromPicker();
  const categoryLabel = chapterCategoryLabels[memory.chapterCategory] || memory.chapterCategory;
  chapterStatus.textContent = selected
    ? `Capitolo n. ${selected.number} · ${memory.chapterLevel} ${categoryLabel} · completati ${done}/${group.length}`
    : `Capitoli ${memory.chapterLevel} ${categoryLabel} · completati ${done}/${group.length}`;
}

function fillChapterCategorySelect(select) {
  if (!select) return;
  const previous = select.value;
  select.replaceChildren();
  chapterCategories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.label;
    select.appendChild(option);
  });
  if (chapterCategoryIds.includes(previous)) select.value = previous;
}

function renderChapterLibrary() {
  if (!chapterList) return;
  const group = getChapterGroup(memory.chapterLevel, memory.chapterCategory);
  const completed = new Set(memory.completedChapters || []);
  const categoryLabel = chapterCategoryLabels[memory.chapterCategory] || memory.chapterCategory;
  chapterList.replaceChildren();
  if (chapterListMeta) {
    const done = group.filter(chapter => completed.has(chapter.id)).length;
    chapterListMeta.textContent = `${group.length} capitoli · ${memory.chapterLevel} ${categoryLabel} · completati ${done}`;
  }
  group.forEach(chapter => {
    const card = document.createElement("article");
    card.className = "chapter-card";
    card.dataset.chapterId = chapter.id;
    const title = document.createElement("h4");
    title.textContent = `${chapter.number}. ${chapter.title}${completed.has(chapter.id) ? " ✓" : ""}`;
    const description = document.createElement("p");
    description.textContent = `${chapter.level} · ${categoryLabel} · ${chapter.italian.length} frasi + ${chapter.vocabulary.length} parole`;
    const actions = document.createElement("div");
    actions.className = "chapter-card-actions";
    const train = document.createElement("button");
    train.type = "button";
    train.className = "chapter-train";
    train.textContent = completed.has(chapter.id) ? "Riallena" : "Allenati";
    train.addEventListener("click", () => startChapterLesson(chapter));
    const download = document.createElement("button");
    download.type = "button";
    download.textContent = "Scarica HTML";
    download.addEventListener("click", () => {
      downloadHtmlFile(
        `capitolo-${String(chapter.number).padStart(4, "0")}.html`,
        buildChapterHtml(chapter),
        booksStatus
      );
    });
    actions.append(train, download);
    card.append(title, description, actions);
    chapterList.appendChild(card);
  });
}

function syncChapterPickerControls() {
  fillChapterCategorySelect(chapterCategorySelect);
  fillChapterCategorySelect(libraryChapterCategory);
  if (!chapterLevels.includes(memory.chapterLevel)) memory.chapterLevel = "A1";
  if (!chapterCategoryIds.includes(memory.chapterCategory)) memory.chapterCategory = "film";
  if (chapterLevelSelect) chapterLevelSelect.value = memory.chapterLevel;
  if (chapterCategorySelect) chapterCategorySelect.value = memory.chapterCategory;
  if (lessonLevelSelect) lessonLevelSelect.value = memory.level;
  if (libraryChapterLevel) libraryChapterLevel.value = memory.chapterLevel;
  if (libraryChapterCategory) libraryChapterCategory.value = memory.chapterCategory;
  const group = getChapterGroup(memory.chapterLevel, memory.chapterCategory);
  if (chapterSelect) {
    const previous = chapterSelect.value;
    chapterSelect.replaceChildren();
    group.forEach(chapter => {
      const option = document.createElement("option");
      option.value = chapter.id;
      option.textContent = `${chapter.number}. ${chapter.title}`;
      chapterSelect.appendChild(option);
    });
    chapterSelect.value = group.some(chapter => chapter.id === previous)
      ? previous
      : (group[0]?.id || "");
  }
  renderPersonalizeSummary();
  updateChapterPickerStatus();
  renderChapterLibrary();
}

const errorPanelLabels = {
  it: {
    title: "Errori da ripassare",
    translation: "traduzione",
    yourAnswer: "la tua risposta",
    more: count => `…e altri ${count} errori precedenti`
  },
  hi: {
    title: "दोहराने के लिए गलतियाँ",
    translation: "इतालवी अनुवाद",
    yourAnswer: "आपका जवाब",
    more: count => `…और ${count} पुरानी गलतियाँ`
  },
  en: {
    title: "Mistakes to review",
    translation: "Italian translation",
    yourAnswer: "your answer",
    more: count => `…and ${count} earlier mistakes`
  }
};

function getErrorPanelLabels() {
  const pack = getHamsterPack();
  if (pack) {
    return {
      title: pack.strings.errorTitle,
      translation: pack.strings.errorTranslation,
      yourAnswer: pack.strings.errorYourAnswer,
      more: count => formatHamsterTemplate(pack.strings.errorMore, count)
    };
  }
  return errorPanelLabels[hamsterLanguage] || errorPanelLabels.it;
}

function setSpeechBubble(message, isLong = false) {
  speechBubble.textContent = message;
  if (stage) stage.classList.toggle("bubble-long", Boolean(isLong));
}

function hideErrorPanel() {
  if (!errorPanel) return;
  errorPanel.hidden = true;
  errorPanel.replaceChildren();
}

function renderErrorPanel(restartNotice = "") {
  if (!errorPanel) return;
  if (!memory.showErrors || !lessonMistakes.length) {
    hideErrorPanel();
    return;
  }
  const labels = getErrorPanelLabels();
  errorPanel.replaceChildren();
  const title = document.createElement("p");
  title.className = "error-panel-title";
  title.textContent = labels.title;
  const list = document.createElement("ul");
  const visible = lessonMistakes.slice(-6);
  const older = lessonMistakes.length - visible.length;
  if (older > 0) {
    const item = document.createElement("li");
    item.textContent = labels.more(older);
    list.appendChild(item);
  }
  visible.forEach(mistake => {
    const item = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = `«${mistake.correctAnswer}»`;
    item.append(
      `«${mistake.prompt}» → `,
      strong,
      ` (${labels.translation}) · ${labels.yourAnswer}: «${mistake.yourAnswer}» ✗`
    );
    list.appendChild(item);
  });
  errorPanel.append(title, list);
  if (restartNotice) {
    const notice = document.createElement("p");
    notice.className = "error-panel-restart";
    notice.textContent = restartNotice;
    errorPanel.appendChild(notice);
  }
  errorPanel.hidden = false;
}

function chapterRestartText(count) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("restart", "", count);
  if (hamsterLanguage === "hi") {
    return `आपने ${count} गलतियाँ कीं—5 से ज़्यादा! अध्याय शुरुआत से फिर शुरू होता है।`;
  }
  if (hamsterLanguage === "en") {
    return `You made ${count} mistakes—more than 5! The chapter starts over from the beginning.`;
  }
  return `Hai fatto ${count} errori: più di 5! Il capitolo ricomincia da capo.`;
}

function mistakeExplanation(lesson, wrongAnswer) {
  const pack = getHamsterPack();
  if (pack) return getHamsterString("mistake", "", wrongAnswer, lesson.prompt, lesson.correct);
  if (hamsterLanguage === "hi") {
    return `आपने गलती की: आपने «${wrongAnswer}» चुना, लेकिन «${lesson.prompt}» का इतालवी अनुवाद «${lesson.correct}» है। सही जवाब «${lesson.correct}» है।`;
  }
  if (hamsterLanguage === "en") {
    return `You made a mistake: you chose "${wrongAnswer}", but "${lesson.prompt}" in Italian is "${lesson.correct}". The correct answer is "${lesson.correct}".`;
  }
  return `Hai sbagliato: hai scelto «${wrongAnswer}», ma «${lesson.prompt}» in italiano si dice «${lesson.correct}». La risposta esatta è «${lesson.correct}».`;
}

function startChapterLesson(chapter) {
  if (!chapter) return;
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  activeCourse = null;
  activeChapter = chapter;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  locked = false;
  lessonMistakes = [];
  index = 0;
  const questions = buildChapterQuestions(chapter);
  lessons = questions.map((question, questionIndex) => ({
    ...question,
    unitType: "chapter",
    unitIndex: 0,
    unitCount: 1,
    unitQuestionIndex: questionIndex,
    unitQuestionCount: questions.length
  }));
  hideErrorPanel();
  if (booksDialog.open) booksDialog.close();
  homeScreen.hidden = true;
  lessonScreen.hidden = false;
  renderLesson();
  applyHamsterColor(hamsterColorSelect.value);
  roamHamster();
}

function finishChapter() {
  lessonTimeout = undefined;
  const chapter = activeChapter;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  locked = false;
  lessonMistakes = [];
  hideErrorPanel();
  index = 0;
  renderMemory();
  syncChapterPickerControls();
  if (chapter && chapterStatus) {
    chapterStatus.textContent = `🎉 Capitolo ${chapter.number} «${chapter.title}» completato! Complimenti!`;
  }
  lessonScreen.hidden = true;
  homeScreen.hidden = false;
  roamHamster();
}

function finishCourse() {
  lessonTimeout = undefined;
  const code = activeCourse;
  const config = code ? courseLevels[code] : null;
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  locked = false;
  hideErrorPanel();
  index = 0;
  renderMemory();
  syncChapterPickerControls();
  if (code && courseStatus) {
    courseStatus.textContent = `🎉 Corso ${code}${config ? ` ${config.name}` : ""} completato! Hai finito lezioni e capitoli.`;
  }
  lessonScreen.hidden = true;
  homeScreen.hidden = false;
  roamHamster();
}

function clearGameTimers() {
  clearInterval(gameInterval);
  clearTimeout(gameTimeout);
  gameInterval = undefined;
  gameTimeout = undefined;
}

const GAME_NUDGE_INTERVAL = 10 * 60 * 1000;
let gameNudgeTimer;
const gameNudge = document.querySelector("#gameNudge");
const gameNudgeTitle = document.querySelector("#gameNudgeTitle");
const gameNudgeText = document.querySelector("#gameNudgeText");
const gameNudgePlay = document.querySelector("#gameNudgePlay");
const gameNudgeLater = document.querySelector("#gameNudgeLater");
const gameNudgeClose = document.querySelector("#gameNudgeClose");

function getGameNudgeCopy() {
  const pack = getHamsterPack();
  if (pack) {
    return {
      title: pack.strings.gameNudgeTitle,
      text: pack.strings.gameNudgeText,
      play: pack.strings.gameNudgePlay,
      later: pack.strings.gameNudgeLater
    };
  }
  return {
    title: "Hammy ha un'idea!",
    text: "Che ne dici di un mini-gioco veloce? Due minuti per allenare le parole divertendoti!",
    play: "Gioca ora",
    later: "Più tardi"
  };
}

function hideGameNudge() {
  if (gameNudge) gameNudge.hidden = true;
}

function showGameNudge() {
  if (!gameNudge || gameDialog.open || onboardingDialog.open || chatDialog.open || booksDialog.open || document.hidden) {
    return false;
  }
  const copy = getGameNudgeCopy();
  if (gameNudgeTitle) gameNudgeTitle.textContent = copy.title;
  if (gameNudgeText) gameNudgeText.textContent = copy.text;
  if (gameNudgePlay) gameNudgePlay.textContent = copy.play;
  if (gameNudgeLater) gameNudgeLater.textContent = copy.later;
  gameNudge.hidden = false;
  if (homeScreen && !homeScreen.hidden) {
    const message = `${copy.title} ${copy.text}`;
    setSpeechBubble(message, true);
    speak(message, getHamsterLocale());
  }
  return true;
}

function scheduleGameNudge(delay = GAME_NUDGE_INTERVAL) {
  clearTimeout(gameNudgeTimer);
  gameNudgeTimer = setTimeout(() => {
    if (document.hidden || gameDialog.open || onboardingDialog.open || chatDialog.open || booksDialog.open) {
      scheduleGameNudge(60 * 1000);
      return;
    }
    if (showGameNudge()) {
      scheduleGameNudge(GAME_NUDGE_INTERVAL);
    } else {
      scheduleGameNudge(60 * 1000);
    }
  }, delay);
}

function openGameMenu() {
  clearGameTimers();
  hideGameNudge();
  scheduleGameNudge();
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
  const quizPool = lessons.length ? lessons : allLessons;
  const lesson = quizPool[Math.floor(Math.random() * quizPool.length)];
  if (!lesson) return;
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  const hint = document.createElement("p");
  hint.className = "prompt-hint";
  hint.textContent = lesson.hint;
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.append(status, hint, prompt, answers);

  shuffleAnswers(lesson.answers).forEach(answer => {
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

function getItalianLessonLanguageName(code) {
  if (code === "en") return "inglese";
  if (code === "hi") return "hindi";
  return lessonLanguages.find(language => language.code === code)?.name || code;
}

function playListeningPrompt(lesson) {
  if (!soundEnabled || !hasSpeechSupport()) {
    const prompt = gameContent.querySelector(".game-prompt");
    if (prompt) prompt.hidden = false;
    return;
  }
  const lessonLocale = lessonLanguages.find(language => language.code === lesson.lang)?.locale || "en-US";
  speak(lesson.prompt, lessonLocale, { rate: 0.85, pitch: 1 });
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
  hint.textContent = `Ascolta in ${getItalianLessonLanguageName(lesson.lang)} e scegli in italiano`;
  const prompt = document.createElement("div");
  prompt.className = "game-prompt";
  prompt.textContent = lesson.prompt;
  prompt.lang = lesson.lang;
  prompt.hidden = soundEnabled && hasSpeechSupport();
  const replay = makeButton("🔊 Riascolta", "game-secondary-button listen-button", () => playListeningPrompt(lesson));
  const answers = document.createElement("div");
  answers.className = "game-answers";
  gameContent.replaceChildren(status, hint, prompt, replay, answers);

  shuffleAnswers(lesson.answers).forEach(answer => {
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
  stopSpeech();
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
  const memoryPool = (lessons.length ? lessons : allLessons).filter(lesson =>
    lesson && typeof lesson.prompt === "string" && lesson.prompt.trim() &&
    typeof lesson.correct === "string" && lesson.correct.trim() &&
    lesson.prompt.trim() !== lesson.correct.trim()
  );
  const usedAnswers = new Set();
  const sourceLessons = [];
  shuffleAnswers(memoryPool).forEach(lesson => {
    if (sourceLessons.length >= 4) return;
    if (usedAnswers.has(lesson.correct)) return;
    usedAnswers.add(lesson.correct);
    sourceLessons.push(lesson);
  });
  const totalPairs = sourceLessons.length;
  if (!totalPairs) {
    const empty = document.createElement("p");
    empty.className = "game-status";
    empty.textContent = "Non ci sono parole disponibili per la memory in questo momento.";
    gameContent.replaceChildren(empty, makeButton("Altri giochi", "game-secondary-button", openGameMenu));
    return;
  }
  const cards = sourceLessons.flatMap((lesson, index) => [
    { text: lesson.prompt, lang: lesson.lang, matchId: index },
    { text: lesson.correct, lang: "it", matchId: index }
  ]);
  cards.sort(() => Math.random() - 0.5);

  const status = document.createElement("p");
  status.className = "game-status";
  status.textContent = "Abbina ogni parola alla sua traduzione italiana.";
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
gameNudgePlay?.addEventListener("click", () => {
  hideGameNudge();
  openGameMenu();
});
const postponeGameNudge = () => {
  hideGameNudge();
  scheduleGameNudge(GAME_NUDGE_INTERVAL);
};
gameNudgeLater?.addEventListener("click", postponeGameNudge);
gameNudgeClose?.addEventListener("click", postponeGameNudge);
document.querySelector("#homeBooksButton").addEventListener("click", () => {
  syncChapterPickerControls();
  booksDialog.showModal();
});
document.querySelector("#closeBooksButton").addEventListener("click", () => booksDialog.close());
renderBookCatalog();
syncChapterPickerControls();

chapterLevelSelect?.addEventListener("change", () => {
  const chapterLevel = chapterLevelSelect.value;
  applyLevelSelection(getLessonLevelForChapterLevel(chapterLevel), chapterLevel);
});
chapterCategorySelect?.addEventListener("change", () => {
  memory.chapterCategory = normalizeLearningGoal(chapterCategorySelect.value);
  memory.goal = memory.chapterCategory;
  saveLocalMemory();
  renderMemory();
  syncChapterPickerControls();
});
chapterSelect?.addEventListener("change", updateChapterPickerStatus);
startChapterButton?.addEventListener("click", () => {
  const chapter = getSelectedChapterFromPicker();
  if (!chapter) {
    chapterStatus.textContent = "Scegli un capitolo dall'elenco.";
    return;
  }
  startChapterLesson(chapter);
});
browseChaptersButton?.addEventListener("click", () => {
  syncChapterPickerControls();
  booksDialog.showModal();
});
libraryChapterLevel?.addEventListener("change", () => {
  const chapterLevel = libraryChapterLevel.value;
  applyLevelSelection(getLessonLevelForChapterLevel(chapterLevel), chapterLevel);
});
libraryChapterCategory?.addEventListener("change", () => {
  memory.chapterCategory = normalizeLearningGoal(libraryChapterCategory.value);
  memory.goal = memory.chapterCategory;
  saveLocalMemory();
  renderMemory();
  syncChapterPickerControls();
});
document.querySelector("#chatButton").addEventListener("click", openChat);
document.querySelector("#homeChatButton").addEventListener("click", openChat);
document.querySelector("#closeChatButton").addEventListener("click", () => chatDialog.close());
chatProviderSelect.addEventListener("change", () => {
  memory.chatProvider = chatProviderSelect.value;
  chatQuiz = null;
  chatTopicsOpen = false;
  saveLocalMemory();
  refreshLessonLanguageStatus();
  updateChatModeLabel();
  refreshHomeChatHint();
  if (chatDialog.open) renderChatSuggestions();
});
chatEndpointInput.addEventListener("change", () => {
  memory.chatEndpoint = chatEndpointInput.value.trim().slice(0, 500);
  chatEndpointInput.value = memory.chatEndpoint;
  saveLocalMemory();
  refreshLessonLanguageStatus();
  updateChatModeLabel();
  refreshHomeChatHint();
});
refreshLessonLanguageStatus();
chatDialog.addEventListener("close", () => {
  activeChatRecognition?.abort();
  activeChatRecognition = undefined;
  chatMicButton.classList.remove("listening");
  chatStatus.textContent = "";
  chatTopicsOpen = false;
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
  recognition.lang = getHamsterLocale();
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
gameDialog.addEventListener("close", () => {
  clearGameTimers();
  hideGameNudge();
  scheduleGameNudge();
});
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
  locked = false;
  chapterRestartPending = false;
  chapterMistakes = 0;
  lessonMistakes = [];
  hideErrorPanel();
  renderLesson();
});

document.querySelector("#soundButton").addEventListener("click", event => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
  if (!soundEnabled) stopSpeech();
});

renderMemory();
applyHamsterColor(hamsterColorSelect.value);
renderLesson();
if (memory.onboardingComplete) scheduleGameNudge();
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
    const eatingMessage = getHamsterDialogue(hamsterLanguage).eatingMessage;
    setSpeechBubble(eatingMessage);
    hamsterPlayTimeout = setTimeout(() => hamster.classList.remove("eating"), 1800);
    setTimeout(() => {
      const knownEatingMessages = [
        eatingMessage,
        ...hamsterCoreLanguages.map(code => hamsterDialogues[code].eatingMessage)
      ];
      if (knownEatingMessages.includes(speechBubble.textContent)) {
        setSpeechBubble(getHamsterDialogue(hamsterLanguage).readyMessage);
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
