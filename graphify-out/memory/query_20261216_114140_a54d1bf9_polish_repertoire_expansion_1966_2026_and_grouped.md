---
type: "query"
date: "2026-12-16T11:41:40.537465+00:00"
question: "Polish repertoire expansion 1966-2026 and grouped Repertuar view"
contributor: "graphify"
outcome: "useful"
source_nodes: ["CURATED_SONGS", "LibraryView", "buildSong", "POLISH_HITS_CLASSIC", "POLISH_HITS_MODERN"]
---

# Q: Polish repertoire expansion 1966-2026 and grouped Repertuar view

## Answer

Expanded Piano Studio curated repertoire from 37 to 172 playable 2-hand songs (Casio LK-280 C2-C7 range, 14/14 tests passing) by adding 135 Polish hits across 1966-2026 in frontend/src/data/polishHitsClassic.js (64 songs: Marek Grechuta Dni ktorych nie znamy + 5 more, Niemen, Wodecki, Kaczmarski, Perfect, Maanam, Lady Pank, Kult, Dzem, Republika, Budka Suflera, Bajm, Kombi, T.Love, Hey, Myslovitz) and frontend/src/data/polishHitsModern.js (71 songs: Jeden Osiem L Jak zapomniec, Paktofonika, Wilki, Happysad, Strachy na Lachy, Dawid Podsiadlo, sanah, Kortez, Taco Hemingway, Kwiat Jabloni, Sobel, Mata, Meskie Granie, Kaska Sochacka, Mrozu, Gibbs, Vito Bambino, 2024-2026 hits). Extended frontend/src/data/songBuilder.js with year, decade, genre, and buildLeftAccomp (8 piano styles). Upgraded frontend/src/views/LibraryView.jsx, frontend/src/styles/app.css, and frontend/src/views/StudioView.jsx with Genre + Decade/Year filters, grouped list modes (Wg lat / Wg gatunku / Lista), collapsible Playfair Display group sections, Rok column, and year search. Verified 14/14 tests (frontend/tests/songs.test.mjs + retention.test.mjs), Vite build, and 1440x900 headless Chrome QA screenshots.

## Outcome

- Signal: useful

## Source Nodes

- CURATED_SONGS
- LibraryView
- buildSong
- POLISH_HITS_CLASSIC
- POLISH_HITS_MODERN