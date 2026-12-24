# App iOS nativa

Questa cartella contiene il prototipo SwiftUI con esercizi, riconoscimento vocale italiano, sintesi vocale e mini-giochi.

## Generare il progetto Xcode

Serve un Mac con Xcode 15 o successivo. Installa XcodeGen (`brew install xcodegen`), poi da questa cartella esegui:

```sh
xcodegen generate
open HamsterItaliano.xcodeproj
```

In Xcode seleziona il tuo team di firma e un identificatore bundle definitivo, quindi prova l'app su simulatore e iPhone. Prima dell'invio all'App Store vanno completati i test su dispositivo, i metadati, la privacy e la revisione delle autorizzazioni per microfono e riconoscimento vocale.

La build e la firma non possono essere eseguite da Windows: richiedono macOS e Xcode.

## Build in cloud

La workflow **iOS simulator build** compila automaticamente il progetto su un runner macOS quando cambiano i sorgenti iOS; si può avviare anche manualmente dalla scheda **Actions**. Il risultato è un'app per simulatore, disponibile come artifact per 7 giorni: non è installabile su un iPhone reale.

Per creare un `.ipa` firmato e pubblicarlo servono un account Apple Developer, certificati e un profilo di provisioning. Questa workflow non richiede né memorizza credenziali Apple.
