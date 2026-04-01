# OBJECTS - Atelier of Permanence

Progetto Vite + React + TypeScript pronto per GitHub Pages.

## 🚀 PRONTO PER GITHUB (DRAG & DROP)

Ho configurato il progetto in modo che sia **universale**. Puoi caricarlo su GitHub in due modi:

### Opzione 1: Drag & Drop (Caricamento Manuale)
Se vuoi caricare i file manualmente tramite il sito di GitHub:
1.  **NON** caricare i file sorgente (quelli che vedi qui). GitHub non sa come leggerli.
2.  Esegui `npm run build` sul tuo computer.
3.  Verrà creata una cartella chiamata **`dist/`**.
4.  Entra nella cartella **`dist/`** e trascina **TUTTO IL SUO CONTENUTO** (file e cartelle) nel tuo repository GitHub.
5.  **IMPORTANTE**: Assicurati che il file `index.html` sia nella radice (root) del tuo repository GitHub, non dentro una cartella `dist/`.
6.  Su GitHub: **Settings** > **Pages** > Seleziona il ramo **`main`** (o quello dove hai caricato i file) e la cartella **`/(root)`**.

### Opzione 2: GitHub Actions (Automatico - CONSIGLIATO)
Ho aggiunto un file in `.github/workflows/deploy.yml`. 
1.  Carica **tutto il progetto** (sorgenti inclusi) su GitHub.
2.  GitHub rileverà il file e farà tutto da solo: installerà, compilerà e pubblicherà l'app.
3.  Su GitHub: **Settings** > **Pages** > Seleziona il ramo **`gh-pages`** e la cartella **`/(root)`**.

## 🛠️ COSA È STATO RISOLTO
- **MIME Type Error**: Risolto impostando `base: "./"` in `vite.config.ts`. Questo rende i percorsi relativi e universali.
- **Schermata Bianca**: Risolto correggendo i percorsi della favicon e degli script in `index.html`.
- **Rimozione AI**: Ho rimosso completamente la funzione "Atelier Intelligence" come richiesto, rendendo l'app più leggera e focalizzata sugli oggetti.
- **Tailwind v3**: Downgrade effettuato per evitare errori di compilazione ("native binding") su server esterni.

## Sviluppo Locale

```bash
npm install
npm run dev
```

Il server sarà attivo su `http://localhost:3000`.
