# Ghost Anatomy — Final Project Report

**Course:** CMSC-5713 Artificial Intelligence  
**Student:** Landry Kabore  
**Instructor:** Prof. Daniel Griffin  
**Category:** Computer Vision  
**Title:** Ghost Anatomy — Live AI X-Ray Mirror  
**Repo:** https://github.com/LandryKabore/ghost-anatomy  

---

## 1. What was built and why

Ghost Anatomy is a **live webcam “X-ray” mirror**. A laptop or tablet camera sees the subject; on-device models estimate body pose, hands, and face; a 3D anatomical skeleton (skull, ribcage, spine, limbs, finger bones) is locked onto those landmarks and drawn with a radiograph-style shader so the person appears translucent.

I chose this topic because:

- It maps cleanly onto the course **Computer Vision** option and goes **beyond a basic ML model** (multi-model tracking + temporal filtering + 3D rigging + real-time graphics).
- It supports a strong **live demo** in a 5–7 minute presentation.
- It is distinct from my earlier **Machine Learning Project** (CIFAR-10 transfer learning).

The product framing is intentional: Ghost Anatomy is an education / entertainment visualization, **not** a clinical imaging system.

---

## 2. Technology choices (and alternatives)

| Layer | Choice | Why | Alternatives considered |
|---|---|---|---|
| Pose / hands / face | **MediaPipe Tasks Vision** (browser WASM) | Strong realtime accuracy, no GPU server, runs in Chrome/Safari | OpenPose, MoveNet, custom CNN — heavier deploy, weaker hand mesh out of the box |
| Hosting runtime | **Static web app + small Node static server** | Zero backend AI cost; camera stays on-device | Python Gradio + OpenCV — tried first; streaming was laggy and harder to present |
| Anatomy assets | **BodyParts3D** meshes via GLB | Real bone geometry, academic license suitable for class | Stick figures / procedural cylinders — too toy-like for “beyond basic” |
| Rendering | **Three.js + custom additive X-ray shader** | Rim lighting mimics film; additive blend stacks bones like radiograph | Pure Canvas 2D — OK for sticks, poor for volume look |
| Temporal stability | **One Euro filter + matched ease for body & hands** | Removes jitter without rubber-banding hands ahead of arms | Raw landmarks — too shaky; heavy Kalman — overkill for demo |

### Early prototype path

1. **Python + MediaPipe + Gradio** — useful for still previews; live MJPEG was not presentation-quality.  
2. **anatomy3d-style atlas / mirror** — interesting UX, but hand/body lock was weaker for a class demo.  
3. **xray-screen pipeline** — best bone/hand fidelity; rebranded and stripped Halloween defaults into Ghost Anatomy.

---

## 3. System design

```
Webcam MediaStream
        │
        ▼
 MediaPipe Pose + Hands (+ Face)
        │
        ▼
 Tracker (confirm frames, One Euro, easeMs)
        │
        ├──────────────┐
        ▼              ▼
 Skeleton3D rig     Overlay / PiP / status
 (BodyParts3D)           │
        ▼              ▼
 Additive X-ray     Present mode / film grain
 shader (WebGL)
```

**Subject scan** aligns full-body + hand skeletons to people in front of the camera.  
**Self-diagnostic** (optional) treats the screen as a chest window with head-tracked parallax.

Presentation helpers: Real-view PiP, **H** present mode, **V** backup demo recording.

---

## 4. Problems encountered and how they were solved

| Problem | Cause | Fix |
|---|---|---|
| Hands moving ahead of arms | Different filter / ease rates for pose vs hands | Matched `easeMs` (~40) and snappier One Euro settings for both tracks |
| Auto photos during demo | Halloween thumbs-up gesture false positives | Disabled by default (`?thumbs=1` to re-enable) |
| Gradio “live” blank / lag | Streaming path not suitable for high-FPS overlay | Switched to browser MediaPipe + WebGL |
| Presenter can’t show “real” vs “X-ray” | Single fullscreen canvas | Same `MediaStream` mirrored into a corner PiP |
| Idle Halloween attract / jumpscare | Costume defaults | Off by default for class; optional flags |
| Need backup if live cam fails | Classroom AV risk | Press **V** to record canvas WebM; keep a short clip in slides folder |

Unsolved / partial: extreme side profiles still lose hand lock; clothing occlusion can drop landmarks; iPad Safari self-signed HTTPS needs a trust click when using LAN certs.

---

## 5. What I learned

- **Multi-model fusion** matters as much as model choice: pose and hands must share a temporal policy or the illusion breaks.
- **On-device CV** is enough for a compelling interactive AI demo without a training loop or cloud GPU.
- **Product constraints** (presentation mode, PiP, no surprise photos) are part of making AI usable in a classroom, not “just engineering.”
- Shipping a CV system means caring about **failure modes** (occlusion, lighting, framing) as much as accuracy numbers.

---

## 6. Future improvements

1. Depth / segmentation (MediaPipe or depth camera) for better occlusion of bones behind the body silhouette.  
2. Named anatomy callouts when the user points at a bone.  
3. Calibration wizard for camera FOV and subject distance.  
4. Offline-capable PWA with cached WASM + models for flaky campus Wi‑Fi.  
5. Quantitative evaluation: landmark jitter metrics before/after filtering on recorded sequences (`?record` / `?replay`).

---

## 7. Ethics & safety note

Ghost Anatomy must not be presented as medical imaging. No biometric data is uploaded; processing stays in the browser. Photos/videos created during demo stay on the presenter’s machine unless they choose to share them.

---

## 8. Acknowledgments

- Upstream interactive radiograph engine: [ethanuser/xray-screen](https://github.com/ethanuser/xray-screen)  
- Anatomy meshes: BodyParts3D (CC BY 4.0)  
- Tracking models: Google MediaPipe Tasks Vision  

Topic approved by Prof. Griffin for the CMSC-5713 Final Project.
