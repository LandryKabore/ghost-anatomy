# Presentation notes (5–7 minutes)

Open `docs/Ghost_Anatomy_Presentation.pptx` (or the Canva edit link / `PRESENTATION.html`). Have `http://localhost:8080` ready in another window (scanner already started, present mode optional).

| Time | Slide | Speak |
|---|---|---|
| 0:00–0:30 | Title | “Ghost Anatomy — live AI X-ray mirror for Computer Vision. On-device MediaPipe + 3D anatomy.” |
| 0:30–1:00 | Problem | Want AI that people can stand in front of, not only accuracy charts. |
| 1:00–1:40 | What it is | Perceive → stabilize → rig BodyParts3D → radiograph shader. |
| 1:40–2:20 | Pipeline | Walk the ASCII pipeline; emphasize multi-model + filters. |
| 2:20–3:00 | Decisions | Why MediaPipe/browser over Gradio/server; why real meshes. |
| 3:00–3:40 | Hard problems | Hands vs arms; thumbs-up spam; PiP; backup video. |
| 3:40–5:30 | **Live demo** | Step back, show torso, then hands; toggle PiP size; press H. |
| 5:30–6:20 | Learnings + future | Fusion > raw model swap; depth/labels next. |
| 6:20–7:00 | Questions | Repo link; not medical. |

## Demo checklist (before class)

- [ ] `npm install && node serve.mjs`
- [ ] Camera permission allowed; lighting OK; stand ~1.5–2 m back
- [ ] Record a 20–30 s backup with **V** (or QuickTime) and keep the file on Desktop
- [ ] Close Slack / notifications; fullscreen slides then demo
- [ ] If cam dies: play backup video, narrate the same beats

## Backup video tip

While the scanner is running: press **V**, move for ~20 s, press **V** again — a `.webm` downloads. Upload that file with Canvas if the live demo is risky, or keep it local for the talk.
