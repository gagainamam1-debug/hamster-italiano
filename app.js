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

const chapterLevels = ["A1", "A2", "B1"];
const chapterCategories = [
  { id: "film", label: "Film e serie" },
  { id: "giochi", label: "Giochi" },
  { id: "sport", label: "Sport" },
  { id: "musica", label: "Musica" },
  { id: "animali", label: "Animali" },
  { id: "cibo", label: "Cibo" },
  { id: "viaggi", label: "Viaggi" },
  { id: "scuola-lavoro", label: "Scuola e lavoro" },
  { id: "famiglia-amici", label: "Famiglia e amici" }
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
let chatQuiz = null;
let chatTopicsOpen = false;
let chatDictionaryCache = null;
let chatLastWordIndex = -1;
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
      color: ["honey", "cream", "gray", "white", "black"].includes(saved.color) ? saved.color : "honey",
      showErrors: saved.showErrors !== false,
      chapterLevel: chapterLevels.includes(saved.chapterLevel) ? saved.chapterLevel : "A1",
      chapterCategory: chapterCategoryIds.includes(saved.chapterCategory) ? saved.chapterCategory : "film",
      completedChapters: [...new Set((Array.isArray(saved.completedChapters) ? saved.completedChapters : [])
        .filter(id => typeof id === "string" && chapterById.has(id)))],
      chatProvider: ["openai", "gemini", "custom", "offline"].includes(saved.chatProvider)
        ? saved.chatProvider
        : "offline",
      chatEndpoint: typeof saved.chatEndpoint === "string" ? saved.chatEndpoint.trim().slice(0, 500) : "",
      courseProgress: normalizeCourseProgress(saved.courseProgress),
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
  if (showErrorsCheckbox) showErrorsCheckbox.checked = memory.showErrors !== false;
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

lessonLevelSelect.addEventListener("change", () => {
  memory.level = lessonLevelSelect.value;
  saveLocalMemory();
  activeCourse = null;
  activeChapter = null;
  chapterMistakes = 0;
  chapterRestartPending = false;
  lessonRestartNotice = "";
  lessonMistakes = [];
  lessons = allLessons.filter(lesson => lesson.level === memory.level);
  index = 0;
  locked = false;
  clearTimeout(lessonTimeout);
  lessonTimeout = undefined;
  hideErrorPanel();
  refreshLessonLanguageStatus();
  renderLesson();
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
  hamsterLanguage = language;
  memory.language = language;
  saveLocalMemory();
  hamsterLanguageSelect.value = language;
  chatQuiz = null;
  chatTopicsOpen = false;
  setSpeechBubble(hamsterDialogues[language].readyMessage);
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
  setSpeechBubble(hamsterDialogues[hamsterLanguage].readyMessage);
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
    const dialogue = hamsterDialogues[hamsterLanguage];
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
    const dialogue = hamsterDialogues[hamsterLanguage];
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
  voices.forEach(voice => {
    const score = speechVoiceScore(voice, locale, preferLocal);
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  });
  return bestScore >= 0 ? best : null;
}

function missingVoiceMessage(locale) {
  const languageNames = { "it-IT": "italiana", "hi-IN": "hindi", "en-US": "inglese" };
  if (hasNativeVoice()) {
    return `La voce ${languageNames[locale] || locale} non è disponibile sul dispositivo. Puoi installarla dalle impostazioni di sintesi vocale di Android.`;
  }
  return `Non trovo una voce ${languageNames[locale] || locale} installata. Aggiungila nelle impostazioni vocali del dispositivo per ascoltare Hammy in questa lingua.`;
}

function speechVoiceStatus(locale, voice) {
  if (!voice) return missingVoiceMessage(locale);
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
  const locale = hamsterDialogues[hamsterLanguage].locale;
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

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    if (chatDialog.open) updateChatVoiceStatus();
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
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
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
  const initialVoice = findSpeechVoice(locale);
  if (!initialVoice) {
    if (chatDialog.open) chatStatus.textContent = missingVoiceMessage(locale);
    return;
  }
  synth.cancel();
  if (chatDialog.open) chatStatus.textContent = speechVoiceStatus(locale, initialVoice);

  let index = 0;
  let forceLocal = false;
  const speakNext = () => {
    if (runId !== speechRunId || index >= chunks.length) return;
    const chunk = chunks[index];
    const voice = findSpeechVoice(locale, { preferLocal: forceLocal }) || initialVoice;
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = locale;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1;
    utterance.voice = voice;
    utterance.onend = () => {
      if (runId !== speechRunId) return;
      index += 1;
      if (index < chunks.length) {
        setTimeout(() => {
          if (runId === speechRunId) speakNext();
        }, 45);
      }
    };
    utterance.onerror = event => {
      if (runId !== speechRunId) return;
      const reason = event?.error || "";
      if (reason === "canceled" || reason === "interrupted") return;
      if (!forceLocal && (!voice.localService || reason === "network" || reason === "synthesis-failed")) {
        forceLocal = true;
        speakNext();
        return;
      }
      index += 1;
      if (index < chunks.length) speakNext();
    };
    synth.speak(utterance);
  };
  speakNext();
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
  if (hamsterLanguage === "hi") return `संकेत: जवाब «${first}» से शुरू होता है और उसमें ${answer.length} अक्षर हैं${details}। फिर कोशिश करो!`;
  if (hamsterLanguage === "en") return `Hint: the answer starts with “${first}” and has ${answer.length} characters${details}. Try again!`;
  return `Indizio: la risposta comincia con «${first}» e ha ${answer.length} caratteri${details}. Riprova!`;
}

function chatQuizWrongText(lesson) {
  const answer = lesson.correct.trim();
  const first = answer[0].toUpperCase();
  const last = answer[answer.length - 1];
  if (hamsterLanguage === "hi") return `यह सही नहीं है, लेकिन तुम सही रास्ते पर हो! जवाब «${first}» से शुरू होता है और «${last}» पर खत्म होता है... फिर कोशिश करो!`;
  if (hamsterLanguage === "en") return `Not quite, but you're on the right track! The answer starts with “${first}” and ends with “${last}”... Try again!`;
  return `Non è giusta, ma sei sulla strada giusta! La risposta comincia con «${first}» e finisce con «${last}»... Riprova!`;
}

function chatQuizRevealText(lesson) {
  if (hamsterLanguage === "hi") return `सही जवाब था «${lesson.correct}» («${lesson.prompt}» के लिए)। कोई बात नहीं—गलती से ही याद रहता है! अगला सवाल चाहिए? «सवाल पूछो» लिखो।`;
  if (hamsterLanguage === "en") return `The right answer was “${lesson.correct}” (for “${lesson.prompt}”). No worries—mistakes help us remember! Want another question? Say “quiz me”.`;
  return `La risposta giusta era «${lesson.correct}» (per «${lesson.prompt}»). Niente paura: sbagliare aiuta a ricordare! Vuoi un'altra domanda? Scrivi «fammi una domanda».`;
}

function chatQuizCorrectText(lesson) {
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
  if (hamsterLanguage === "hi") return "↩︎ सुझावों पर वापस";
  if (hamsterLanguage === "en") return "↩︎ Back to suggestions";
  return "↩︎ Torna ai suggerimenti";
}

function getChatTopicsMenuReply() {
  const names = chatTopics.map(topic => topic.label[hamsterLanguage] || topic.label.it);
  const list = names.join(" · ");
  if (hamsterLanguage === "hi") {
    return `ज़रूर! हम इन विषयों पर बात कर सकते हैं: ${list}। नीचे कोई विषय चुनो या सीधे लिखो, जैसे «जानवरों के बारे में बात करें»!`;
  }
  if (hamsterLanguage === "en") {
    return `Sure! Here's what we can talk about: ${list}. Pick a topic below or type it yourself, for example “let's talk about animals”!`;
  }
  return `Certo! Ecco di cosa possiamo parlare: ${list}. Scegli un argomento qui sotto oppure scrivilo direttamente, per esempio «parliamo di animali»!`;
}

function findChatTopic(normalized) {
  return chatTopics.find(topic => topic.keywords.some(keyword => {
    const needle = chatNormalize(keyword);
    return needle && normalized.includes(needle);
  })) || null;
}

function getOfflineChatReply(message) {
  const normalized = chatNormalize(message);
  const includesAny = (...terms) => terms.some(term => normalized.includes(chatNormalize(term)));
  const currentLesson = lessons[index];
  const levelNames = {
    it: { easy: "Facile", medium: "Medio", hard: "Difficile" },
    hi: { easy: "आसान", medium: "मध्यम", hard: "कठिन" },
    en: { easy: "easy", medium: "medium", hard: "difficult" }
  };
  const selectedLevel = levelNames[hamsterLanguage][lessonLevelSelect.value];

  if (chatQuiz) {
    const lesson = chatQuiz.lesson;
    if (includesAny("annulla", "basta", "stop", "lascia perdere", "non mi va", "cancel", "quit", "never mind", "रद्द", "बंद करो", "छोड़ दो")) {
      chatQuiz = null;
      if (hamsterLanguage === "hi") return "ठीक है, क्विज़ रोक देते हैं। जब चाहो «सवाल पूछो» लिखो!";
      if (hamsterLanguage === "en") return "No problem, quiz paused. Whenever you're ready, say “quiz me”!";
      return "Va bene, metto il quiz in pausa. Quando vuoi, scrivi «fammi una domanda»!";
    }
    if (includesAny("indizio", "suggerimento", "aiutino", "aiuto", "hint", "clue", "संकेत", "इशारा")) {
      return chatQuizHintText(lesson);
    }
    if (includesAny("passa", "salta", "non lo so", "boh", "skip", "next question", "no idea", "i don t know", "i dont know", "अगला सवाल", "अगला", "नहीं पता", "पता नहीं", "स्किप")) {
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

  if (includesAny("fammi una domanda", "fai una domanda", "chiedimi una domanda", "chiedimi qualcosa", "mettimi alla prova", "interrogami", "facciamo un quiz", "un quiz", "quiz", "domanda di italiano", "esercitiamoci", "alleniamoci", "quiz me", "ask me a question", "give me a question", "test me", "let s do a quiz", "सवाल पूछो", "सवाल पूछ", "मुझसे पूछो", "क्विज़", "क्विज", "परीक्षा लो", "अभ्यास कराओ") || normalized === "domanda") {
    const lesson = pickChatQuizLesson();
    chatQuiz = { lesson, tries: 0 };
    return chatQuizQuestionText(lesson);
  }

  if (includesAny("insegnami una parola", "dimmi una parola", "una parola nuova", "parola nuova", "parola del giorno", "vocabolo nuovo", "insegnami qualcosa", "dammi una parola", "teach me a word", "new word", "word of the day", "teach me something", "give me a word", "नया शब्द", "एक शब्द सिखाओ", "शब्द सिखाओ", "कुछ सिखाओ", "नया इतालवी शब्द")) {
    const entry = pickRandomChatEntry();
    if (entry) return getChatWordOfDayReply(entry);
  }

  if (currentLesson && includesAny("la lezione", "questa lezione", "frase attuale", "frase di oggi", "spiegami la lezione", "current lesson", "this lesson", "this question", "इस पाठ", "यह पाठ", "मौजूदा पाठ", "वाला पाठ")) {
    if (hamsterLanguage === "hi") return `इस पाठ में «${currentLesson.prompt}» दिया गया है। इसका सही इतालवी अनुवाद «${currentLesson.correct}» है। इसे ज़ोर से बोलकर देखो, फिर स्क्रीन पर सही जवाब चुनो।`;
    if (hamsterLanguage === "en") return `The current lesson says “${currentLesson.prompt}”. Its correct Italian translation is “${currentLesson.correct}”. Try saying it aloud, then choose your answer on the screen.`;
    return `Nella lezione attuale trovi «${currentLesson.prompt}». La traduzione corretta è «${currentLesson.correct}». Prova a ripeterla ad alta voce, poi scegli la risposta sullo schermo.`;
  }
  if (currentLesson && includesAny("ripeti", "ripetere", "repeat") && !includesAny("parola", "word", "शब्द")) {
    if (hamsterLanguage === "hi") return `इस पाठ में «${currentLesson.prompt}» दिया गया है और सही जवाब «${currentLesson.correct}» है। इसे ज़ोर से दोहराओ!`;
    if (hamsterLanguage === "en") return `This lesson shows “${currentLesson.prompt}” and the correct answer is “${currentLesson.correct}”. Say it aloud!`;
    return `In questa lezione trovi «${currentLesson.prompt}» e la risposta corretta è «${currentLesson.correct}». Ripetila ad alta voce!`;
  }

  if (chatTranslatePhrases.some(phrase => normalized.includes(phrase))) {
    const entry = findChatDictionaryEntry(message);
    return entry ? getChatTranslationReply(entry) : getChatNotFoundReply(message);
  }

  if (chatTopicMenuTerms.some(term => includesAny(term))) {
    chatTopicsOpen = true;
    return getChatTopicsMenuReply();
  }
  const matchedTopic = findChatTopic(normalized);
  if (matchedTopic) return matchedTopic.reply[hamsterLanguage] || matchedTopic.reply.it;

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
  content.lang = hamsterDialogues[hamsterLanguage].locale;
  message.appendChild(content);
  if (role === "hamster") {
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "chat-listen";
    listen.setAttribute("aria-label", "Ascolta Hammy");
    listen.title = "Ascolta";
    listen.textContent = "🔊";
    listen.addEventListener("click", () => {
      speak(text, hamsterDialogues[hamsterLanguage].locale);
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
  if (chatQuiz) {
    return hamsterLanguage === "hi"
      ? ["संकेत", "अगला सवाल", "रद्द करो"]
      : hamsterLanguage === "en"
        ? ["Hint", "Skip", "Cancel quiz"]
        : ["Indizio", "Passa", "Annulla quiz"];
  }
  if (chatTopicsOpen) {
    const topics = chatTopics.map(topic => topic.label[hamsterLanguage] || topic.label.it);
    return [...topics, getChatTopicBackLabel()];
  }
  if (hamsterLanguage === "hi") return ["किस बारे में बात करें?", "सवाल पूछो", "नया शब्द सिखाओ", "एक चुटकुला"];
  if (hamsterLanguage === "en") return ["What can we talk about?", "Quiz me", "Teach me a word", "Tell me a joke"];
  return ["Di cosa parliamo?", "Fammi una domanda", "Insegnami una parola", "Una barzelletta"];
}

function updateChatModeLabel() {
  if (!chatModeLabel) return;
  const providerNames = { openai: "OpenAI", gemini: "Gemini", custom: "endpoint personale" };
  const endpointReady = chatEndpointInput.value.trim().length > 0;
  let text;
  if (memory.chatProvider === "offline") {
    text = hamsterLanguage === "hi"
      ? "Offline · तैयार जवाब"
      : hamsterLanguage === "en"
        ? "Offline · ready replies"
        : "Offline · risposte pronte";
  } else if (!endpointReady) {
    text = hamsterLanguage === "hi"
      ? "Offline · AI बैकएंड नहीं जुड़ा"
      : hamsterLanguage === "en"
        ? "Offline · AI backend not set"
        : "Offline · backend IA non impostato";
  } else {
    const onlineLabel = hamsterLanguage === "hi" ? "AI ऑनलाइन" : hamsterLanguage === "en" ? "AI online" : "IA online";
    text = `${onlineLabel} · ${providerNames[memory.chatProvider] || memory.chatProvider}`;
  }
  chatModeLabel.textContent = text;
}

function renderChatSuggestions() {
  if (!chatSuggestions) return;
  chatSuggestions.replaceChildren();
  const backLabel = getChatTopicBackLabel();
  getChatSuggestions().forEach(label => {
    const isTopic = chatTopicsOpen && label !== backLabel;
    const isBack = chatTopicsOpen && label === backLabel;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chat-suggestion${isTopic ? " topic" : ""}${isBack ? " back" : ""}`;
    button.textContent = label;
    button.disabled = chatSending;
    button.addEventListener("click", () => {
      if (isBack) {
        chatTopicsOpen = false;
        renderChatSuggestions();
        chatInput.focus();
        return;
      }
      sendChatMessage(label);
    });
    chatSuggestions.appendChild(button);
  });
  if (chatQuiz) {
    chatInput.placeholder = hamsterLanguage === "hi"
      ? "जवाब यहाँ लिखो…"
      : hamsterLanguage === "en"
        ? "Type your answer…"
        : "Scrivi la risposta…";
  } else {
    chatInput.placeholder = hamsterLanguage === "hi"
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
  speak(reply, hamsterDialogues[hamsterLanguage].locale);
}

async function sendChatMessage(rawMessage) {
  const message = String(rawMessage || "").trim();
  if (!message || chatSending) return;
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
      notice = hamsterLanguage === "hi"
        ? "AI बैकएंड का URL सेट नहीं है: अभी offline जवाब दे रहा हूँ।"
        : hamsterLanguage === "en"
          ? "The AI backend URL is missing: replying offline for now."
          : "Manca l'URL del backend IA: ti rispondo in modalità offline.";
    }
    let reply;
    try {
      await new Promise(resolve => setTimeout(resolve, 420));
      reply = getOfflineChatReply(message);
    } catch (error) {
      console.error("La risposta offline di Hammy non è riuscita:", error);
      reply = hamsterLanguage === "hi"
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

  chatStatus.textContent = hamsterLanguage === "hi"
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
    const fallback = getOfflineChatReply(message);
    const reason = error instanceof Error ? error.message : "Non riesco a raggiungere il backend IA.";
    removeChatTypingIndicator();
    setChatBusy(false);
    appendHamsterReply(fallback);
    chatStatus.textContent = reason + (hamsterLanguage === "hi"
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
    addChatMessage(welcome[hamsterLanguage], "hamster");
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
  if (hamsterLanguage === "hi") {
    return `आपने ${count} गलतियाँ कीं—5 से ज़्यादा! अध्याय शुरुआत से फिर शुरू होता है।`;
  }
  if (hamsterLanguage === "en") {
    return `You made ${count} mistakes—more than 5! The chapter starts over from the beginning.`;
  }
  return `Hai fatto ${count} errori: più di 5! Il capitolo ricomincia da capo.`;
}

function mistakeExplanation(lesson, wrongAnswer) {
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

function playListeningPrompt(lesson) {
  if (!soundEnabled || !hasSpeechSupport()) {
    const prompt = gameContent.querySelector(".game-prompt");
    if (prompt) prompt.hidden = false;
    return;
  }
  speak(lesson.prompt, lesson.lang === "hi" ? "hi-IN" : "en-US", { rate: 0.85, pitch: 1 });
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
document.querySelector("#homeBooksButton").addEventListener("click", () => {
  syncChapterPickerControls();
  booksDialog.showModal();
});
document.querySelector("#closeBooksButton").addEventListener("click", () => booksDialog.close());
renderBookCatalog();
syncChapterPickerControls();

chapterLevelSelect?.addEventListener("change", () => {
  memory.chapterLevel = chapterLevelSelect.value;
  saveLocalMemory();
  syncChapterPickerControls();
});
chapterCategorySelect?.addEventListener("change", () => {
  memory.chapterCategory = chapterCategorySelect.value;
  saveLocalMemory();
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
  memory.chapterLevel = libraryChapterLevel.value;
  saveLocalMemory();
  syncChapterPickerControls();
});
libraryChapterCategory?.addEventListener("change", () => {
  memory.chapterCategory = libraryChapterCategory.value;
  saveLocalMemory();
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
  if (chatDialog.open) renderChatSuggestions();
});
chatEndpointInput.addEventListener("change", () => {
  memory.chatEndpoint = chatEndpointInput.value.trim().slice(0, 500);
  chatEndpointInput.value = memory.chatEndpoint;
  saveLocalMemory();
  refreshLessonLanguageStatus();
  updateChatModeLabel();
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
    setSpeechBubble({
      it: "Gnam, un semino! 🌻",
      hi: "कुरकुर, एक बीज! 🌻",
      en: "Crunch, a seed! 🌻"
    }[hamsterLanguage]);
    hamsterPlayTimeout = setTimeout(() => hamster.classList.remove("eating"), 1800);
    setTimeout(() => {
      if (speechBubble.textContent === "Gnam, un semino! 🌻" ||
          speechBubble.textContent === "कुरकुर, एक बीज! 🌻" ||
          speechBubble.textContent === "Crunch, a seed! 🌻") {
        setSpeechBubble(hamsterDialogues[hamsterLanguage].readyMessage);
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
