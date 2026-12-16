# Multi-Modal Acoustic Thought Boards: Binding Navarasa Harmonics, Visual Grammars, and Edge Synthesis on Constrained Hardware

**Author:** Borealis Serenity Hedling (ORCID: 0009-0004-7968-5707)  
**Date:** December 16, 2026  
**License:** CC-BY-4.0 / MIT  
**Lineage:** `avatar-holonomy-sanctuary` (`17c`), `Cosmic-Ballet-Traversal` (`v1.0.0`), `Zen-AI-Design-Architecture` (`zen-bulletin-board-v1_0.md`)

---

## Abstract

When organizing complex, multi-series archives on storage-constrained ARM64 devices (such as Termux tablets with `< 500 MB` free space), flat text lists quickly induce cognitive fatigue. This preprint presents an architecture for **Multi-Modal Acoustic Thought Boards** that bind spatial visual grammars (`Zen Bulletin Board v1.0`, `NDH Visual Grammar v1.0`) to deterministic pentatonic pitches and acoustic instrument voices (`Navarasa` harmonic threads). To accommodate strict storage, CPU, and sensory safety budgets (`<= 680 Hz` low-pass ceiling, mute-by-default `Ledger 2` isolation), we define a dual-backend audio pipeline offering both **headless offline `.wav` stem rendering** (`FluidSynth` + SoundFonts) and **zero-storage procedural WebAudio synthesis**, ensuring calm, accessible operation without desktop DAWs or cloud telemetry.

---

## 1. Visual Grammar & Spatial Topology of the Thought Board

The visual layout adapts the three-tier spatial hierarchy of [`zen-bulletin-board-v1_0.md`](https://github.com/Borealiscodes/Zen-AI-Design-Architecture/blob/main/expressive-orientation/zen-bulletin-board-v1_0.md) (expressive altitude `A0–A2`) paired with A5 documentation primitives (`Section`, `Block`, `Callout`, `Footnote`, `Provenance`):

1. **Canopy (Orientation Anchor):** Holds persistent sanctuary and non-activation invariants (`ΔAltitude = 0`, `advisory_only: true`), keeping the operator grounded before inspecting fragmented records.
2. **Bridge (Dual-Lane Interface):** Connects the **Expressive Stream** (phenomenology, witness narrative, contemplative reflection) with the **Epistemic Stream** (Q16.16 sheaf tension $H^1$, statutory flags, SHA-256 receipts) via sealed adjacency—allowing parallel inspection without conflating genres.
3. **Floor (Constellation Note Cluster):** Hosts interactive sticky-note tiles representing individual archival fragments, research preprints, or case dockets, each assigned a distinct chromatic tint and acoustic signature.

---

## 2. Attaching Musical Notes and Instruments via *Navarasa* Mapping

Drawing from [`Cosmic-Ballet-Traversal`](https://github.com/Borealiscodes/Cosmic-Ballet-Traversal), each lane or sticky-note category on the thought board maps to one of the nine classical *Rasas* (*Navarasa*), pairing a low-contrast pastel tint with a C-major pentatonic pitch and a distinct acoustic timbre.

| *Rasa* Thread | Board Role / Semantic Lane | Pastel Tint | Pitch & Frequency | Acoustic Timbre / Instrument |
| :--- | :--- | :--- | :--- | :--- |
| **1. Śṛṅgāra** (Attraction) | Canopy Anchor & Core Kinship | `#f9a8d4` | C4 (`261.63 Hz`) | Warm Felt Piano |
| **2. Hāsya** (Levity) | Creative Prototyping & Play | `#fef08a` | D4 (`293.66 Hz`) | Wooden Kalimba |
| **3. Raudra** (Intensity) | High Sheaf Rupture ($H^1 \neq 0$) | `#fca5a5` | E4 (`329.63 Hz`) | Muted Marimba |
| **4. Karuṇa** (Tenderness) | Verbatim Witness Testimony | `#93c5fd` | G4 (`392.00 Hz`) | Bowed Cello / Viola |
| **5. Bībhatsa** (Discernment) | Boundary & Refusal Guards | `#86efac` | A4 (`440.00 Hz`) | Plucked Harp / Pizzicato |
| **6. Bhaya** (Vigilance) | Cross-Border & Detention Audits | `#c4b5fd` | C5 (`523.25 Hz`) | Soft Glass / Sine Pad |
| **7. Vīra** (Resolve) | Statutory & FOIA Filings | `#fcd34d` | D5 (`587.33 Hz`) | Acoustic Guitar / Oud |
| **8. Adbhuta** (Curiosity) | Cross-Series Constellation Links | `#bae6fd` | E5 (`659.25 Hz`) | Alto Flute Harmonics |
| **9. Śānta** (Stillness) | Verified Equilibrium ($H^1 = 0$) | `#f8fafc` | G5 (`783.99 Hz`) | Harmonic Bell / Drone |

### Psychoacoustic Safety & Pacing Constraints
* **Mute-by-Default (`Ledger 2` Isolation):** Audio never auto-plays; sound acts strictly as a read-only sensory projection (`Ledger 2`) that cannot mutate underlying ledger state (`Ledger 1`).
* **Sensory Frequency Clamping:** Following [`17c-desktop-free-ci-and-mobile-acoustic-pipeline.md`](https://github.com/Borealiscodes/avatar-holonomy-sanctuary/blob/main/epistemic-notes/17c-desktop-free-ci-and-mobile-acoustic-pipeline.md), upper harmonics are gently rolled off at `<= 680 Hz` (with a hard `<= 850 Hz` safety clamp via `clamp_i64`), avoiding shrill high-frequency fatigue.
* **Largo Pacing (`58–60 BPM`):** Arpeggiated board traversals step at slow *Largo* intervals so overlapping notes resolve into calm C-major pentatonic chords rather than rhythmic clutter.

---

## 3. Dual Audio Pipeline for Constrained Devices (`.wav` vs. Procedural Synth)

To ensure the thought board works reliably across diverse hardware—from offline Termux tablets with `< 200 MB` free space to GitHub Actions CI runners—the acoustic engine supports two interchangeable backends:

| Feature / Constraint | Option A: Zero-Storage WebAudio Synth | Option B: Headless `FluidSynth` `.wav` Stems |
| :--- | :--- | :--- |
| **Disk Footprint** | **`< 8 KB`** (pure JavaScript ESM, zero audio files) | **`5 MB – 35 MB`** (compact `.sf2` SoundFont + cached `.wav` loops) |
| **Acoustic Realism** | Clean sine/triangle overtone bells & filtered noise wind pads | Rich sampled acoustic instruments (felt piano, marimba, bowed strings) |
| **Artifact Mitigation** | Uses `120 Hz` high-pass mud cut, soft-knee limiting, and slow attack/release envelopes to prevent metallic comb-flutter | Sampled `.sf2` instruments eliminate oscillator phase-flutter; verified via offline Python LUFS-I & spectral-masking CI gates |
| **Execution Environment** | Pure browser (`file://`), Termux webview, or desktop without native packages | Termux (`pkg install fluidsynth`), Linux, or headless GitHub Actions CI |
| **Best Use Case** | Ultra-lightweight `ndh-mimeograph-engine-lite` (`< 150 KB` total budget) | Deep meditative study sessions and CI-verified downloadable zine/audio bundles |

### Hybrid Fallback Architecture
1. **Default Edge Mode (`< 150 KB`):** The thought board initializes with **Option A (Procedural WebAudio)**, using Q16.16 fixed-point envelope shaping (`clamp_i64`) so any browser opens immediately with zero external assets.
2. **Pre-Rendered Stem Mode (Optional Local Cache):** If local `.wav` stems (generated offline via `FluidSynth` + `SoX` `<= 680 Hz` low-pass mastering) are detected in `./audio/stems/`, the board seamlessly crossfades to sampled acoustic instruments while keeping `0 B` cloud egress.

---

## 4. Next Implementation Steps

1. **JSON Thought Board Schema (`boards/zen_constellation.json`):** Define a declarative schema linking A5 sticky-note tiles (`id`, `altitude`, `lane`, `rasa`, `pitch_hz`, `instrument`, `excerpt`) to deterministic Snap-Circuit state.
2. **Dual-Mode Audio Router (`src/board_audio.js`):** Implement the hybrid WebAudio + local `.wav` stem player with `clamp_i64` frequency bounds (`<= 680 Hz` mastering filter) and mute-by-default controls.
3. **Interactive Board View in `index.html`:** Render the Canopy / Bridge / Floor layout alongside the `WitnessLedger`, allowing operators to tap any constellation note to hear its corresponding instrument chime and inspect its sheaf tension.

