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

### 2. Zijbalk in- en uitklappen

Op desktop klik je op de rand van de navigatie (of gebruik je het toetsenbord):
de zijbalk wordt smal, de labels faden weg en de pijl draait om. React onthoudt
de keuze in `localStorage`, CSS `transition` doet de animatie.

Code: `src/components/Sidebar.jsx`, `src/components/Sidebar.css`

## CSS features

### 1. `:has()`

Een element kan reageren op wat er ín zit. Het filter in "Te doen & inhalen"
kijkt welke radiobutton aangevinkt is en verbergt de andere taken. Een chip
kleurt donker zodra zijn eigen radiobutton `:checked` is. Zo is er geen
React-state nodig voor het filter.

Code: `src/components/TodoList.css`

### 2. Container queries

Een component past zich aan aan de breedte van zijn eigen container, niet van
het scherm. De weekplanner in Kalender toont in een smalle container een lijst
per dag, en vanaf 40rem een tijdrooster met 7 kolommen. De planner hoeft zo
niet te weten hoe breed het scherm of de zijbalk is.

Code: `src/components/WeekGrid.css` (`@container planner (min-width: 40rem)`)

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
- Pagina's en bestanden die niet bestaan, tonen een melding dat dit een demo is.
