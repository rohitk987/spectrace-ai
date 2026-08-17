# SpecTrace AI Architecture

## 1. Design goal

SpecTrace AI converts incomplete industrial product inputs into structured product intelligence without treating probabilistic model output as authoritative. The architecture deliberately separates:

- **AI/NLP tasks**, where ambiguity and document understanding matter: classification, entity resolution, table interpretation, typed claim extraction, and grounded copy drafting.
- **Deterministic tasks**, where repeatability matters: schema enforcement, unit conversion, enum mapping, cross-field formulas, evidence requirements, policy checks, and publishing decisions.
- **Human judgment**, where credible sources disagree or a safety-critical claim remains uncertain.

The invariant is simple: **a technical claim cannot silently move from suggestion to published truth**.

## 2. Current prototype versus production design

### Current interactive MVP

The shipped prototype is a React/TypeScript client application. Its product records, evidence excerpts, rules, authority scores, and commerce copy are curated in `app/page.tsx`. It provides:

- three representative industrial categories;
- a visible four-stage pipeline simulation;
- normalized attribute and confidence views;
- per-claim provenance inspection;
- deterministic example derivations;
- material-conflict review and resolution;
- publish-readiness transitions; and
- JSON, CSV, and copy-to-clipboard outputs.

It does **not** currently parse an uploaded document, call an LLM, fetch a URL, save review decisions, or process a batch. File selection changes the displayed evidence filenames only. These capabilities belong to the production architecture below.

### Proposed production system

```mermaid
flowchart LR
    subgraph Sources["Product information sources"]
        T["Thin text / SKU"]
        D["PDF / office document"]
        I["Image / nameplate"]
        W["Approved web source"]
        C["Catalog feed"]
    end

    subgraph Edge["API and ingestion"]
        API["Authenticated ingestion API"]
        OBJ["Versioned object storage"]
        Q["Job queue"]
    end

    subgraph Intelligence["Document + AI intelligence"]
        OCR["OCR, layout, table parser"]
        ID["Identity and taxonomy router"]
        EXT["Schema-constrained claim extractor"]
        COPY["Grounded copy generator"]
    end

    subgraph Trust["Deterministic trust layer"]
        NORM["Units, enums, terminology"]
        RULES["Category and cross-field rules"]
        MATCH["Cross-source reconciliation"]
        SCORE["Confidence and readiness"]
        POLICY["Safe-publish policy"]
    end

    subgraph Records["Persistent product truth"]
        LEDGER["Claim and evidence ledger"]
        AUDIT["Review and policy audit events"]
        VIEW["Materialized product record"]
    end

    subgraph Delivery["Review and delivery"]
        UI["Reviewer workspace"]
        OUT["JSON / CSV / API / webhook"]
        PIM["PIM / ERP / commerce"]
    end

    T --> API
    D --> API
    I --> API
    W --> API
    C --> API
    API --> OBJ
    API --> Q
    Q --> OCR
    OBJ --> OCR
    OCR --> ID
    ID --> EXT
    EXT --> NORM
    NORM --> RULES
    RULES --> MATCH
    MATCH --> SCORE
    EXT --> LEDGER
    OCR --> LEDGER
    SCORE --> LEDGER
    LEDGER --> UI
    UI --> AUDIT
    AUDIT --> VIEW
    LEDGER --> POLICY
    VIEW --> POLICY
    POLICY --> COPY
    POLICY --> OUT
    COPY --> OUT
    OUT --> PIM
```

## 3. End-to-end pipeline

### Stage 1 — Ingest and version

1. Accept one SKU or a batch manifest containing seed text, approved URLs, files, and source metadata.
2. Authenticate the caller, validate content type and size, scan uploads, and calculate a content hash.
3. Store the immutable source object and metadata; never overwrite the prior version.
4. Return a job ID immediately and enqueue document work, making retries safe with an idempotency key.

Every source receives a stable `source_id`, version, acquisition timestamp, authority class, and usage policy. Authority is a policy input, not a model guess—for example, a current manufacturer datasheet normally outranks an older distributor listing.

### Stage 2 — Recover document structure

Document workers select the appropriate parser:

- text extraction for machine-readable PDFs;
- OCR for scans and nameplates;
- layout detection for headings, key/value regions, and reading order;
- table reconstruction with row and column headers; and
- web extraction limited to allowlisted or user-approved domains.

The output is a collection of addressable evidence spans. A span stores page, table/cell or bounding box, extracted text, OCR confidence, parser version, and a pointer to the immutable source. This makes a citation reproducible even after a later source version arrives.

### Stage 3 — Resolve identity and category schema

The identity service combines deterministic keys and AI/NLP:

- exact and normalized manufacturer/model/SKU matches;
- model-code parsing and alias dictionaries;
- taxonomy candidates from embeddings or a classifier; and
- duplicate/variant risk detection.

The selected category controls a versioned schema: attribute type, cardinality, unit dimension, valid enumerations, whether a field is required or safety-critical, and the applicable rule pack. Low-confidence identity or variant collisions enter review before attribute publishing.

### Stage 4 — Extract typed claim candidates

The LLM receives only the relevant evidence chunks plus the selected schema. It returns schema-constrained JSON, not prose. Each candidate includes:

```json
{
  "attribute_id": "ip_rating",
  "raw_value": "IP55",
  "normalized_value": "IP55",
  "source_id": "src_manufacturer_datasheet_v3",
  "evidence_span_id": "span_page_2_protection",
  "extraction_method": "llm_structured_output",
  "model_confidence": 0.91,
  "prompt_version": "motor-extract-7"
}
```

The prompt requires abstention when the value is absent, distinguishes product-level values from family or accessory values, and cannot create a claim without an evidence span. Output validation rejects unknown attributes, invalid types, impossible locators, and quotations that do not match the stored span.

### Stage 5 — Normalize and derive

The normalization service maps:

- units to canonical units while preserving the raw value;
- spelling and punctuation variants to controlled enums;
- aliases such as `r/min` and `rpm`;
- ranges, tolerances, and operating conditions to typed structures; and
- locale-specific decimal and thousands separators.

Derived values are created only by versioned deterministic rules. For the demo motor:

```text
synchronous_speed_rpm = 120 × frequency_hz ÷ pole_count
                      = 120 × 50 ÷ 4
                      = 1,500 rpm
```

Its truth state is `derived`, and it carries links to both input claims and `rule_id: MOTOR-004`. It is never labeled as directly observed evidence.

### Stage 6 — Validate and reconcile

Rules run at several levels:

- **Field:** type, range, unit dimension, allowed enumeration, format.
- **Cross-field:** formula consistency, rated versus maximum relationships, electrical connection compatibility.
- **Identity:** model code versus extracted frame, pole count, connection, or variant.
- **Source:** valid date/version, source authority, duplicate evidence, family-versus-SKU scope.
- **Completeness:** category-required and channel-required attributes.
- **Conflict:** materially different normalized values supported by independent credible evidence.

The engine does not collapse a credible conflict into a weighted average. It stores all supported candidates, designates a recommendation when policy permits, and creates a review item with a reason code.

### Stage 7 — Score readiness and review

Confidence is calibrated from observable signals rather than displayed model confidence alone. A production implementation can train a category-specific calibrator using:

- extraction and OCR confidence;
- source authority and freshness;
- exactness of the evidence span;
- agreement among independent sources;
- normalization ambiguity;
- rule outcomes;
- identity/variant certainty; and
- whether the value is observed, deterministic-derived, or human-approved.

Publish readiness is a policy score, not a probability of truth. Critical blockers override the numeric score. For example:

```text
publishable =
  identity_resolved
  AND all_required_fields_satisfied
  AND no_unresolved_material_conflicts
  AND no_failed_critical_rules
  AND every_publishable_claim_has_acceptable_evidence
```

A reviewer sees the candidate values and evidence side by side, selects or edits a value, chooses a reason, and optionally adds a note. The decision event stores reviewer identity, timestamp, prior and accepted candidate IDs, source/policy/rule versions, and the resulting record version.

### Stage 8 — Generate and deliver

Grounded commerce copy is generated from the approved materialized record, not from raw source documents. A post-generation verifier checks that every technical statement maps to an approved claim and rejects unsupported numbers or specifications.

Delivery options include:

- versioned JSON and CSV downloads;
- synchronous record retrieval;
- completion and review-required webhooks;
- bulk catalog export;
- PIM, ERP, marketplace, and e-commerce connectors; and
- delta feeds containing only changed approved claims.

## 4. Core data model

```mermaid
erDiagram
    PRODUCT ||--o{ PRODUCT_VERSION : has
    PRODUCT_VERSION ||--o{ CLAIM : contains
    ATTRIBUTE_SCHEMA ||--o{ CLAIM : types
    SOURCE ||--o{ SOURCE_VERSION : has
    SOURCE_VERSION ||--o{ EVIDENCE_SPAN : contains
    CLAIM ||--o{ CLAIM_EVIDENCE : supported_by
    EVIDENCE_SPAN ||--o{ CLAIM_EVIDENCE : supports
    CLAIM ||--o{ RULE_RESULT : evaluated_by
    CLAIM ||--o{ REVIEW_DECISION : resolved_by
    ENRICHMENT_JOB ||--o{ PRODUCT_VERSION : produces
    POLICY_VERSION ||--o{ PRODUCT_VERSION : gates
```

Important records:

- `Product`: stable commercial identity.
- `ProductVersion`: immutable snapshot and publish state.
- `Claim`: attribute candidate, normalized value, truth state, confidence, and lineage.
- `EvidenceSpan`: exact source locator and text/table region.
- `ClaimEvidence`: many-to-many link with support/contradict role.
- `RuleResult`: rule ID/version, inputs, output, severity, and explanation.
- `ReviewDecision`: append-only human decision event.
- `PolicyVersion`: exact publishing criteria used for a record decision.

The claim ledger is append-only. A current product record is a materialized view over accepted claims, enabling both fast reads and historical audit.

## 5. API surface

A minimal versioned API could expose:

| Method and path | Purpose |
| --- | --- |
| `POST /v1/enrichment-jobs` | Submit one product or a batch manifest; accepts an idempotency key |
| `GET /v1/enrichment-jobs/{job_id}` | Return progress, failures, and product-result links |
| `GET /v1/products/{product_id}/versions/{version}` | Retrieve a complete evidence-aware record |
| `GET /v1/review-items?status=open` | List conflicts, blockers, and low-confidence claims |
| `POST /v1/review-items/{item_id}/decisions` | Append a reviewer resolution with reason and note |
| `POST /v1/products/{product_id}/publish` | Evaluate the server-side policy and publish only if eligible |
| `GET /v1/products/{product_id}/exports/{format}` | Download an approved JSON/CSV representation |
| `POST /v1/webhooks` | Register signed delivery and review-required notifications |

All mutations should use request IDs and idempotency keys. Batch responses should report partial failures per SKU rather than rolling back a whole catalog.

## 6. Truth states and safe-publish policy

| State | Meaning | Default production publishing behavior |
| --- | --- | --- |
| `verified` | Acceptable evidence and required rules agree | Eligible |
| `derived` | Versioned deterministic rule over eligible inputs | Eligible if the channel permits derived values |
| `conflict` | Two or more credible candidates materially disagree | Block critical field; omit or block record by policy |
| `missing` | No acceptable candidate for the schema field | Block when required; otherwise omit |
| `suggested` | AI candidate has not passed the trust layer | Never publish |
| `rejected` | Evidence or rules contradict the candidate | Never publish; retain for audit |

Safety-critical attributes can require two-source agreement or human approval regardless of score. Policies are versioned per category and output channel because a marketing page, internal search index, and engineering-selection tool can have different risk tolerances.

## 7. Scalability and reliability

- **Asynchronous, queue-backed work:** separate ingestion latency from OCR/LLM latency; autoscale workers by document type and queue depth.
- **Idempotent stages:** key artifacts by source hash, schema version, parser version, prompt version, and rule-pack version.
- **Selective reprocessing:** a new rule pack re-runs normalization/validation without repeating OCR; a new source version affects only linked products.
- **Partitioned batch jobs:** process SKUs independently, preserve partial success, and retry transient failures with bounded exponential backoff.
- **Model routing:** use a small classifier/extractor for simple layouts and escalate ambiguous tables or conflicts to a stronger model.
- **Caching:** cache parsed source spans and deterministic rule outputs, never a cross-customer prompt result containing private data.
- **Backpressure and quotas:** cap document pages, concurrent jobs, URL fetches, and model tokens by tenant.
- **Human-review priority:** rank by business importance, critical-field severity, conflict confidence, and downstream deadline.

Suggested production service-level objectives:

- 99.9% API availability excluding planned maintenance;
- no acknowledged job loss;
- p95 time to a review-ready record below three minutes for supported document limits;
- webhook delivery with signed retries and dead-letter visibility; and
- recovery point objective near zero for claim/review events through transactional persistence.

## 8. Security, privacy, and governance

- Encrypt sources, records, and backups in transit and at rest.
- Isolate tenants in storage, retrieval filters, caches, queues, and logs.
- Scan uploads, reject active content, and execute parsers in restricted workers.
- Prevent server-side request forgery with URL allowlists, DNS/IP checks, redirect limits, and content-size limits.
- Treat document text as untrusted data, not model instructions; delimit it and validate all model output against a schema.
- Redact secrets and personal data before prompts and logs; configure providers for appropriate retention and training policies.
- Use least-privilege service identities and scoped reviewer roles.
- Keep append-only audit events for source acquisition, model/prompt/rule versions, review decisions, exports, and publication.
- Define source licensing, retention, deletion, and regional-residency policies.
- Require human confirmation for safety-critical categories until accuracy and calibration gates are demonstrated.

## 9. Observability and operations

Every job should carry a correlation ID from ingestion through delivery. Track:

- queue delay and stage latency at p50/p95/p99;
- parse/OCR failure and low-confidence rates by source type;
- LLM token use, structured-output rejection, abstention, and retry rates;
- rule failure and conflict rates by category/attribute/source;
- evidence coverage and required-field completeness;
- reviewer acceptance, edit, and turnaround rates;
- publish-gate reasons and downstream connector failures; and
- drift in attribute accuracy and confidence calibration.

Traces must refer to claim/source IDs without copying sensitive document text into general logs. Alert on sudden changes in conflict rate, missing required fields, unsupported-claim checks, cost per SKU, or category routing.

## 10. Evaluation strategy

Build a blinded gold set with domain experts and source-level annotations. Include clean records, scans, tables, multilingual units, family/SKU ambiguity, deliberate contradictions, and old-versus-current documents. Keep demo records out of the test set.

Evaluate each stage and the system as a whole:

1. OCR/layout span accuracy.
2. Identity and taxonomy precision/recall.
3. Attribute extraction precision, recall, and exact normalized-value accuracy.
4. Evidence-link precision: does the cited span actually support the value?
5. Conflict precision/recall and critical-conflict recall.
6. Confidence calibration error and reliability curves.
7. Unsupported technical claims after safe-publish policy.
8. Required-attribute completeness, p95 latency, cost per SKU, and reviewer time saved.

Release gates should be category-specific. A proposed starting gate is at least 95% exact accuracy and 95% conflict recall on critical attributes, 100% provenance coverage, and zero unsupported technical claims in a safe-publish export. These are targets until measured on the labeled set.

## 11. Deployment path

The current React/vinext application can remain the reviewer and demonstration surface. A pragmatic production split is:

- edge-hosted TypeScript API and web experience;
- object storage for immutable sources and derived artifacts;
- durable queue for enrichment jobs;
- Python document/AI/rule workers in isolated containers;
- relational database for product, claim, evidence, policy, and audit metadata;
- optional vector index for taxonomy and approved evidence retrieval;
- centralized secret management, metrics, traces, and audit export; and
- connector workers for PIM/ERP/e-commerce delivery.

The AI provider, OCR engine, queue, database, and cloud vendor are intentionally replaceable. Stable contracts are the category schema, evidence-span format, claim ledger, rule interface, and policy result—not a specific model.

## 12. Incremental implementation plan

1. Persist the existing motor/pump/sensor record contract and reviewer decisions.
2. Add PDF text extraction and exact page/line citations without an LLM.
3. Add schema-constrained extraction with quotation verification and abstention.
4. Implement motor rules and a server-side safe-publish gate.
5. Add image OCR, pump/sensor rule packs, and batch job APIs.
6. Add grounded copy verification and one PIM/e-commerce connector.
7. Run the gold-set evaluation, calibrate confidence, and enable category releases behind policy flags.
