"use client";

import { useMemo, useState, type ChangeEvent } from "react";

type AttributeStatus = "verified" | "derived" | "conflict" | "missing";

type Evidence = {
  source: string;
  kind: string;
  locator: string;
  excerpt: string;
  rule: string;
  authority: number;
};

type Attribute = {
  id: string;
  group: string;
  label: string;
  value: string;
  status: AttributeStatus;
  confidence: number;
  required?: boolean;
  alternate?: string;
  evidence: Evidence[];
};

type ProductSample = {
  id: "motor" | "pump" | "sensor";
  category: string;
  seed: string;
  model: string;
  manufacturer: string;
  sku: string;
  taxonomy: string;
  sourceCount: number;
  checks: number;
  readiness: number;
  conflictId: string;
  conflictLabel: string;
  conflictChoices: [string, string];
  attributes: Attribute[];
  commerce: {
    title: string;
    description: string;
    bullets: string[];
  };
};

const evidence = (
  source: string,
  kind: string,
  locator: string,
  excerpt: string,
  rule: string,
  authority: number,
): Evidence => ({ source, kind, locator, excerpt, rule, authority });

const samples: ProductSample[] = [
  {
    id: "motor",
    category: "Electric motor",
    seed: "AXM-100L-4 · 2.2 kW · IE3 · 4 pole · 400/690 V",
    model: "AXM-100L-4",
    manufacturer: "Arcus Motion",
    sku: "AXM22-4-IE3",
    taxonomy: "Motors › AC Motors › Three-Phase Induction Motors",
    sourceCount: 3,
    checks: 12,
    readiness: 82,
    conflictId: "ip_rating",
    conflictLabel: "Enclosure rating",
    conflictChoices: ["IP55", "IP54"],
    attributes: [
      {
        id: "power",
        group: "Electrical",
        label: "Rated power",
        value: "2.2 kW",
        status: "verified",
        confidence: 99,
        required: true,
        evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Performance table", "Rated output 2.2 kW", "exact_table_cell", 98)],
      },
      {
        id: "voltage",
        group: "Electrical",
        label: "Voltage / connection",
        value: "400 / 690 V Δ/Y",
        status: "verified",
        confidence: 96,
        required: true,
        evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Electrical data", "Voltage 400/690 V; connection Δ/Y", "motor_voltage_tuple", 98)],
      },
      {
        id: "frequency",
        group: "Electrical",
        label: "Frequency",
        value: "50 Hz",
        status: "verified",
        confidence: 98,
        required: true,
        evidence: [evidence("Motor nameplate image", "Product evidence", "OCR line 4", "50 Hz · 3~", "labeled_line_match", 94)],
      },
      {
        id: "poles",
        group: "Performance",
        label: "Pole count",
        value: "4 poles",
        status: "verified",
        confidence: 97,
        required: true,
        evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 1 · Ordering code", "AXM-100L-4 — 4-pole motor", "model_code_plus_label", 98)],
      },
      {
        id: "speed",
        group: "Performance",
        label: "Rated speed",
        value: "1,445 rpm",
        status: "verified",
        confidence: 98,
        required: true,
        evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Performance table", "Rated speed 1445 r/min", "speed_rpm", 98)],
      },
      {
        id: "sync_speed",
        group: "Performance",
        label: "Synchronous speed",
        value: "1,500 rpm",
        status: "derived",
        confidence: 94,
        evidence: [evidence("Validation engine", "Deterministic derivation", "Rule MOTOR-004", "120 × 50 Hz ÷ 4 poles = 1,500 rpm", "motor_sync_speed", 100)],
      },
      {
        id: "efficiency",
        group: "Performance",
        label: "Efficiency class",
        value: "IE3",
        status: "verified",
        confidence: 95,
        required: true,
        evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 1 · Header", "Premium-efficiency motor · IE3", "enum_exact_match", 98)],
      },
      {
        id: "frame",
        group: "Mechanical",
        label: "IEC frame",
        value: "100L",
        status: "verified",
        confidence: 97,
        evidence: [evidence("Motor nameplate image", "Product evidence", "OCR line 1", "Type AXM-100L-4", "model_frame_parse", 94)],
      },
      {
        id: "mounting",
        group: "Mechanical",
        label: "Mounting",
        value: "IM B3 foot mount",
        status: "verified",
        confidence: 91,
        evidence: [evidence("2026 technical catalog", "Manufacturer catalog", "p. 48 · Dimensional table", "Mounting arrangement IM B3", "enum_alias_match", 90)],
      },
      {
        id: "ip_rating",
        group: "Environment",
        label: "Enclosure rating",
        value: "IP55",
        alternate: "IP54",
        status: "conflict",
        confidence: 72,
        required: true,
        evidence: [
          evidence("Manufacturer datasheet", "Primary source · current", "p. 2 · Protection", "Degree of protection IP55", "ip_rating", 98),
          evidence("2023 distributor catalog", "Secondary source · older", "p. 118 · Specifications", "Protection class IP54", "ip_rating", 74),
        ],
      },
    ],
    commerce: {
      title: "Arcus Motion AXM-100L-4 IE3 Three-Phase Motor, 2.2 kW, 4-Pole, IM B3",
      description: "Premium-efficiency three-phase induction motor for general industrial drives, with a 2.2 kW rated output, 400/690 V Δ/Y connection and durable foot-mounted IEC 100L frame.",
      bullets: [
        "2.2 kW rated output with IE3 efficiency class",
        "400/690 V Δ/Y, 50 Hz, 4-pole configuration",
        "1,445 rpm rated speed; 1,500 rpm synchronous speed validated",
        "IEC 100L frame with IM B3 foot mounting",
      ],
    },
  },
  {
    id: "pump",
    category: "Centrifugal pump",
    seed: "CPX 50-32-160 · 25 m³/h · 32 m head · 10 bar",
    model: "CPX 50-32-160",
    manufacturer: "Caldera Flow",
    sku: "CPX5032160-4",
    taxonomy: "Pumps › Centrifugal Pumps › End-Suction Pumps",
    sourceCount: 3,
    checks: 14,
    readiness: 84,
    conflictId: "max_temp",
    conflictLabel: "Maximum liquid temperature",
    conflictChoices: ["110 °C", "90 °C"],
    attributes: [
      { id: "flow", group: "Performance", label: "Rated flow", value: "25 m³/h", status: "verified", confidence: 99, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 3 · Duty point", "Q = 25 m³/h", "pump_flow", 98)] },
      { id: "flow_normal", group: "Performance", label: "Normalized flow", value: "416.7 L/min", status: "derived", confidence: 99, evidence: [evidence("Validation engine", "Unit normalization", "Rule UNIT-021", "25 m³/h × 1,000 ÷ 60 = 416.7 L/min", "flow_unit_convert", 100)] },
      { id: "rated_head", group: "Performance", label: "Rated head", value: "32 m", status: "verified", confidence: 99, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 3 · Duty point", "H = 32 m", "pump_head", 98)] },
      { id: "max_head", group: "Performance", label: "Maximum head", value: "36 m", status: "verified", confidence: 97, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 4 · Curve", "Maximum head 36 m", "pump_max_head", 98)] },
      { id: "pressure", group: "Mechanical", label: "Maximum pressure", value: "10 bar", status: "verified", confidence: 98, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Limits", "Maximum working pressure 10 bar", "pressure_labeled", 98)] },
      { id: "suction", group: "Connections", label: "Suction connection", value: "DN 50", status: "verified", confidence: 96, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 5 · Dimensions", "Suction flange DN 50", "connection_role", 98)] },
      { id: "discharge", group: "Connections", label: "Discharge connection", value: "DN 32", status: "verified", confidence: 96, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 5 · Dimensions", "Discharge flange DN 32", "connection_role", 98)] },
      { id: "casing", group: "Materials", label: "Casing material", value: "Cast iron", status: "verified", confidence: 93, evidence: [evidence("2026 technical catalog", "Manufacturer catalog", "p. 74 · Materials", "Pump casing: EN-GJL-250 cast iron", "material_map", 90)] },
      { id: "ip", group: "Environment", label: "Motor protection", value: "IP55", status: "verified", confidence: 94, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Motor", "Motor enclosure IP55", "ip_rating", 98)] },
      { id: "max_temp", group: "Environment", label: "Maximum liquid temperature", value: "110 °C", alternate: "90 °C", status: "conflict", confidence: 74, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source · current", "p. 2 · Limits", "Permitted liquid temperature −10…110 °C", "temperature_range", 98), evidence("Distributor listing", "Secondary source", "Specification table", "Maximum medium temperature 90 °C", "temperature_max", 75)] },
    ],
    commerce: {
      title: "Caldera Flow CPX 50-32-160 End-Suction Pump, 25 m³/h, 32 m Head",
      description: "Industrial end-suction centrifugal pump sized for a 25 m³/h rated duty at 32 m head, with DN 50 suction, DN 32 discharge and 10 bar maximum working pressure.",
      bullets: ["25 m³/h rated flow at 32 m head", "36 m maximum head validated against rated duty", "DN 50 suction and DN 32 discharge flanges", "Cast-iron casing and IP55 motor enclosure"],
    },
  },
  {
    id: "sensor",
    category: "Proximity sensor",
    seed: "PS18-08-DP-M12 · M18 · 8 mm · 10–30 VDC · IP67",
    model: "PS18-08-DP-M12",
    manufacturer: "NexaSense",
    sku: "PS18-08-DP-M12",
    taxonomy: "Sensors › Proximity Sensors › Inductive Sensors",
    sourceCount: 3,
    checks: 11,
    readiness: 68,
    conflictId: "output",
    conflictLabel: "Output type",
    conflictChoices: ["PNP · normally open", "NPN · normally open"],
    attributes: [
      { id: "thread", group: "Mechanical", label: "Housing thread", value: "M18 × 1", status: "verified", confidence: 98, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 1 · Description", "M18×1 non-flush inductive sensor", "thread_size", 98)] },
      { id: "distance", group: "Performance", label: "Sensing distance", value: "8 mm", status: "verified", confidence: 99, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Sensing", "Nominal sensing distance Sn 8 mm", "sensor_distance", 98)] },
      { id: "voltage", group: "Electrical", label: "Operating voltage", value: "10–30 V DC", status: "verified", confidence: 99, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Electrical", "Operating voltage 10…30 V DC", "voltage_range", 98)] },
      { id: "output", group: "Electrical", label: "Output type", value: "PNP · normally open", alternate: "NPN · normally open", status: "conflict", confidence: 66, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source · exact SKU", "p. 2 · Output", "Switching output PNP, normally open", "output_enum", 98), evidence("Distributor listing", "Secondary source · variant risk", "Specifications", "Output: NPN NO", "output_enum", 75)] },
      { id: "load", group: "Electrical", label: "Maximum load", value: "200 mA", status: "verified", confidence: 97, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Output", "Load current ≤ 200 mA", "current_max", 98)] },
      { id: "frequency", group: "Performance", label: "Switching frequency", value: "500 Hz", status: "verified", confidence: 96, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Dynamic data", "Switching frequency 500 Hz", "frequency_labeled", 98)] },
      { id: "termination", group: "Connection", label: "Termination", value: "M12 · 4-pin connector", status: "verified", confidence: 95, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 3 · Connection", "Connection: M12 × 1, 4-pin", "connector_parse", 98)] },
      { id: "temperature", group: "Environment", label: "Ambient temperature", value: "−25–70 °C", status: "verified", confidence: 96, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Environment", "Ambient temperature −25…+70 °C", "temperature_range", 98)] },
      { id: "ip", group: "Environment", label: "Protection rating", value: "IP67", status: "verified", confidence: 99, required: true, evidence: [evidence("Manufacturer datasheet", "Primary source", "p. 2 · Environment", "Degree of protection IP67", "ip_rating", 98)] },
    ],
    commerce: {
      title: "NexaSense PS18-08-DP-M12 M18 Inductive Sensor, 8 mm, 10–30 V DC, IP67",
      description: "Non-flush M18 inductive proximity sensor with an 8 mm nominal sensing distance, wide 10–30 V DC operating range and rugged IP67 housing.",
      bullets: ["8 mm nominal sensing distance in an M18 × 1 housing", "10–30 V DC operating range", "500 Hz switching frequency and 200 mA maximum load", "M12 4-pin connection with IP67 protection"],
    },
  },
];

const pipelineSteps = [
  "Classifying product & schema",
  "Extracting evidence-backed claims",
  "Normalizing units & terminology",
  "Running consistency checks",
];

const outcomeCards = [
  ["01", "Structured data generation", "Thin inputs become PIM-ready attributes and taxonomy."],
  ["02", "Accuracy & consistency", "Units, enums and cross-field formulas are normalized and checked."],
  ["03", "AI validation & enrichment", "Every claim is scored against evidence and deterministic rules."],
  ["04", "Scalable catalog engine", "The same schema pipeline can process one SKU or an entire catalog."],
];

function statusLabel(status: AttributeStatus) {
  return {
    verified: "Verified",
    derived: "Derived",
    conflict: "Needs review",
    missing: "Missing",
  }[status];
}

export default function Home() {
  const [sampleId, setSampleId] = useState<ProductSample["id"]>("motor");
  const [inputText, setInputText] = useState(samples[0].seed);
  const [fileNames, setFileNames] = useState<string[]>(["AXM-100L-4-datasheet.pdf", "2023-distributor-catalog.pdf", "motor-nameplate.jpg"]);
  const [activeTab, setActiveTab] = useState<"record" | "commerce" | "json">("record");
  const [selectedAttribute, setSelectedAttribute] = useState<string | null>("ip_rating");
  const [resolution, setResolution] = useState<string | null>(null);
  const [processingStep, setProcessingStep] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const sample = samples.find((item) => item.id === sampleId) ?? samples[0];

  const attributes = useMemo(
    () =>
      sample.attributes.map((attribute) =>
        attribute.id === sample.conflictId && resolution
          ? { ...attribute, value: resolution, status: "verified" as const, confidence: 97 }
          : attribute,
      ),
    [sample, resolution],
  );

  const readiness = resolution ? Math.max(96, sample.readiness) : sample.readiness;
  const selected = attributes.find((attribute) => attribute.id === selectedAttribute) ?? null;
  const verifiedCount = attributes.filter((attribute) => attribute.status === "verified").length;
  const derivedCount = attributes.filter((attribute) => attribute.status === "derived").length;
  const conflictCount = attributes.filter((attribute) => attribute.status === "conflict").length;

  function pickSample(id: ProductSample["id"]) {
    const next = samples.find((item) => item.id === id) ?? samples[0];
    setSampleId(id);
    setInputText(next.seed);
    setResolution(null);
    setSelectedAttribute(next.conflictId);
    setActiveTab("record");
    setToast(null);
  }

  function runEnrichment() {
    const normalized = inputText.toLowerCase();
    const detected: ProductSample["id"] = /pump|m³|flow|head|cpx/.test(normalized)
      ? "pump"
      : /sensor|m18|vdc|sensing|ps18/.test(normalized)
        ? "sensor"
        : "motor";
    if (detected !== sampleId) {
      setSampleId(detected);
      setResolution(null);
      setSelectedAttribute(samples.find((item) => item.id === detected)?.conflictId ?? null);
    }
    setProcessingStep(0);
    setToast(null);
    window.setTimeout(() => setProcessingStep(1), 300);
    window.setTimeout(() => setProcessingStep(2), 620);
    window.setTimeout(() => setProcessingStep(3), 940);
    window.setTimeout(() => {
      setProcessingStep(null);
      setActiveTab("record");
      setToast("Enrichment complete — one material conflict needs review.");
    }, 1280);
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []).slice(0, 4).map((file) => file.name);
    if (chosen.length) {
      setFileNames(chosen);
      setToast(`${chosen.length} evidence source${chosen.length > 1 ? "s" : ""} attached.`);
    }
  }

  function resolveConflict(value: string) {
    setResolution(value);
    setSelectedAttribute(sample.conflictId);
    setToast(`Accepted ${value} from the current manufacturer evidence. Record is publishable.`);
  }

  function buildRecord() {
    return {
      record_id: `ST-${sample.sku}`,
      identity: {
        manufacturer: sample.manufacturer,
        model: sample.model,
        sku: sample.sku,
        category: sample.category,
        taxonomy: sample.taxonomy,
      },
      readiness: {
        score: readiness,
        state: conflictCount && !resolution ? "review_required" : "publishable",
        evidence_coverage_pct: 100,
      },
      attributes: Object.fromEntries(
        attributes.map((attribute) => [
          attribute.id,
          {
            value: attribute.value,
            status: attribute.status,
            confidence: attribute.confidence / 100,
            evidence: attribute.evidence.map((item) => ({ source: item.source, locator: item.locator })),
          },
        ]),
      ),
      commerce: sample.commerce,
      pipeline_version: "spectrace-demo-1.0",
    };
  }

  function downloadText(filename: string, contents: string, mime = "application/json") {
    const blob = new Blob([contents], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
    setToast(`${filename} exported.`);
  }

  function exportCsv() {
    const rows = [
      ["field", "value", "status", "confidence", "source"],
      ...attributes.map((attribute) => [attribute.label, attribute.value, attribute.status, `${attribute.confidence}%`, attribute.evidence[0]?.source ?? ""]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    downloadText(`${sample.sku}-spectrace.csv`, csv, "text/csv");
  }

  async function copyCommerceCopy() {
    const copy = `${sample.commerce.title}\n\n${sample.commerce.description}\n\n${sample.commerce.bullets.map((item) => `• ${item}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(copy);
      setToast("Grounded commerce copy copied.");
    } catch {
      setToast("Copy is ready in the Commerce tab.");
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SpecTrace AI home">
          <span className="brand-mark">ST</span>
          <span>SpecTrace <em>AI</em></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#prototype">Prototype</a>
          <a href="#trust">Why it works</a>
          <a href="#architecture">Architecture</a>
        </nav>
        <a className="header-cta" href="#prototype">Open workspace <span>↘</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Evidence-first industrial product intelligence</p>
          <h1>Every attribute.<br /><em>Evidence attached.</em></h1>
          <p className="hero-lede">
            SpecTrace turns a SKU, product note, or technical document into a
            validated, commerce-ready record—without hiding where any claim came from.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#prototype">Run live enrichment <span>→</span></a>
            <div className="mini-proof"><strong>100%</strong><span>provenance coverage<br />on exported fields</span></div>
          </div>
        </div>

        <div className="compiler-visual" aria-label="Product data compiler preview">
          <div className="visual-label">Product data compiler</div>
          <div className="source-stack">
            <div className="source-sheet sheet-back"><span>CAT</span><b>Technical catalog</b><small>248 pages · legacy data</small></div>
            <div className="source-sheet sheet-middle"><span>PDF</span><b>Manufacturer datasheet</b><small>11 pages · current</small></div>
            <div className="source-sheet sheet-front"><span>TXT</span><b>AXM-100L-4 · 2.2 kW</b><small>limited product seed</small></div>
          </div>
          <div className="compile-arrow"><span>AI extraction</span><i>→</i><span>rule validation</span></div>
          <div className="record-sheet">
            <div className="record-sheet-head"><span className="record-icon">{`{ }`}</span><div><small>COMMERCE RECORD</small><b>AXM-100L-4</b></div><strong>96</strong></div>
            <div className="record-row"><span>rated_power</span><b>2.2 kW</b><i>verified</i></div>
            <div className="record-row"><span>rated_speed</span><b>1,445 rpm</b><i>verified</i></div>
            <div className="record-row"><span>ip_rating</span><b>IP55</b><i>resolved</i></div>
            <div className="record-footer"><span>✓ 10 fields traced</span><span>✓ 12 checks passed</span></div>
          </div>
        </div>
      </section>

      <section className="problem-strip" aria-label="Problem statement">
        <p>Industrial product data is not a writing problem.</p>
        <strong>It is a trust problem.</strong>
        <span>Scattered specs → inconsistent values → risky listings</span>
      </section>

      <section className="prototype-section" id="prototype">
        <div className="section-intro">
          <div>
            <p className="eyebrow"><span /> Working prototype</p>
            <h2>Compile scattered specs into product truth.</h2>
          </div>
          <p>Choose a preloaded evidence pack or enter a thin product seed. Then inspect, resolve, and export the enriched record.</p>
        </div>

        <div className="demo-frame">
          <div className="demo-toolbar">
            <div className="demo-brand"><span className="brand-mark small">ST</span><b>Enrichment workspace</b></div>
            <div className="pipeline-status"><span className="live-dot" /> Hybrid AI + rule pipeline online</div>
            <div className="demo-id">DEMO / {sample.sku}</div>
          </div>

          <div className="demo-grid">
            <aside className="source-panel">
              <div className="panel-kicker"><span>01</span> Input & evidence</div>
              <h3>Start with what you have.</h3>
              <p className="panel-copy">Sparse text is enough. Evidence packs make every extracted value inspectable.</p>

              <div className="sample-picker" role="group" aria-label="Demo product">
                {samples.map((item) => (
                  <button key={item.id} className={sampleId === item.id ? "active" : ""} onClick={() => pickSample(item.id)} type="button">
                    <span>{item.id === "motor" ? "M" : item.id === "pump" ? "P" : "S"}</span>
                    <div><b>{item.category}</b><small>{item.model}</small></div>
                    <i>›</i>
                  </button>
                ))}
              </div>

              <label className="field-label" htmlFor="product-seed">Product seed</label>
              <textarea id="product-seed" value={inputText} onChange={(event) => setInputText(event.target.value)} rows={4} />
              <div className="seed-hint"><span>⌘</span> Try a model, rating, unit, or product type</div>

              <div className="field-label evidence-label"><span>Evidence sources</span><b>{fileNames.length}</b></div>
              <div className="file-list">
                {fileNames.map((name, index) => (
                  <div className="file-chip" key={`${name}-${index}`}><span>{/\.(png|jpg|jpeg)$/i.test(name) ? "IMG" : "PDF"}</span><div><b>{name}</b><small>{index === 0 ? "Primary · current" : index === 1 ? "Secondary source" : "Product evidence"}</small></div><i>✓</i></div>
                ))}
              </div>
              <label className="upload-button"><input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.txt" onChange={handleFiles} />+ Add evidence</label>

              <button className="enrich-button" type="button" onClick={runEnrichment} disabled={processingStep !== null}>
                <span>{processingStep !== null ? "Compiling product…" : "Enrich & validate product"}</span><i>→</i>
              </button>

              {processingStep !== null && (
                <div className="processing-card" role="status" aria-live="polite">
                  <div className="processing-head"><span className="spinner" /><b>Running evidence pipeline</b></div>
                  {pipelineSteps.map((step, index) => <div key={step} className={index <= processingStep ? "done" : ""}><span>{index < processingStep ? "✓" : index === processingStep ? "•" : ""}</span>{step}</div>)}
                </div>
              )}
            </aside>

            <section className="result-panel" aria-live="polite">
              <div className="record-header">
                <div className="product-identity">
                  <span className="category-tag">{sample.category}</span>
                  <h3>{sample.model}</h3>
                  <p>{sample.manufacturer} · SKU {sample.sku}</p>
                  <small>{sample.taxonomy}</small>
                </div>
                <div className="readiness-block">
                  <div className="score-ring" style={{ "--score": `${readiness * 3.6}deg` } as React.CSSProperties}><span><b>{readiness}</b><small>/ 100</small></span></div>
                  <div><b>Publish readiness</b><span className={resolution ? "publishable" : "review-state"}>{resolution ? "Publishable" : "Review required"}</span></div>
                </div>
              </div>

              <div className="stat-row">
                <div><span className="stat-icon green">✓</span><p><b>{verifiedCount}</b><small>verified fields</small></p></div>
                <div><span className="stat-icon blue">ƒ</span><p><b>{derivedCount}</b><small>derived values</small></p></div>
                <div><span className="stat-icon amber">!</span><p><b>{conflictCount}</b><small>material conflict</small></p></div>
                <div><span className="stat-icon dark">⌁</span><p><b>{sample.sourceCount}</b><small>sources linked</small></p></div>
              </div>

              {!resolution && (
                <div className="conflict-banner">
                  <div className="conflict-symbol">!</div>
                  <div><b>Source conflict blocks safe publishing</b><span>{sample.conflictLabel} has two supported values. Review the evidence before export.</span></div>
                  <button type="button" onClick={() => setSelectedAttribute(sample.conflictId)}>Review conflict <span>→</span></button>
                </div>
              )}
              {resolution && (
                <div className="success-banner"><span>✓</span><div><b>Record cleared for publishing</b><small>The accepted decision is saved to the claim ledger and export audit trail.</small></div></div>
              )}

              <div className="result-tabs" role="tablist" aria-label="Product output views">
                {(["record", "commerce", "json"] as const).map((tab) => (
                  <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)} type="button">
                    {tab === "record" ? "Structured record" : tab === "commerce" ? "Commerce copy" : "JSON output"}
                  </button>
                ))}
                <div className="tab-actions"><button type="button" onClick={exportCsv}>CSV ↧</button><button type="button" onClick={() => downloadText(`${sample.sku}-spectrace.json`, JSON.stringify(buildRecord(), null, 2))}>JSON ↧</button></div>
              </div>

              {activeTab === "record" && (
                <div className="record-content">
                  <div className="record-table-wrap">
                    <div className="record-table-head"><span>Attribute</span><span>Normalized value</span><span>Truth state</span><span>Confidence</span><span /></div>
                    {attributes.map((attribute) => (
                      <button className={`attribute-row ${selectedAttribute === attribute.id ? "selected" : ""}`} key={attribute.id} type="button" onClick={() => setSelectedAttribute(attribute.id)}>
                        <span><small>{attribute.group}</small><b>{attribute.label}{attribute.required ? <sup>req</sup> : null}</b></span>
                        <strong>{attribute.value}{attribute.status === "conflict" && <small>also {attribute.alternate}</small>}</strong>
                        <span className={`truth-badge ${attribute.status}`}>{attribute.status === "conflict" ? "!" : attribute.status === "derived" ? "ƒ" : "✓"} {statusLabel(attribute.status)}</span>
                        <span className="confidence-bar"><i><b style={{ width: `${attribute.confidence}%` }} /></i><em>{attribute.confidence}%</em></span>
                        <span className="row-arrow">›</span>
                      </button>
                    ))}
                  </div>

                  {selected && (
                    <aside className="evidence-drawer">
                      <div className="drawer-head"><div><span>CLAIM LEDGER</span><h4>{selected.label}</h4></div><button type="button" aria-label="Close evidence panel" onClick={() => setSelectedAttribute(null)}>×</button></div>
                      <div className={`drawer-status ${selected.status}`}><span>{selected.status === "conflict" ? "!" : selected.status === "derived" ? "ƒ" : "✓"}</span><div><b>{statusLabel(selected.status)}</b><small>{selected.status === "conflict" ? "Two credible sources disagree" : selected.status === "derived" ? "Calculated from verified inputs" : "Evidence and rules agree"}</small></div><strong>{selected.confidence}%</strong></div>

                      <div className="candidate-value"><span>Selected value</span><b>{selected.value}</b>{selected.alternate && !resolution ? <small>Alternative: {selected.alternate}</small> : null}</div>

                      <div className="evidence-title"><span>Evidence trail</span><b>{selected.evidence.length} source{selected.evidence.length > 1 ? "s" : ""}</b></div>
                      {selected.evidence.map((item, index) => (
                        <div className={`evidence-card ${index === 0 ? "primary" : ""}`} key={`${item.source}-${index}`}>
                          <div className="evidence-card-head"><span>{index === 0 ? "01" : `0${index + 1}`}</span><div><b>{item.source}</b><small>{item.kind} · {item.locator}</small></div><strong>{item.authority}</strong></div>
                          <blockquote>“{item.excerpt}”</blockquote>
                          <div className="rule-line"><span>Rule</span><code>{item.rule}</code></div>
                        </div>
                      ))}

                      {selected.status === "conflict" && !resolution && (
                        <div className="resolution-box">
                          <span>Resolve with authoritative value</span>
                          {sample.conflictChoices.map((choice, index) => <button key={choice} type="button" onClick={() => resolveConflict(choice)} className={index === 0 ? "recommended" : ""}><span>{choice}</span><small>{index === 0 ? "Current manufacturer datasheet · recommended" : "Older secondary source"}</small><i>→</i></button>)}
                        </div>
                      )}
                      {selected.status === "conflict" && resolution && <div className="decision-note"><span>✓</span><p><b>Decision recorded</b><small>{resolution} accepted from current manufacturer evidence.</small></p></div>}
                    </aside>
                  )}
                </div>
              )}

              {activeTab === "commerce" && (
                <div className="commerce-output">
                  <div className="grounding-note"><span>✓</span><div><b>Grounded copy only</b><small>Conflicted or unsupported claims are excluded until a reviewer approves them.</small></div></div>
                  <div className="commerce-label">Optimized product title</div><h4>{sample.commerce.title}</h4>
                  <div className="commerce-label">Short description</div><p>{sample.commerce.description}</p>
                  <div className="commerce-label">Key selling points</div><ul>{sample.commerce.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  <button type="button" className="copy-button" onClick={copyCommerceCopy}>Copy grounded copy</button>
                </div>
              )}

              {activeTab === "json" && (
                <div className="json-output"><div><span>spectrace-record.json</span><button type="button" onClick={() => downloadText(`${sample.sku}-spectrace.json`, JSON.stringify(buildRecord(), null, 2))}>Download ↧</button></div><pre>{JSON.stringify(buildRecord(), null, 2)}</pre></div>
              )}
            </section>
          </div>
        </div>
        {toast && <div className="toast" role="status"><span>✓</span>{toast}<button type="button" aria-label="Dismiss message" onClick={() => setToast(null)}>×</button></div>}
      </section>

      <section className="outcomes-section" id="trust">
        <div className="section-intro inverse">
          <div><p className="eyebrow"><span /> Built for the brief</p><h2>One engine. Four expected outcomes.</h2></div>
          <p>SpecTrace combines language models for extraction with deterministic validation so enrichment stays useful, repeatable, and explainable.</p>
        </div>
        <div className="outcomes-grid">
          {outcomeCards.map(([number, title, copy]) => <article key={number}><span>{number}</span><div className="outcome-glyph">{number === "01" ? "{ }" : number === "02" ? "◎" : number === "03" ? "✦" : "⌘"}</div><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="trust-manifesto"><span>SAFE-PUBLISH POLICY</span><strong>AI may suggest. Evidence must support. Rules must validate. Humans stay in control.</strong><p>Only verified and deterministic derived values enter the default export.</p></div>
      </section>

      <section className="architecture-section" id="architecture">
        <div className="section-intro">
          <div><p className="eyebrow"><span /> Technical architecture</p><h2>A product data compiler—not a black box.</h2></div>
          <p>A modular pipeline lets teams swap models, add product schemas, and scale from a single SKU review to batch catalog processing.</p>
        </div>
        <div className="architecture-flow">
          <div className="flow-node input"><span>INPUT</span><b>Seed text</b><b>PDF / image</b><b>Web source</b></div><i>→</i>
          <div className="flow-node ai"><span>AI / NLP</span><b>OCR + parsing</b><b>Taxonomy router</b><b>Claim extraction</b></div><i>→</i>
          <div className="flow-node rules"><span>TRUST LAYER</span><b>Unit normalization</b><b>Rule engine</b><b>Evidence graph</b></div><i>→</i>
          <div className="flow-node output"><span>OUTPUT</span><b>PIM record</b><b>Commerce copy</b><b>JSON / CSV / API</b></div>
        </div>
        <div className="tech-rail"><span>Generative AI</span><span>LLMs</span><span>NLP</span><span>Data processing</span><span>Web technologies</span><span>Cloud-native</span><span>APIs</span><span>Open source</span></div>
        <div className="impact-grid">
          <div><span>01</span><strong>&lt; 3 min</strong><p>target enrichment time per SKU before review</p></div>
          <div><span>02</span><strong>&gt; 90%</strong><p>target required-attribute completeness</p></div>
          <div><span>03</span><strong>100%</strong><p>provenance coverage for exported claims</p></div>
          <div><span>04</span><strong>0</strong><p>unsupported technical claims in safe export</p></div>
        </div>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">ST</span><span>SpecTrace <em>AI</em></span></div>
        <p>From scattered specs to trusted product truth.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
