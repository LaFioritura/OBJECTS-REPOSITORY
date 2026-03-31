# OBJECTS - Atelier of Permanence

Progetto Vite + React + TypeScript pronto per GitHub Pages.


## 🛠️ COSA È STATO RISOLTO
- **MIME Type Error**: Risolto impostando `base: "./"` in `vite.config.ts`. Questo rende i percorsi relativi e universali.
- **Schermata Bianca**: Risolto correggendo i percorsi della favicon e degli script in `index.html`.
- **Rimozione AI**: rimosso completamente la funzione "Atelier Intelligence"  rendendo l'app più leggera e focalizzata sugli oggetti.
- **Tailwind v3**: Downgrade effettuato per evitare errori di compilazione ("native binding") su server esterni.

## Sviluppo Locale

```bash
npm install
npm run dev
```

Il server sarà attivo su `http://localhost:3000`.
