# Architecture sketch

```
┌────────────┐   landmarks    ┌─────────────┐   rigid bones   ┌──────────────┐
│  Webcam    │ ─────────────► │  Trackers   │ ──────────────► │ Skeleton3D   │
│ getUserMedia│               │ One Euro +  │                 │ BodyParts3D  │
└────────────┘               │ easeMs sync │                 └──────┬───────┘
                             └─────────────┘                        │
                                    │                               ▼
                                    │                        ┌──────────────┐
                                    └───────────────────────►│ X-ray shader │
                                                             │ + film grain │
                                                             └──────┬───────┘
                                                                    ▼
                                                             Present UI / PiP
```

## Key modules

| File | Role |
|---|---|
| `src/main.js` | App lifecycle, vision loop, present/PiP/video helpers |
| `src/tracking.js` | Temporal association + One Euro filtering |
| `src/skeleton3d.js` | Landmark → bone transform |
| `src/xraymat.js` | Additive radiograph material + GLB load |
| `src/overlay.js` | DICOM-style HUD |
| `serve.mjs` | Local static + optional HTTPS for iPad |
