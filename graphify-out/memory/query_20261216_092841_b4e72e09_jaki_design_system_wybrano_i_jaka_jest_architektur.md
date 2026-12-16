---
type: "query"
date: "2026-12-16T09:28:41.729540+00:00"
question: "Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["App()", "StudioView()", "CourseView()", "MasteryModal()"]
---

# Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?

## Answer

Po audycie Head of Design (design/HEAD_OF_DESIGN_AUDIT.md) wybrano system Klawisz Resonance oparty o Radix Colors Dark (12-stopniowe skale APCA: Slate, Amber=Prawa Ch4/CTA, Cyan=Lewa Ch3/Freeze/Storm, Jade=Hit/MIDI/FSRS, Ruby=Miss/LED/Critical, Violet=YouTube AI/PRD Epic), geometrie Radix Themes (9-step spacing/type, 6-step radii) oraz ergonomie Spotify Encore (dolny StudioTransportDock zwiekszajacy wysokosc sceny Synthesia o +82% z 370px do 620px, odchudzony Topbar 56px, zunifikowana polka biblioteki, zakladkowy Mastery Hub). Zaprojektowano w FigCraft (design/01-current-app-screens.figcraft, design/02-klawisz-atomic-design-system.figcraft, design/03-klawisz-redesign-screens.figcraft, design/Klawisz_Piano_Studio_Master.figcraft) i wdrożono w React + Storybook 11 pod frontend/src/design-system/ (tokens, atoms, molecules, organisms, templates).

## Outcome

- Signal: useful

## Source Nodes

- App()
- StudioView()
- CourseView()
- MasteryModal()