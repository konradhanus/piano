---
type: "query"
date: "2026-12-16T12:08:17.376419+00:00"
question: "Add Pink Panther and 29 world film/piano hits (202 songs total)"
contributor: "graphify"
outcome: "useful"
source_nodes: ["CURATED_SONGS", "WORLD_HITS", "LibraryView"]
---

# Q: Add Pink Panther and 29 world film/piano hits (202 songs total)

## Answer

Added frontend/src/data/worldHits.js with 30 iconic film soundtracks & global piano classics arranged for 61-key Casio LK-280 (C2-C7), headlined by Henry Mancini Różowa Pantera (The Pink Panther Theme, 1963) plus Interstellar, Amelia (Comptine d'un autre été), Harry Potter (Hedwig's Theme), Star Wars (Imperial March), The Godfather, Titanic, River Flows in You, Nuvole Bianche, Una Mattina, Lord of the Rings, Game of Thrones, Mission: Impossible, Howl's Moving Castle, Super Mario Bros., Eye of the Tiger, Imagine, Let It Be, Bohemian Rhapsody, Mamma Mia, Billie Jean, Hallelujah, Take On Me, The Final Countdown, Clocks, The Scientist, Someone Like You, All of Me, Perfect, and Birds of a Feather. Wired into frontend/src/data/songs.js (202 total curated songs across 12 genres including Światowe hity and 7 decades). Verified 16/16 unit tests (songs.test.mjs + midi.test.mjs + retention.test.mjs), Vite build, and 1440x900 single-line Repertuar visual QA.

## Outcome

- Signal: useful

## Source Nodes

- CURATED_SONGS
- WORLD_HITS
- LibraryView