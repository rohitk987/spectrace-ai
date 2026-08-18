# SpecTrace AI

**Evidence-first product intelligence for industrial commerce.**

SpecTrace AI turns a thin product seed and scattered technical evidence into a normalized, reviewable, commerce-ready product record. Instead of presenting AI output as unquestioned truth, it keeps an evidence trail for every attribute, applies deterministic validation rules, surfaces conflicts, and leaves material publishing decisions with a human reviewer.

> Hackathon prototype status: the current application is an interactive, client-side MVP built around three curated evidence packs (motor, pump, and sensor). It demonstrates the end-to-end review experience, deterministic derivations, conflict resolution, grounded copy, and JSON/CSV export. OCR, live web retrieval, LLM inference, persistent storage, and batch processing are represented in the production architecture and are not executed by this browser demo.

## Submission links

The live MVP, public source repository, organizer-template deck, and bundled demo are ready.

| Deliverable | Link |
| --- | --- |
| Live working prototype | **[Open SpecTrace AI](https://spectrace-ai-industrial.goalie-soaking-2n.chatgpt.site)** |
| Public GitHub repository | **[github.com/rohitk987/spectrace-ai](https://github.com/rohitk987/spectrace-ai)** |
| Demo video | **[Watch or download the detailed 4K demo](docs/SpecTrace-AI-Demo.mp4)** |
| Project deck (mandatory organizer template) | **[Download the submission deck](docs/SpecTrace-AI-Submission-Deck.pptx)** |

Build the final deck from the organizer's [mandatory presentation template](https://docs.google.com/presentation/d/1J8l3nQIowqHNI5NC_cAtSn285CmKhOPSbMfLCjQvGU0/export/pptx); do not substitute a different slide theme.

### Submission checklist

- [x] Live, interactive MVP deployed.
- [x] Core enrichment, evidence review, conflict resolution, and export flow demonstrated.
- [x] Demo video recorded and included in the repository.
- [x] Architecture, evaluation plan, and reproducible local setup documented.
- [x] MIT license included.
- [x] Publish this source tree to a public GitHub repository.
- [x] Export the final organizer-template deck and include it in the repository.

## The problem

Industrial product information is fragmented across manufacturer datasheets, distributor catalogs, nameplates, images, websites, and legacy PIM/ERP exports. The same attribute may appear under different names or units, be missing altogether, or disagree between sources. A plausible-sounding generated description is not enough: one wrong voltage, protection class, connection size, or operating limit can create returns, compliance exposure, and unsafe product selection.

Teams therefore spend substantial manual effort on four connected jobs:

1. Converting unstructured documents into a consistent product schema.
2. Normalizing units, terminology, enumerations, and taxonomy.
3. Checking whether values agree with source evidence and domain rules.
4. Producing publishable records and copy without losing provenance.

## The solution

SpecTrace treats enrichment as a **product data compiler**:

```mermaid
flowchart LR
    A["Thin product seed"] --> B["Classify product and schema"]
    S["PDF, image, catalog, web source"] --> C["Extract claims and evidence"]
    B --> C
    C --> D["Normalize units and terminology"]
    D --> E["Validate rules and compare sources"]
    E --> F{"Material conflict?"}
    F -- Yes --> G["Human evidence review"]
    G --> H["Record decision"]
    F -- No --> I["Publish gate"]
    H --> I
    I --> J["PIM record, commerce copy, JSON, CSV, API"]
```

The working MVP demonstrates this flow with three industrial categories:

- **Electric motor:** model-code parsing, electrical and mechanical attributes, synchronous-speed derivation, and an IP55/IP54 source conflict.
- **Centrifugal pump:** flow-unit normalization, connection roles, pressure/head checks, and a 110 °C/90 °C source conflict.
- **Inductive proximity sensor:** electrical, mechanical, connection, and environment attributes with a PNP/NPN variant conflict.

## Why SpecTrace is different

- **Evidence is a first-class object.** Each displayed claim links to a source, source type, locator, excerpt, extraction rule, and authority score in the claim ledger.
- **Hybrid intelligence beats unconstrained generation.** AI/NLP is intended for document understanding and candidate extraction; formulas, unit conversions, required-field checks, enumerations, and publish policy remain deterministic.
- **Conflicts are visible, not averaged away.** Credible disagreements are promoted to review tasks with both candidate values and their sources.
- **Derived values are labeled.** For example, the motor's 1,500 rpm synchronous speed is calculated from verified 50 Hz and four-pole inputs and shown as `derived`, not misrepresented as directly sourced.
- **Human decisions stay auditable.** The reviewer chooses the authoritative value, after which the record becomes publishable and the decision can be persisted to a production audit trail.
- **Commerce copy is grounded in structured claims.** Unsupported or unresolved attributes are intended to be excluded by the production safe-publish policy.
- **One schema pipeline can scale.** Category schemas, extraction prompts, normalization maps, and rule packs are modular, allowing the same engine to serve one SKU or a catalog job.

## Working prototype

### What is functional now

- Switch among motor, pump, and sensor evidence packs.
- Edit a sparse product seed; simple seed detection routes to a matching demo category.
- Attach up to four local filenames to represent additional evidence sources.
- Run a visible four-stage enrichment sequence.
- Inspect normalized attributes, truth state, confidence, source locators, excerpts, rules, and authority scores.
- Review a material source conflict and accept either supported value.
- See publish readiness change after resolution (the motor moves from 82 to 96).
- View evidence-grounded title, description, and selling points.
- Download the structured record as JSON or CSV and copy commerce text.

### Honest MVP boundary

The current source files and uploaded files are not parsed or sent to a model. Product packs and evidence snippets are curated in `app/page.tsx`, while the short animation makes the intended pipeline observable. Exports contain the selected record's current truth states. Before a conflict is resolved, the JSON explicitly reports `state: "review_required"` and the conflicted attribute remains labeled `status: "conflict"`; downstream systems should not treat that record as approved. In production, the publish gate described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) would block or omit unresolved claims according to policy.

## Try the motor demo

1. Open the application and scroll to **Working prototype**.
2. Keep **Electric motor — AXM-100L-4** selected.
3. Select **Enrich & validate product** to run the pipeline.
4. Review the result: 8 verified fields, 1 deterministic derived value, 1 material conflict, and 3 linked sources.
5. Open **Enclosure rating** in the structured record.
6. Compare `IP55` from the current manufacturer datasheet with `IP54` from the older distributor catalog.
7. Accept the recommended `IP55` value. Publish readiness rises from 82 to 96 and the record becomes **Publishable**.
8. Open **Commerce copy**, then **JSON output**. Download JSON or CSV to demonstrate handoff to commerce systems.

The exported example before review is committed at [examples/sample-enriched-record.json](examples/sample-enriched-record.json). A timed presentation is available in [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md).

## Architecture

The production design separates probabilistic extraction from deterministic trust controls:

| Layer | Responsibility | Proposed production components |
| --- | --- | --- |
| Ingestion | Accept seed text, PDFs, images, URLs, and catalog jobs | REST API, object storage, malware scan, job queue |
| Document intelligence | OCR, layout parsing, table extraction, page/region locators | Python workers, OCR/layout models, document parsers |
| AI/NLP | Classify category, resolve identity, extract typed claim candidates and evidence | LLM with structured output, NLP, taxonomy embeddings, prompt/version registry |
| Trust layer | Normalize units/enums, check formulas and category rules, compare sources | Python rules service, ontology/unit library, evidence graph |
| Decision layer | Calculate confidence/readiness, prioritize conflicts, capture review actions | Claim ledger, policy engine, reviewer UI, immutable audit events |
| Delivery | Publish approved data and grounded copy | PIM/ERP/e-commerce connectors, JSON/CSV, webhooks, APIs |

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full hybrid AI/rules design, data contracts, scale path, security controls, and evaluation approach.

## Technology stack

The project uses modern web and cloud-ready technologies while mapping directly to the recommended AI/ML categories in the challenge brief.

### Implemented in this prototype

| Area | Technology | Use |
| --- | --- | --- |
| Web technologies | React 19, TypeScript, HTML/CSS | Interactive enrichment and review workspace |
| Application framework | vinext 1 beta on Vite 8 | React application routing, development, and production build |
| Cloud technologies | Cloudflare Vite plugin and Worker entry point | Edge-compatible build/deployment path |
| Data processing | Typed in-memory product/evidence model | Normalized attributes, scoring, conflict state, exports |
| Automation | Browser-side workflow and deterministic calculations | Category routing, readiness transition, JSON/CSV generation |
| Open source | React, Vite, vinext, TypeScript | Reproducible local implementation |

### Production extension

| Brief category | Planned use |
| --- | --- |
| AI/ML and Generative AI | Product classification, schema mapping, candidate extraction, grounded copy generation |
| LLMs, NLP, and prompt engineering | Structured claim extraction with evidence spans, prompt/version evaluation, taxonomy matching |
| Python and ML frameworks | OCR/document workers, confidence calibration, rule execution, offline evaluation |
| Data processing | Table recovery, unit normalization, entity resolution, deduplication, batch pipelines |
| APIs and automation frameworks | Asynchronous jobs, review webhooks, PIM/ERP connectors, catalog reprocessing |
| Cloud technologies | Queue-backed workers, object storage, managed database, observability, autoscaling |
| Java (optional enterprise connector) | Integration adapter where an existing PIM/ERP ecosystem requires a JVM service |

## Local setup

### Prerequisites

- Node.js `>=22.13.0`
- npm (included with Node.js)

### Run locally

Clone the public repository, then run these commands:

```bash
git clone https://github.com/rohitk987/spectrace-ai.git
cd spectrace-ai
npm ci
npm run dev
```

Open the local URL printed by the development server.

### Quality commands

```bash
npm run lint
npm run build
```

`npm run start` serves the built application. The `db:generate` script is available for the future Drizzle-backed claim ledger; the current interactive demo does not require a database.

## Evaluation plan and targets

Metrics are split into **demo invariants** that can be checked today and **production targets** that require a labeled, representative test set. This prevents aspirational numbers from being presented as measured results.

| Metric | Definition | Current demo / target |
| --- | --- | --- |
| Provenance coverage | Exported attributes with at least one source locator ÷ exported attributes | **Demo: 100%** across the curated packs |
| Truth-state coverage | Exported attributes carrying verified, derived, conflict, or missing state | **Demo: 100%** |
| Required-attribute completeness | Populated required fields ÷ category-required fields | **Production target: >90%** |
| Exact attribute accuracy | Correct normalized values ÷ labeled attribute values | **Production target: ≥95%** on critical fields; report by category |
| Conflict recall | Known material disagreements surfaced ÷ all labeled disagreements | **Production target: ≥95%** |
| Unsupported-claim rate | Exported technical claims without acceptable evidence | **Production target: 0%** under safe-publish policy |
| Human acceptance rate | Suggested resolutions accepted without edit ÷ reviewed suggestions | **Production target: ≥85%** |
| Enrichment latency | Time from accepted input to review-ready record | **Production target: <3 minutes/SKU at p95** |
| Reviewer efficiency | Median active review time compared with manual baseline | **Production target: ≥60% reduction** |

A production evaluation set should include at least 200 SKUs per priority category, multiple source types, deliberately seeded unit/variant conflicts, and blinded expert labels. Report macro and per-category precision/recall, calibration error, and p50/p95 latency; never evaluate only on the three demo records.

## Demo and judging flow

For a concise submission video:

1. Establish the trust problem.
2. Run the motor pack from a thin seed.
3. Show normalized, traced, and derived fields.
4. Inspect and resolve the IP55/IP54 disagreement.
5. Show the readiness transition and grounded commerce output.
6. Export JSON to prove the result is system-ready.

Use the complete [detailed two-minute demo script](docs/DEMO_SCRIPT.md) and the organizer-provided presentation template for the project deck.

## Project structure

```text
.
├── app/
│   ├── page.tsx                 # Interactive prototype, demo records, review/export logic
│   ├── globals.css              # Responsive visual system and workspace styling
│   └── layout.tsx               # Application metadata and root layout
├── docs/
│   ├── ARCHITECTURE.md          # Current MVP and future production design
│   ├── DEMO_SCRIPT.md           # Detailed narration and shot list
│   ├── SpecTrace-AI-Demo.mp4    # 4K submission-ready prototype walkthrough
│   └── SpecTrace-AI-Submission-Deck.pptx
├── examples/
│   └── sample-enriched-record.json
├── LICENSE                      # MIT license
├── worker/index.ts              # Cloudflare-compatible application entry point
├── vite.config.ts               # vinext/Vite/Cloudflare configuration
├── package.json                 # Scripts, runtime version, and dependencies
└── README.md                    # Submission overview and setup
```

## Suggested roadmap

1. Replace curated packs with a secured upload/URL ingestion API and object storage.
2. Add OCR and layout-aware table extraction with page/region citations.
3. Introduce schema-constrained LLM extraction and category-specific rule packs.
4. Persist product, claim, evidence, review, and policy-version records.
5. Enforce a server-side safe-publish gate and signed audit trail.
6. Add batch catalog jobs, deduplication, incremental reprocessing, and connectors.
7. Run the labeled evaluation plan, calibrate thresholds, and monitor drift.

## License and data note

This repository is released under the [MIT License](LICENSE). The product names, manufacturers, model numbers, source excerpts, and values in the demo are synthetic, curated prototype data intended to demonstrate the workflow; they should not be used for real equipment selection or safety decisions.
