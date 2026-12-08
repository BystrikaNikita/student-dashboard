# Student Dashboard

Het design van een studentendashboard, uitgewerkt in React (Vite).

## Project starten

Je hebt Node.js 20.19+ of 22.12+ nodig.

```bash
npm install
npm run dev
```

Open daarna de URL uit de terminal (standaard http://localhost:5173).

## De 2 interacties

### 1. Filter in "Te doen & inhalen"

Kies **Alles**, **Te laat** of **Herkansing**: de andere taken schuiven weg en
klappen dicht, en komen op dezelfde manier terug. Dit werkt volledig zonder
JavaScript: de filters zijn native radiobuttons en `:has()` verbergt de taken.

Code: `src/components/TodoList.css`

### 2. Periode wisselen in "Studietijd"

Kies een andere week of het semester: de balken van de eigen SVG-grafiek
schuiven, groeien en krimpen naar hun nieuwe waarde. React berekent de nieuwe
maten, een CSS `transition` op `x`, `y`, `width` en `height` doet de animatie.

Code: `src/components/StudyChart.jsx` en `StudyChart.css`

## De 2 CSS-features

- **`:has()`**: het aangevinkte filter bepaalt welke taken zichtbaar zijn.
- **`@starting-style`**: geeft een taak die opnieuw verschijnt een
  beginwaarde, zodat ze kan infaden. Samen met `transition-behavior:
  allow-discrete` blijft ze ook zichtbaar tot de uitgaande animatie klaar is.

## View transition

Bij het **wisselen van pagina** (bv. Overzicht → Kalender) verdwijnt de oude
inhoud en schuift de nieuwe omhoog, terwijl de zijbalk blijft staan. Op mobiel
is het een cross-fade. De kalender gebruikt ook view transitions bij het
wisselen van week of weergave en bij het plannen en verwijderen van blokken.

Code: `src/utils/viewTransition.js`, `src/hooks/useRoute.js` en `src/App.css`

Bij `prefers-reduced-motion` is er geen view transition.

## Afwijkingen van het design

- Sommige grijze teksten en kleuren zijn aangepast om aan WCAG AA-contrast te
  voldoen, in het lichte en het donkere thema.
- De student en de opleiding zijn fictief. Gegevens die niet in het design
  stonden, zijn verzonnen.
- Pagina's en bestanden die niet bestaan, tonen een melding dat dit een demo is.
