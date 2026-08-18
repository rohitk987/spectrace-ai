# SpecTrace AI — Detailed Two-Minute Demo Script

## Recording setup

- Use the supplied 4K capture sequence at 3840 × 2160.
- Use a confident, warm, restrained delivery; credibility should come from specificity rather than a promotional tone.
- Pause clearly around the derived-value example, the IP55/IP54 comparison, and the demo-versus-production distinction.
- Do not imply that the curated demo files are parsed live. The prototype compiles a curated evidence pack; production OCR and schema-constrained extraction are shown in the architecture section.
- Keep the live prototype, public repository, and project deck URLs available on the closing frame.

## Timed narration and on-screen action

### 0:00–0:12 — The trust problem

**Screen:** Hero and trust-problem section.

**Narration:**

> Industrial specifications are scattered across datasheets, catalogs, nameplates, and web pages. Generating text is easy. The hard part is proving each value is accurate, current, and safe to publish.

### 0:12–0:27 — Limited input with traceable evidence

**Screen:** Thin AXM-100L-4 motor seed and the three evidence sources.

**Narration:**

> SpecTrace AI is a product data compiler. We begin with a thin AXM one-hundred-L-four motor seed—power, efficiency, pole count, and voltage—plus three evidence sources. Each source keeps its type, locator, excerpt, and authority.

### 0:27–0:46 — Hybrid enrichment and deterministic validation

**Screen:** Four-stage enrichment pipeline and structured motor result.

**Narration:**

> The workflow selects a category schema, compiles evidence-backed claims, normalizes units, and runs required-field and cross-source checks. For example, fifteen-hundred RPM synchronous speed is explicitly labeled derived from verified frequency and pole count. This browser MVP uses curated packs; production OCR and language-model extraction appear later.

### 0:46–1:04 — Explainable conflict handling

**Screen:** Enclosure-rating claim ledger with both candidate values visible.

**Narration:**

> Now the trust layer finds a material disagreement. The current manufacturer datasheet reports IP fifty-five; an older distributor catalog reports IP fifty-four. SpecTrace never averages or hides them. It presents both excerpts, page locators, extraction rules, and authority scores—ninety-eight versus seventy-four—for review.

### 1:04–1:18 — Human decision and publish gate

**Screen:** Accept IP55, then show the publishable state and readiness score.

**Narration:**

> The reviewer accepts the current manufacturer’s IP fifty-five value. Readiness rises from eighty-two to ninety-six, making the record publishable. The demo updates the export; a production claim ledger would persist this evidence-backed decision.

### 1:18–1:29 — Grounded commerce copy

**Screen:** Commerce-copy tab with generated title, description, and selling points.

**Narration:**

> Approved facts generate the title, description, and selling points. The safe-publish policy excludes conflicted or unsupported technical claims, keeping commerce copy grounded in the reviewed record.

### 1:29–1:41 — System-ready export

**Screen:** JSON output and export controls.

**Narration:**

> The record exports as JSON or CSV. Attributes carry normalized values, confidence, truth state, and provenance, giving downstream PIM, ERP, and commerce systems data to evaluate rather than blindly trust.

### 1:41–2:07 — Production architecture and close

**Screen:** Architecture and impact sections, ending on the SpecTrace AI message.

**Narration:**

> Production OCR and schema-constrained models would create typed claims linked to evidence spans. Deterministic rules validate them; humans resolve uncertainty; connectors deliver approved records to enterprise systems. This app demonstrates the review experience with curated data, while its metrics remain targets, not measured results. SpecTrace AI: every attribute, evidence attached.

## Shot list

| Time | Shot | Interaction | Proof point |
| --- | --- | --- | --- |
| 0:00–0:12 | Hero and problem | Slow restrained movement | Trust and provenance problem |
| 0:12–0:27 | Thin input and sources | Hold on seed and source cards | Limited input with source metadata |
| 0:27–0:46 | Processing and structured result | Show pipeline and derived value | Hybrid AI plus deterministic validation |
| 0:46–1:04 | Conflict evidence | Compare IP55 and IP54 | Evidence, locators, rules, and authority |
| 1:04–1:18 | Resolution | Accept IP55 | Human control and publish gate |
| 1:18–1:29 | Commerce copy | Open copy view | Grounded content generation |
| 1:29–1:41 | JSON output | Open export view | System-ready truth and provenance |
| 1:41–2:07 | Architecture and close | Pan across architecture | Honest path from curated MVP to scale |

## On-screen callouts

1. `Every claim must be safe to publish`
2. `Source + locator + excerpt + authority`
3. `1,500 RPM stays labeled derived`
4. `IP55 vs IP54 — never averaged away`
5. `82 → 96 publish readiness`
6. `Grounded copy from approved facts`
7. `JSON + CSV with truth state and provenance`
8. `Curated MVP today; scalable architecture next`

## Voice specification

- Voice: Microsoft Mark, en-US OneCore.
- Source audio: 48 kHz, 16-bit, mono PCM WAV.
- Delivery: approximately 138 words per minute with a one-semitone lower pitch.
- Technical pronunciations are explicitly controlled for AXM-100L-4, IP55, IP54, RPM, JSON, CSV, PIM, ERP, OCR, and MVP.

## End card

```text
SpecTrace AI
From scattered specs to trusted product truth.

LIVE MVP: https://spectrace-ai-industrial.goalie-soaking-2n.chatgpt.site
GITHUB:   https://github.com/rohitk987/spectrace-ai
DECK:     docs/SpecTrace-AI-Submission-Deck.pptx
```

## Presenter fallback notes

- If the processing animation has completed, select the enrich button again.
- If the wrong pack appears, select **Electric motor**.
- If the evidence drawer is closed, select **Enclosure rating**.
- If the record is already publishable, switch products and return to **Electric motor** to reset the conflict.
- If a download prompt interrupts a live rehearsal, show the JSON view without downloading.
