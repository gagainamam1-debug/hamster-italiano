# Hamster Italiano

Una web app installabile per esercitarsi con parole hindi e inglesi tradotte in italiano, insieme al criceto e ai suoi mini-giochi.

## Pubblicare su GitHub Pages

1. Crea un repository GitHub pubblico chiamato `hamster-italiano`.
2. Carica tutti i file di questo progetto, inclusi `manifest.webmanifest`, `sw.js`, `icon.svg` e `.github/workflows/deploy.yml`, sul branch `main`.
3. In **Settings → Pages**, scegli **GitHub Actions** come sorgente di pubblicazione.
4. Attendi il completamento del workflow **Deploy to GitHub Pages** nella scheda **Actions**. Il sito sarà disponibile all'indirizzo `https://<nome-utente>.github.io/hamster-italiano/`.

## Voce di Hammy

Hammy legge le risposte della chat, le barzellette e i giochi con la sintesi vocale del dispositivo. L'app sceglie automaticamente la voce più naturale disponibile:

- nel browser preferisce le voci neurali/naturali (ad esempio Microsoft Elsa Online Natural o Google) quando c'è connessione, con fallback alle voci locali offline;
- nell'app Android usa la sintesi nativa `TextToSpeech` con la voce di qualità migliore installata sul telefono;
- il testo viene ripulito da emoji e simboli e letto a blocchi brevi con pause naturali.

Per un risultato ancora migliore, installa una voce naturale/avanzata dalle impostazioni di sintesi vocale del dispositivo.

## 1000 capitoli, colori ed errori

- **Corso A1–B1 con capitoli**: ogni livello del corso (A1 Base, A2 Elementare, B1 Intermedio) ora unisce le lezioni del corso ai capitoli dello stesso livello. Hammy parte dalle lezioni e prosegue con i capitoli, saltando quelli già completati e riprendendo dal primo non finito. La scheda del corso mostra il progresso complessivo (lezioni + capitoli) e il pulsante rapido nella home permette di scegliere subito un capitolo per livello e categoria.
- **1000 capitoli** in italiano facile (A1, A2 e B1; 9 categorie: film e serie, giochi, sport, musica, animali, cibo, viaggi, scuola e lavoro, famiglia e amici). Ogni capitolo contiene frasi con traduzione inglese e hindi e parole utili. Si può leggere o scaricare come file HTML dalla biblioteca, oppure allenarsi come lezione: Hammy propone frasi e parole da tradurre.
- **Più di 5 errori in un capitolo**: il capitolo ricomincia da capo e Hammy mostra gli errori commessi (vale sia per il corso sia per l'allenamento rapido).
- **Spiegazione degli errori**: quando la risposta è sbagliata, Hammy spiega cosa hai scelto e qual è la risposta esatta (nella lingua del criceto).
- **Riquadro degli errori**: nella home puoi attivare o disattivare “Mostra gli errori con la traduzione e la risposta esatta” per rivedere le risposte sbagliate.
- **Colori del criceto**: miele, crema, grigio, bianco e nero.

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
