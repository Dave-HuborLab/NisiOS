# NisiOS 3

**Il sistema operativo che racconta Davide Nisi**: IT Manager e sistemista. Un desktop nel browser da esplorare come un vero OS per scoprire esperienza, competenze, certificazioni e progetti.

Statico al 100% (HTML, CSS e JavaScript puro, senza build) e pronto per GitHub Pages.

## Cosa c'è dentro

| App | Contenuto |
| --- | --- |
| **Su di me** | profilo, numeri chiave, bio, formazione, focus |
| **Carriera** | timeline interattiva dei ruoli con durate calcolate in automatico |
| **Competenze** | barre per area + stack di strumenti |
| **Certificazioni** | Apple, Android Enterprise, Microsoft/IT, AI, filtrabili, più i corsi |
| **Progetti** | Emmelibri PDL Rollout, fase per fase |
| **Referenze** | raccomandazioni LinkedIn |
| **Curriculum.pdf** | CV impaginato, stampabile e salvabile in PDF |
| **File** | file system virtuale `~/` con carriera, certificazioni, progetti… |
| **Terminale** | `help`, `whoami`, `ls`, `cd`, `cat`, `tree`, `open`, `neofetch`, `sudo assumi-davide`… (TAB per completare) |
| **Contatti** | LinkedIn |
| **Impostazioni** | tema chiaro/scuro/auto, colore d'accento, 5 sfondi, widget, animazioni |

Inoltre: sequenza di boot, schermata di blocco, barra dei menu, dock, finestre trascinabili e ridimensionabili, ricerca stile Spotlight (**Ctrl/⌘+K**), menu contestuale sul desktop, notifiche e widget.

Su smartphone l'interfaccia diventa una home a griglia con app a schermo intero.

## Struttura

```
index.html        shell della pagina
css/nisios.css    stile, temi, sfondi, responsive, stampa
js/data.js        ← TUTTI i dati del CV (modifica qui)
js/apps.js        app, icone, file system virtuale, terminale
js/os.js          window manager, dock, spotlight, impostazioni
```

Per aggiornare il CV basta modificare `js/data.js`: desktop, terminale, file system, ricerca e PDF si aggiornano da soli.

## Pubblicazione su GitHub Pages

**Settings → Pages → Deploy from a branch → `main` / root.** Il sito sarà su `https://dave-huborlab.github.io/NisiOS/`.

Dati tratti dal profilo LinkedIn pubblico: [linkedin.com/in/davide-nisi-8a7324137](https://www.linkedin.com/in/davide-nisi-8a7324137).
