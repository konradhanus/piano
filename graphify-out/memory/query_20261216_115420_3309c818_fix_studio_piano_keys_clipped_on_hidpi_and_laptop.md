---
type: "bug"
date: "2026-12-16T11:54:20.518589+00:00"
question: "Fix Studio piano keys clipped on HiDPI and laptop viewports"
contributor: "graphify"
outcome: "useful"
source_nodes: ["FallingNotesStage", "StudioView"]
---

# Q: Fix Studio piano keys clipped on HiDPI and laptop viewports

## Answer

Fixed root cause where .stage-canvas-wrap in FallingNotesStage.jsx had no CSS positioning rule (app.css targeted .stage-container), causing canvas HTML height attribute (height*dpr) to inflate flex height and push the piano keyboard below .studio-stage-shell overflow:hidden on HiDPI/shorter screens. Added position:absolute; inset:0 to .stage-canvas-wrap and .stage-canvas, flex:1 1 0; min-height:0 on .studio-stage-shell, 100dvh on .main-content--studio, and proportional computeKeyboardMetrics clamping. Verified 1:1 pixel aspect ratio and full key + C2-C7 label visibility across 1280x680@1.25x, 1440x900@1.5x, 1920x1080@1.25x, and 1366x640@2x.

## Outcome

- Signal: useful

## Source Nodes

- FallingNotesStage
- StudioView