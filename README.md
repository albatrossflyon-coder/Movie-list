# Movie-list

A vanilla JS "Marvel Library" — a searchable, sortable grid of movie posters. Live filter-as-you-type search by title, plus A-Z/Z-A alphabetical sort.

## Tech Stack

Plain HTML/CSS/JavaScript — no framework, no build step. DOM manipulation and array filtering/sorting only.

## How It Works

- `index.js` reads all `.movie-item` elements on page load into an in-memory array
- Typing in the search box filters by title in real time (no page reload)
- The sort dropdown re-orders the grid alphabetically
- Matching results also populate a dedicated "Results" panel with posters

## Known Issues

- [ ] "Iron Man" poster image is wrong — currently shows a Disney Jr. *Iron Man and His Awesome Friends* cartoon poster instead of the 2008 film
- [ ] "The Avengers" poster image is wrong — currently shows an unrelated poster (*La Leggenda di Enea*, a 1962 Steve Reeves film)
