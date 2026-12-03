# Ghost Anatomy — Live AI X-Ray Mirror

**CMSC-5713 Artificial Intelligence · Final Project (Computer Vision)**  
Landry Kabore · Instructor: Prof. Daniel Griffin

A browser demo that turns a webcam into a live “X-ray” radiograph. On-device MediaPipe models track body pose, hands, and face; Three.js locks BodyParts3D bone meshes onto those landmarks in real time. Entertainment / education only — **not a medical device**.

## Deliverables

| Item | Path |
|---|---|
| Written report | [`docs/REPORT.md`](docs/REPORT.md) |
| Presentation slides | [`docs/Ghost_Anatomy_Presentation.pptx`](docs/Ghost_Anatomy_Presentation.pptx) (+ [`PRESENTATION.html`](docs/PRESENTATION.html) backup) |
| Speaker notes / timing | [`docs/PRESENTATION_NOTES.md`](docs/PRESENTATION_NOTES.md) |
| Submission checklist | [`docs/SUBMISSION.md`](docs/SUBMISSION.md) |
| Upstream attribution | [`ATTRIBUTION.md`](ATTRIBUTION.md) |

## Quick start

```bash
npm install
node serve.mjs
```

Open the printed `http://localhost:8080` URL, click **Start scanner**, allow the camera.

Useful URL flags for class:

- `?present=1` — hide chrome (or press **H**)
- `?pip=0` — hide real-camera picture-in-picture
- `?grain=0` — disable film grain
- `?scare=1` / `?attract=1` / `?thumbs=1` — optional Halloween extras (off by default)

### Demo controls

| Key | Action |
|---|---|
| `H` | Present mode (clean screenshare) |
| `V` | Start/stop **backup demo video** (downloads `.webm`) |
| `P` | Still photo (subject + X-ray) |
| `F` | Fullscreen |
| Click PiP | Cycle Real view size |

## Pipeline (nontrivial AI stack)

1. **Capture** — `getUserMedia` webcam stream  
2. **Perception** — MediaPipe Tasks Vision  
   - Pose Landmarker (full)  
   - Hand Landmarker  
   - Face Detector / Face Landmarker (self-diagnostic parallax)  
3. **Temporal filtering** — One Euro filter + matched easing so hands stay locked to arms  
4. **Rigging** — BodyParts3D meshes grouped into rigid bones, oriented from world landmarks  
5. **Render** — additive radiograph shader (rim glow) + optional film grain + DICOM-style overlay  

## Why this project

Fits the course **Computer Vision** track: a working live AI system beyond a single classifier, easy 5–7 minute live demo, with a written report on design tradeoffs and failure modes.

## Credits

Built as a Ghost Anatomy product layer on top of [ethanuser/xray-screen](https://github.com/ethanuser/xray-screen) (MediaPipe + Three.js + BodyParts3D). See [`ATTRIBUTION.md`](ATTRIBUTION.md).

## Disclaimer

Ghost Anatomy is a visualization demo for coursework. It does not diagnose, treat, or image real anatomy through tissue.
