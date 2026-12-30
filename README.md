# Hamster Italiano

Una web app installabile per esercitarsi con parole e frasi tradotte in italiano, insieme al criceto Hammy, 151 racconti, 1000 capitoli e i suoi mini-giochi, con Hammy disponibile in tutte le lingue.

## Pubblicare su GitHub Pages

1. Crea un repository GitHub pubblico chiamato `hamster-italiano`.
2. Carica tutti i file di questo progetto, inclusi `manifest.webmanifest`, `sw.js`, `icon.svg` e `.github/workflows/deploy.yml`, sul branch `main`.
3. In **Settings → Pages**, scegli **GitHub Actions** come sorgente di pubblicazione.
4. Attendi il completamento del workflow **Deploy to GitHub Pages** nella scheda **Actions**. Il sito sarà disponibile all'indirizzo `https://<nome-utente>.github.io/hamster-italiano/`.

## Voce di Hammy

Hammy legge le risposte della chat, le barzellette e i giochi con la sintesi vocale del dispositivo. L'app sceglie automaticamente la voce più naturale disponibile:

- nel browser preferisce le voci neurali/naturali (ad esempio Microsoft Elsa Online Natural o Google) quando c'è connessione, con fallback automatico alle voci locali o alla voce predefinita del browser se una voce non è disponibile o non parte;
- nell'app Android usa la sintesi nativa `TextToSpeech` con la voce di qualità migliore installata sul telefono;
- il testo viene ripulito da emoji e simboli e letto a blocchi brevi con pause naturali.

Per un risultato ancora migliore, installa una voce naturale/avanzata dalle impostazioni di sintesi vocale del dispositivo.

## 1000 capitoli, colori ed errori

- **Corso A1–B1 con capitoli**: ogni livello del corso (A1 Base, A2 Elementare, B1 Intermedio) unisce le lezioni del corso ai capitoli dello stesso livello. Hammy parte dalle lezioni e prosegue con i capitoli, saltando quelli già completati e riprendendo dal primo non finito. La scheda del corso mostra il progresso complessivo (lezioni + capitoli) e nella stessa scheda “Personalizza la tua esperienza” puoi scegliere subito un capitolo per livello e categoria.
- **1000 capitoli** in italiano facile (A1, A2 e B1; 9 categorie: film e serie, giochi, sport, musica, animali, cibo, viaggi, scuola e lavoro, famiglia e amici). Ogni capitolo contiene frasi con traduzione inglese e hindi e parole utili. Si può leggere o scaricare come file HTML dalla biblioteca, oppure allenarsi come lezione: Hammy propone frasi e parole da tradurre.
- **Più di 5 errori in un capitolo**: il capitolo ricomincia da capo e Hammy mostra gli errori commessi (vale sia per il corso sia per l'allenamento rapido).
- **Spiegazione degli errori**: quando la risposta è sbagliata, Hammy spiega cosa hai scelto e qual è la risposta esatta (nella lingua del criceto).
- **Riquadro degli errori**: nella home puoi attivare o disattivare “Mostra gli errori con la traduzione e la risposta esatta” per rivedere le risposte sbagliate.
- **Colori del criceto**: miele, crema, grigio, bianco e nero.

## Novità della versione 43

- **Lezione XXL**: domande e risposte ancora più grandi e leggibili durante la lezione, su telefono e ancora di più su tablet e computer.
- **Versione Android 1.10** (`versionCode 11`).

## Novità della versione 42

- **Voce di Hammy sistemata nel browser**: Hammy ora parla anche se le voci del browser si caricano in ritardo o se non c'è una voce dedicata per la lingua; usa la voce predefinita invece di restare in silenzio.
- **Niente più silenzi improvvisi**: se una voce online non parte o va in errore, Hammy passa automaticamente a una voce locale o alla voce predefinita del browser, con un breve controllo che rileva anche i blocchi silenziosi.
- **Sblocco al primo tocco**: su iPhone/iPad e Safari la voce viene sbloccata al primo clic, così Hammy parla anche nelle risposte asincrone della chat e dei giochi.
- **Compatibilità Chrome**: la lettura a blocchi non viene più annullata dal bug di Chrome che ignorava la frase subito dopo un annullamento.
- **Versione Android 1.9** (`versionCode 10`).

## Novità della versione 41

- **Home riordinata**: in alto c'è il riepilogo del tuo piano (livello, argomento e lingua di Hammy) con il pulsante **Inizia a imparare** subito visibile; sotto trovi le scorciatoie a Libri e capitoli, Parla e chatta e Mini-giochi.
- **Preferenze avanzate richiudibili**: la conversazione con Hammy (offline o IA online) e la scelta rapida dei capitoli sono in pannelli richiudibili, così la home resta pulita; il pannello della conversazione si apre da solo quando usi l'IA online e la memoria si apre quando manca ancora il nome.
- **Lezione XL**: domande e risposte sono più grandi e leggibili su ogni schermo; su tablet e computer la lezione si allarga e i testi crescono ancora di più.
- **Versione Android 1.8** (`versionCode 9`).

## Novità della versione 40

- **100 nuovi racconti**: il catalogo libri passa da 51 a **151 racconti** originali per ragazzi (12–17 anni), in italiano, inglese e hindi, con 4 parole utili ciascuno.
- **Dieci nuovi temi**: quartiere e comunità, scuola, natura, animali, cibo e cucina, viaggi e città, musica e spettacolo, sport, famiglia e amici, mistero e tecnologia.
- **Più parole per Hammy**: i nuovi racconti arricchiscono anche il dizionario della chat offline e degli esercizi.
- **Versione Android 1.7** (`versionCode 8`).

## Novità della versione 39

- **“Personalizza la tua esperienza” unico**: preferenze, obiettivo, corso A1–B1 e scelta dei capitoli sono ora in un'unica scheda ordinata, con un riepilogo del piano attuale (livello, argomento e lingua di Hammy).
- **Livelli sincronizzati**: il livello delle lezioni (Facile · A1, Medio · A2, Difficile · B1), il livello del capitolo e il corso scelto restano allineati; scegliendo un corso o un capitolo si aggiornano anche livello e selettore dei capitoli.
- **Preferenze più leggibili**: griglia a due colonne, “Cosa vuoi imparare?” in evidenza e colori distinti per lingua di Hammy, livello, lingua conosciuta, colore, conversazione e backend.
- **Versione Android 1.6** (`versionCode 7`).

## Novità della versione 38

- **Tutte le lingue per Hammy**: il selettore della lingua del criceto include italiano e tutte le 45 lingue delle lezioni. Saluti, incoraggiamenti, spiegazioni degli errori, barzellette, sintesi vocale e chat offline usano la lingua scelta, con risposte pronte e fallback sicuro per ogni lingua.
- **“Cosa vuoi imparare?” unito alle categorie**: l'obiettivo iniziale e quello nella home ora coincidono con le 9 categorie dei capitoli (film e serie, giochi, sport, musica, animali, cibo, viaggi, scuola e lavoro, famiglia e amici). Cambiando l'obiettivo si aggiorna anche il selettore dei capitoli e viceversa; le vecchie scelte vengono convertite automaticamente.
- **51 racconti**: il catalogo libri riunisce i 3 racconti originali, 40 racconti già disponibili e 8 nuovi racconti in italiano, inglese e hindi, con 4 parole utili ciascuno.
- **Mini-giochi ogni 10 minuti**: Hammy propone un mini-gioco con il pannello “Gioca ora / Più tardi” (e una bolla con voce); la proposta non blocca la lezione, si riprogramma quando giochi o la rimandi e resta in attesa se un'altra finestra è aperta.
- **Giochi per tutte le lingue**: la Memory delle parole e Ascolta e indovina usano le lezioni disponibili in qualsiasi lingua (non solo hindi), con locale vocale corretto per la lingua della lezione.
- **Chat e proposta di gioco localizzate**: anche la chat offline, le barzellette, i suggerimenti e l'invito ai mini-giochi seguono la lingua di Hammy.

## Installare su iPhone

1. Apri il link pubblico con Safari.
2. Tocca **Condividi**, poi **Aggiungi alla schermata Home**.
3. Conferma con **Aggiungi**: l'app apparirà sulla schermata Home e si aprirà a schermo intero.

La prima apertura richiede una connessione internet; dopo il caricamento, le risorse dell'app vengono memorizzate per l'uso offline.

## Installare su Windows

1. Apri il sito con Microsoft Edge o Google Chrome.
2. Seleziona **Installa l'app** nella pagina oppure l'icona di installazione nella barra degli indirizzi.
3. Avvia **Hamster Italiano** dal menu Start. Dopo il primo caricamento, l'app può funzionare anche offline.

È una PWA installabile, non un file `.exe`.

## Sorgenti iOS

Scarica il [progetto SwiftUI per iOS](https://github.com/gagainamam1-debug/hamster-italiano/blob/main/HamsterItaliano-iOS.zip). Per generare e firmare l'app servono macOS e Xcode; consulta `ios/README.md` per i passaggi.
