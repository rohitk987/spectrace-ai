# SpecTrace AI — 90-Second Demo Script

## Recording setup

- Use a 16:9 browser window at 1440 × 900 or larger and hide bookmarks/personal tabs.
- Start at the top of the page with the electric-motor sample selected.
- Keep the default motor seed and its three evidence-source filenames visible.
- Record the app and narration in one pass; add captions afterward.
- Do not imply that the curated demo files are being parsed live. Say “the prototype compiles the evidence pack” and distinguish the production OCR/LLM pipeline in the final architecture shot.
- Have the live prototype, public repository, and final deck URLs ready as end-card overlays.

## Timed narration and on-screen action

### 0:00–0:09 — The problem

**Screen:** Hero section. Pause on “Every attribute. Evidence attached.” Then scroll just enough to reveal the trust-problem strip.

**Narration:**

> Industrial product specs are scattered across datasheets, catalogs, images, and websites. The real challenge is not generating more text—it is knowing which value is safe to publish.

### 0:09–0:20 — The solution

**Screen:** Scroll into the enrichment workspace. Point to the thin motor seed and the three evidence-source cards.

**Narration:**

> SpecTrace AI is an evidence-first product data compiler. It turns a thin seed and supporting sources into a normalized record, while preserving where every claim came from.

### 0:20–0:31 — Run enrichment

**Screen:** Select **Enrich & validate product**. Let the four pipeline steps complete without cutting away.

**Narration:**

> The pipeline classifies the product schema, extracts evidence-backed claims, normalizes units and terminology, and runs deterministic consistency checks.

### 0:31–0:45 — Inspect the result

**Screen:** Hold on the motor result. Move the pointer across the readiness score and the four stat cards. Select **Synchronous speed** to show its claim ledger.

**Narration:**

> From three sources, the prototype produces eight verified attributes and one clearly labeled derivation. Here, synchronous speed is calculated from verified frequency and pole count—never disguised as a sourced fact.

### 0:45–1:02 — Explain and resolve the conflict

**Screen:** Select **Enclosure rating**. In the claim ledger, point first to `IP55` from the current manufacturer datasheet, then to `IP54` from the older distributor catalog. Select the recommended `IP55` resolution.

**Narration:**

> It also catches a material conflict: the current manufacturer sheet says IP55, while an older distributor catalog says IP54. Both candidates, locators, excerpts, and authority scores stay visible. A reviewer accepts the authoritative source, and that decision is recorded.

### 1:02–1:16 — Publishable output

**Screen:** Show the green publishable state and score of 96. Open **Commerce copy**, briefly show the grounded title and bullets, then open **JSON output** and select the JSON download button.

**Narration:**

> The record moves from review required to publishable. SpecTrace generates grounded commerce copy and system-ready JSON or CSV, with confidence, truth state, and source locators attached.

### 1:16–1:25 — Scale and architecture

**Screen:** Scroll to the architecture flow. Pan from input through AI/NLP and the trust layer to outputs.

**Narration:**

> In production, OCR and schema-constrained LLM extraction feed a deterministic trust layer, a persistent claim ledger, and connectors for PIM, ERP, and commerce platforms.

### 1:25–1:30 — Close

**Screen:** End on the four outcome cards or a clean end card with project name and submission URLs.

**Narration:**

> SpecTrace AI: from scattered specs to trusted product truth—every attribute, evidence attached.

## Shot list

| Time | Shot | Interaction | Proof point |
| --- | --- | --- | --- |
| 0:00–0:09 | Hero and problem strip | Slow scroll | Clear problem framing and evidence-first positioning |
| 0:09–0:20 | Input panel | Hover seed and source cards | Works from limited input and multiple source types |
| 0:20–0:31 | Processing state | Select enrich; wait for completion | Observable four-stage enrichment workflow |
| 0:31–0:45 | Structured record and derived claim | Point to stats; open synchronous speed | Normalized schema, confidence, provenance, deterministic derivation |
| 0:45–1:02 | Enclosure-rating claim ledger | Compare two cards; accept IP55 | Explainable conflict detection and human control |
| 1:02–1:16 | Publishable, commerce, and JSON views | Change tabs; download JSON | Commerce-ready and machine-ready output |
| 1:16–1:25 | Architecture section | Pan left to right | Credible path from MVP to scalable hybrid engine |
| 1:25–1:30 | Outcome cards/end card | No interaction | Memorable close and submission links |

## On-screen callouts for the edit

Use short overlays only where the UI needs emphasis:

1. `3 evidence sources → 10 normalized attributes`
2. `Derived ≠ sourced`
3. `Conflict surfaced, not hidden`
4. `82 → 96 publish readiness`
5. `JSON + CSV + grounded copy`

## End card

```text
SpecTrace AI
From scattered specs to trusted product truth.

LIVE MVP: https://spectrace-ai-industrial.goalie-soaking-2n.chatgpt.site
GITHUB:   https://github.com/rohitk987/spectrace-ai
DECK:     docs/SpecTrace-AI-Submission-Deck.pptx
```

## Presenter fallback notes

- If the processing animation has already completed, select the enrich button again; it can be replayed.
- If the wrong product pack appears, select **Electric motor** before continuing.
- If the evidence drawer is closed, select the **Enclosure rating** row.
- If the record is already publishable from a rehearsal, select another product and then return to **Electric motor** to reset its conflict state.
- If a download prompt interrupts the recording, show the JSON view without downloading and add “exportable JSON/CSV” as an overlay.
