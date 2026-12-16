---
type: "query"
date: "2026-12-16T15:06:39.712611+00:00"
question: "Odkrywaj Reels feed showing peeking previous and next cards above and below"
contributor: "graphify"
outcome: "useful"
source_nodes: ["ReelsFeedView", "ReelPreviewCanvas"]
---

# Q: Odkrywaj Reels feed showing peeking previous and next cards above and below

## Answer

Updated .reel-slide and .reels-scroller in frontend/src/styles/app.css and center-distance scroll tracking + clickable neighbor previews in frontend/src/views/ReelsFeedView.jsx so the active centered card sits with the previous song peeking above (dimmed opacity 0.48, scale 0.955, clickable) and the next song peeking below with live static falling-notes canvas previews across 1280x720 (56px/57px peek), 1440x900 (53px/53px peek), and 1920x1080 (119px/119px peek).

## Outcome

- Signal: useful

## Source Nodes

- ReelsFeedView
- ReelPreviewCanvas