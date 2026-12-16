# ⚠️ Preliminary Prototype — Untested in Field Conditions still under construction 🏗 

# `ndh-mimeograph-engine-lite`

**A `< 150 KB`, zero-float, zero-neural-network witness literature engine and counter-bureaucracy simulation for storage-constrained ARM64/Termux devices.**

`ndh-mimeograph-engine-lite` is the lightweight, weightless variant of [`Borealiscodes/ndh-mimeograph-engine`](https://github.com/Borealiscodes/ndh-mimeograph-engine). Designed specifically for constrained edge hardware (such as Android/Termux tablets with `< 500 MB` free storage where multi-gigabyte `.gguf` neural models risk storage lockups), it replaces statistical language model weights with a **deterministic Rust/WASM & integer Snap-Circuit ("mock LLM")**.

---

## 1. Epistemic Status: Untested & Primitive by Design

**This repository is an early, unvalidated prototype.** It has not been field-tested by external human rights defenders, and its current rule engine (`DIR-402`, `DIR-409`) and output registers (`ARCHIVIST`, `SAMIZDAT`) are intentionally primitive—currently routing through a 24-slot deterministic matrix (`clause_select_u16`).

### Why This Preliminary Build Still Matters
Even in its minimal state, this prototype proves four critical architectural claims without a single megabyte of neural weights:
1. **Zero-Weight Epistemic Restraint:** Missing or contradicted cross-jurisdictional records ($H^1 \neq 0$) are flagged verbatim as `UNESTABLISHED` rather than smoothed over or hallucinated.
2. **Extreme Edge Sovereignty (`< 150 KB`, `0 B` Egress):** Runs locally via `file://`, Termux, or a local loopback server with zero external dependencies, zero floating-point drift (`FP_OPS = 0`), and `< 15 MB` peak RAM.
3. **Immutable Archival Custody:** Every committed record (`POP`) is hash-chained in an append-only `WitnessLedger` DAG and exportable as a self-contained, XSS-escaped offline HTML zine.
4. **Module 07 & 08 Accessibility Parity:** Pairs state transitions with a 5-cell Unicode Braille tension bar (`U+2800`–`U+28FF`), `aria-live="polite"` teleprinter updates, and a WebAudio beacon strictly clamped to `<= 850 Hz`.

---

## 2. Not a Legal Advice Tool — And No Neural Network Is Attached

**`ndh-mimeograph-engine-lite` contains zero neural networks, zero transformer weights, and zero statistical token predictors.** Every output is produced by deterministic integer arithmetic (`Q16.16`), bitmask rule evaluation (`checkpoint_eval_u32`), and verified template slot assembly.

Furthermore, the lexical guard (`BANNED_SEQUENCES` / `SubwordPrefixTrieMasker`) **explicitly bans corporate LLM legal-advice disclaimers** (such as *"I cannot provide legal advice"*, *"As an AI"*, or *"consult a licensed attorney"*). Those phrases are prohibited because:
* **This software does not give legal advice:** It is an offline archival ledger and counter-bureaucratic simulation engine, not a legal counsel substitute.
* **Simulated authority is a bug:** Cloud LLMs inject boilerplate legal disclaimers to perform institutional gatekeeping while still statistically guessing over missing facts. Banning those phrases enforces honesty about what the machine actually is: a deterministic duplicating press under human control (`advisory_only: true`, `authorizes_device_install: false`).

---

## 3. What This Architecture Reveals About LLMs

Building a weightless "mock LLM" alongside full-weight steering harnesses exposes two important truths about modern Large Language Models:

1. **Frontier LLMs Confuse Smoothing with Understanding:** When confronted with fragmented trauma, whistleblower retaliation, or conflicting court and agency records across borders, cloud-hosted models default to *procedural containment*—reducing lived testimony to narrow institutional boxes or interpolating missing details to sound coherent.
2. **Epistemic Guardrails Belong in the Substrate, Not the Weights:** You do not need a 7B-parameter neural network to refuse fabrication, preserve contradictions ($H^1 \neq 0$), or switch between a literal archival register and a deadpan satirical register. Separating **immutable state custody (`Ledger 1`)** from **read-only commentary (`Ledger 2`)** demonstrates that epistemic integrity is a property of deterministic state machines, not neural scale.

---


## 4. Related Projects & Upstream Lineage

`ndh-mimeograph-engine-lite` builds directly upon open-source sovereign computing research and offline human rights tooling:

* **The 8b Project (`8b-is` / `kin.8b.is`):** Upstream architectural and governance lineage. This prototype directly adopts the 8b Project's zero-float `#![no_std]` Rust execution model (`FP_OPS = 0`), strict Dual-Ledger separation (`Ledger 1` immutable state vs. `Ledger 2` read-only projection), `MEM8` cryptographic hash-chaining, deterministic `PHX 0x62` reasoning seals, and explicit human-sovereignty governance invariants (`advisory_only: true`, `authorizes_device_install: false`).
* **Hardware-Verified Capsule Registry (`g8t.is`) & `spherepop-llm`:** Reuses six hardware-verified Crown #1 integer capsules (`clamp_i64`, `fx_sqrt_q16`, `dyad_rne_shr16_i64`, `believes_spherepop_pop_u64`, `ayeos_g8t_snap_v2_seal`, `no_space_before`) alongside SpherePOP `POP`/`BIND`/`REFUSE` event-history semantics.
* **Offline Human Rights Documentation ([Tella](https://tella.app), [Uwazi](https://uwazi.io)):** Complements encrypted field documentation tools by preserving unreconciled cross-agency contradictions ($H^1 \neq 0$) via cellular sheaves rather than normalizing records into single-schema databases.
* **Procedural Counter-Bureaucracy (*Papers, Please*) & Generative Grammars ([Tracery](https://github.com/galaxykate/tracery)):** Adapts checkpoint rule-cross-examination and deterministic, non-neural template expansion to archival custody and bureaucratic satire.

---

## 5. Architecture Overview

| Component | File | Responsibility & Invariant |
| :--- | :--- | :--- |
| **Rust Snap-Circuit** | `crates/mimeograph-lite/src/lib.rs` | `#![no_std]`, `#![forbid(unsafe_code)]` integer capsules (`checkpoint_eval_u32`, `clause_select_u16`, `snap_circuit_step`). |
| **JS Integer Bridge** | `src/deterministic_bridge.js` | Bit-exact `BigInt` mirror of the Snap-Circuit + `BANNED_SEQUENCES` lexical guard. |
| **Standalone Desk** | `index.html` | Self-contained browser/Termux UI (`file://` compatible), Braille bar, `<= 850 Hz` WebAudio, and offline `.html` zine compiler. |
| **Invariant Tests** | `test/lite_invariants.test.js` | Zero-dependency `node --test` suite verifying `UNESTABLISHED` guards, XSS escaping, and register routing. |

---

## 6. Roadmap: Next Steps for Gameplay & Dynamic Templates

To evolve this preliminary prototype from a 24-slot desk into a full interactive counter-bureaucracy engine, development will focus on two major upgrades:

### Phase A: *Papers, Please*-Style Gameplay Loop
1. **Multi-Day Shifting Rulebooks (`src/campaign_rules.js`):** Replace static `DIR-402` / `DIR-409` dropdowns with a multi-day campaign engine where administrative directives mutate between turns (e.g., sudden changes to allowable proof, retroactive citizenship rules, or conflicting consular stamps).
2. **Interactive Discrepancy Linking (Visual `BIND` Mechanic):** Allow the operator to click two conflicting fields across separate documents (e.g., a sworn affidavit date vs. an agency denial timestamp) to manually construct a cellular sheaf edge $e = (u \to v)$ and compute live coboundary tension $\delta_e(x)$.
3. **Resource & Heat Scarcity:** Introduce deterministic Q16.16 metabolic budgets (storage space, battery/fuel ticks, and administrative scrutiny) so every archival `POP` or `SAMIZDAT` zine print carries tactical trade-offs.
4. **Persistent Local Sessions:** Add encrypted/JSON snapshot import-export so multi-day campaigns and witness ledgers persist across Termux browser restarts with `0 B` network egress.

### Phase B: Advanced Dynamic Templates (Deterministic Grammar Engine)
1. **Composable Slot & Recursive Grammar Expansion:** Upgrade the 24 static strings in `CLAUSE_TEMPLATES` to a deterministic, Tracery-style recursive grammar engine driven by seeded integer PRNGs (`ayeos_g8t_snap_v2_seal`), allowing hundreds of context-sensitive `ARCHIVIST` and `SAMIZDAT` variations while remaining 100% replay-reproducible.
2. **Multi-Stalk Diff & Contradiction Tables:** Automatically render side-by-side HTML comparison tables inside exported zines whenever $H^1 \neq 0$, pairing verbatim survivor quotes against exact statutory citations and agency contradictions.
3. **WASM Compilation (`wasm32-unknown-unknown`):** Compile `crates/mimeograph-lite` into a `< 15 KB` `.wasm` binary loaded directly by `index.html` so Rust and browser execution share identical compiled machine code.

---

## 7. Quickstart (Termux / Linux / Browser)

```bash
# 1. Run deterministic invariant tests (Node.js 20+, zero npm install)
node --test

# 2. Launch the offline desk on Termux or local workstation
python3 -m http.server 8820 --bind 127.0.0.1
# Open http://127.0.0.1:8820 (or open index.html directly via file://)
```

---

## 8. Acknowledgements & Attribution

* **Upstream Core & Governance Architecture:** Special acknowledgement to the **8b Project (`8b-is` / `kin.8b.is`)** for pioneering the zero-float integer substrate, Dual-Ledger firewall, `MEM8` receipt chaining, and human-in-the-loop governance boundaries that make weightless, verifiable edge execution possible without cloud surveillance.
* **Capsule Verification & Event Calculus:** Acknowledgement to the **`g8t.is`** verified capsule registry and **Flyxion (`spherepop-llm`)** for the deterministic fixed-point primitives and `POP`/`BIND`/`REFUSE`/`Collapse` event-history formalism.
* **Maintainer & Author:** Borealis Serenity Hedling (`Borealiscodes`) — MIT License (code) / CC-BY-4.0 (preprints and archival schemas).
