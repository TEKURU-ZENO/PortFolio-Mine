// Project content, every number taken from the project's own repository.
// Featured projects have a case-study page at /work/:id; the rest fill the index.

export type Category = 'AI & Agents' | 'Bio & Science' | 'Systems' | 'Product';

export type Stat = { value: string; label: string };
export type Link = { label: string; href: string };
export type GalleryImage = { src: string; alt: string };

export type ChartRow = { label: string; a: number; b: number; aLo?: number; aHi?: number; bLo?: number; bHi?: number };
export type ChartData = { kind: 'paired' | 'ci'; unit: string; domainMax: number; seriesA: string; seriesB: string; rows: ChartRow[] };

export type FeaturedProject = {
  id: string; name: string; domain: string; year: string;
  summary: string; highlights: string[]; stack: string[];
  results: Stat[]; problem: string; approach: string[]; engineering: string;
  chart?: string; diagram?: string;
  figureCaption: string; figureNote?: string;
  links: Link[]; gallery?: GalleryImage[];
};

export type IndexProject = { name: string; domain: string; category: Category; desc: string; stack: string[]; href?: string };

export const FEATURED: FeaturedProject[] = [
  { id: "evanthea", name: "EVANTHEA", domain: "Protein engineering with language models", year: "2026", summary: "When does fine-tuning a protein language model beat engineered features? Across four protein families, end-to-end ESM-2 fine-tuning overtakes a strong gradient-boosted baseline once there is enough training data.", highlights: [
      "Four ProteinGym targets, six model families each",
      "Fine-tuned ESM-2 wins on all four at high N",
      "Largest gain on p53: 0.599 to 0.733 rank correlation"
    ], stack: [
      "Python",
      "PyTorch",
      "ESM-2",
      "Ankh",
      "LoRA",
      "HistGBDT",
      "ProteinGym"
    ], results: [
      { value: "rho 0.917", label: "Rank correlation on TEM-1 with fine-tuned ESM-2" },
      { value: "+0.135", label: "Gain over the hybrid baseline on p53" },
      { value: "4 / 4", label: "Protein families where fine-tuning wins at high N" }
    ], problem: "Predicting how a mutation changes a protein property is the core loop of protein engineering. Engineered-feature models are cheap and strong on small datasets; large protein language models cost GPU time but promise more. The practical question is where one overtakes the other.", approach: [
      "Four deep-mutational-scanning targets with very different folds: GFP, TEM-1, BRCA1 and p53.",
      "Six model families per target, from zero-shot ESM-2 and ridge regression up to a hybrid gradient-boosted model and LoRA fine-tunes of ESM-2 650M and Ankh.",
      "Mutation-site pooling: read the fine-tuned model at the mutated residue rather than averaging the whole sequence, which stops the signal being diluted on long proteins.",
      "Leakage controls throughout, with a strict position-held-out split alongside the random split."
    ], engineering: "Real GPU training with times and VRAM logged per run. A 256-residue window on the 1,863-residue BRCA1 target keeps peak memory near 4GB and turns a negative result into a positive one. Reproducible benchmark runners commit the full grid.", chart: "evanthea", figureCaption: "Rank correlation (Spearman rho) at high training N: hybrid gradient-boosted baseline vs fine-tuned ESM-2 650M, across four protein families.", figureNote: "Higher is better. The fine-tune wins on all four; the gap grows on the harder targets.", links: [
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/EVANTHEA" }
    ] },
  { id: "astraeus", name: "ASTRAEUS", domain: "Scientific intelligence for astronomy", year: "2026", summary: "Classifies astronomical transients from survey light curves, with calibrated uncertainty and an honest account of where the predictions hold.", highlights: [
      "Physical-feature model beats a sequence model (0.59 vs 0.53)",
      "Conformal prediction sets with a defined safe envelope",
      "Model discrimination on authentic AT2017gfo photometry"
    ], stack: [
      "Python",
      "Random Forest",
      "Conformal prediction",
      "Astromer",
      "ZTF",
      "LangGraph"
    ], results: [
      { value: "0.610", label: "Macro-F1 on the spatially held-out transient set" },
      { value: "0.59", label: "Physical-feature model vs 0.53 for the sequence model" },
      { value: "90%", label: "Target coverage of the conformal prediction sets" }
    ], problem: "Sky surveys produce far more transient events than anyone can label by hand. A classifier is only useful if it says how confident it is and refuses to guess outside the conditions it was built for.", approach: [
      "Physical light-curve features feed a random forest, benchmarked against an Astromer sequence model.",
      "Conformal prediction wraps the classifier in 90% prediction sets with a stated safe operating envelope.",
      "A kilonova benchmark computes genuine model discrimination (chi-squared, BIC, Bayes factor, coverage) of two physical models on authentic AT2017gfo Swope photometry.",
      "A self-audit module names earlier overclaims and the synthetic data is labelled as such."
    ], engineering: "A frozen champion model with a sealed spatial hold-out, plus Gaia DR3 and ZTF observational benchmarks. Honesty items from an external review were all resolved, including relabelling simulation data and replacing a staged demo with a real falsification test.", chart: "astraeus", figureCaption: "Macro-F1 on the spatially held-out transient set: the physical-feature random forest against the Astromer sequence model.", figureNote: "Higher is better. Physical features win on this held-out split.", links: [
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/ASTRAEUS" }
    ] },
  { id: "arbiter", name: "ARBITER", domain: "Evaluation infrastructure for LLM judges", year: "2026", summary: "A council of LLM judges that deliberates before scoring. On adversarial benchmarks it corrects a single judge; on ordinary ones it stays honestly flat.", highlights: [
      "Run with a frontier GPT-4o judge on public benchmarks",
      "Council lifts adversarial agreement from 63.0% to 76.1%",
      "Significant where it matters, null where it should be"
    ], stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "DeBERTa",
      "Postgres",
      "Qdrant"
    ], results: [
      { value: "+13.1 pts", label: "Agreement gain on adversarial LLMBar, p = 0.041" },
      { value: "76.1%", label: "Council agreement vs 63.0% for a single judge" },
      { value: "+0.0", label: "Honest null on standard MT-Bench, as expected" }
    ], problem: "Using one LLM to judge another inherits that model's blind spots, and adversarial answers are built to exploit exactly those. The claim to test is whether a deliberating council filters the traps a lone judge falls for.", approach: [
      "A council of judges runs a critic, rebuttal and judge loop, then scores.",
      "Evaluated on Princeton LLMBar and LMSYS MT-Bench, public and not author-made.",
      "Run both with a weak local judge and with a frontier GPT-4o judge to separate the method from the base model.",
      "McNemar significance tests on every comparison, with 95% intervals."
    ], engineering: "The result strengthens under a frontier judge rather than washing out, which is the honest direction. The gain concentrates on adversarial splits and is flat on standard ones, matching the thesis that deliberation is an adversarial filter.", chart: "arbiter", figureCaption: "Human-agreement on adversarial LLMBar with a frontier GPT-4o base judge: a single judge against the deliberating council, with 95% intervals.", figureNote: "Higher is better. The council gain is significant here (p = 0.041) and flat on standard benchmarks.", links: [
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/ARBITER" }
    ] },
  { id: "terramind", name: "TERRAMIND", domain: "Geospatial flood intelligence", year: "2026", summary: "Flood mapping from satellite radar on a real multi-continent benchmark, with test-time adaptation that recovers accuracy on unseen regions.", highlights: [
      "Benchmarked on Sen1Floods11, 11 events across continents",
      "Beats the dataset's own published baseline",
      "Test-time adaptation recovers unseen-region accuracy"
    ], stack: [
      "Python",
      "PyTorch",
      "U-Net",
      "Sentinel-1/2",
      "AdaBN",
      "LangGraph"
    ], results: [
      { value: "0.648", label: "Water IoU vs 0.31 for the published FCNN baseline" },
      { value: "+0.112", label: "Unseen Somalia IoU after test-time adaptation" },
      { value: "11", label: "Flood events across continents, five seeds each" }
    ], problem: "A flood model trained on one continent tends to collapse on another, where the terrain and sensor conditions differ. Emergency mapping needs a model that states its uncertainty and holds up on regions it never trained on.", approach: [
      "A Sentinel-1 radar U-Net trained on the real Sen1Floods11 dataset, benchmarked against its published FCNN baseline.",
      "Per-event water IoU with confidence intervals over five seeds, with sensor and supervision labelled per row.",
      "AdaBN test-time adaptation for domain shift onto held-out regions.",
      "Leave-one-continent-out and unseen-climate generalisation tests, with every null result kept in a caveats column."
    ], engineering: "Honest nulls are reported alongside the wins: sensor fusion loses to optical alone, and an RL dispatcher loses to a lookahead policy. The adaptation lifts unseen Bolivia, Somalia and Ghana IoU without retraining.", chart: "terramind", figureCaption: "Water IoU on three held-out regions, before and after AdaBN test-time adaptation.", figureNote: "Higher is better. Adaptation recovers accuracy on regions the model never trained on.", links: [
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/TERRAMIND" }
    ] },
  { id: "a11ylab", name: "A11YLab", domain: "Accessibility engineering on Grafana", year: "2026", summary: "Finding and fixing accessibility defects in a dense observability dashboard, verified against live upstream code and submitted back to Grafana.", highlights: [
      "Defects fixed against live upstream Grafana code",
      "A fix is under review by a Grafana maintainer",
      "Regression tests plus real NVDA and VoiceOver passes"
    ], stack: [
      "TypeScript",
      "React",
      "Playwright",
      "axe-core",
      "NVDA",
      "VoiceOver"
    ], results: [
      { value: "PR #136978", label: "Grafana fix under maintainer review" },
      { value: "3", label: "High-density workflows audited and remediated" },
      { value: "2", label: "Screen readers tested by hand, NVDA and VoiceOver" }
    ], problem: "Dense dashboards render time-series onto canvas, with roving tab order, flyouts and query builders that disorient screen readers. Automated scanners catch a fraction; the rest needs manual source-level work.", approach: [
      "Baseline with Lighthouse and axe-core, then deep manual source investigation rather than warning counts.",
      "Production-ready patches for upstream Grafana components: semantic HTML, accessible names, roving tabindex, focus management and screen-reader announcements.",
      "Parity testing across VoiceOver and NVDA, documenting the reading flow for each.",
      "Playwright plus axe-core regression tests on both rulesets and behavioural journeys."
    ], engineering: "Three workflows scoped by impact: the time-range picker, the chart legend, and the alert builder. The legend fix (PR #136978) now has a Grafana maintainer reviewing, and their suggested change is implemented with tests updated.", diagram: "a11y", figureCaption: "The remediation loop: audit a workflow, patch it, lock the fix with a regression test, and confirm what each screen reader announces.", links: [
      { label: "Grafana PR #136978", href: "https://github.com/grafana/grafana/pull/136978" },
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/A11YLab-Accessibility-Engineering-for-Complex-Web-Applications" }
    ] },
  { id: "persephone", name: "PERSEPHONE", domain: "Precision oncology decision support", year: "2026", summary: "A decision-support engine that models tumours as evolving systems and returns evidence-grounded reasoning, with a safety gate that measurably holds.", highlights: [
      "External validation on 1,100+ unseen tumours with intervals",
      "Leakage-controlled benchmark closes the self-graded eval",
      "Safety gate holds at 0% unsafe on the test set"
    ], stack: [
      "Python",
      "Knowledge graph",
      "Graph-RAG",
      "Lotka-Volterra",
      "Docker"
    ], results: [
      { value: "1,100+", label: "Unseen tumours in external validation, with intervals" },
      { value: "0%", label: "Unsafe recommendations through the safety gate" },
      { value: "22", label: "Rule-based decision modules coordinated as a DAG" }
    ], problem: "Clinical decision support is only trustworthy if it is validated on cases it never saw, grades itself against an independent answer key, and refuses to answer when it should. Most demos do none of these.", approach: [
      "Model tumours as competing sensitive and resistant populations with Lotka-Volterra dynamics, solved numerically.",
      "A biomedical knowledge graph with hybrid vector-and-graph retrieval and clinical grounding gates.",
      "A deterministic rule-based pipeline across 22 modules, coordinated as a DAG with a shared blackboard state.",
      "A leakage-controlled benchmark where the evidence and the answer key come from different sources."
    ], engineering: "Held-out external validation on 1,100+ unseen tumours with confidence intervals, and a measured safety gate at 0% unsafe. The report is openly caveated: no clinician has reviewed the cases yet, so this is decision support, not a clinical tool.", diagram: "persephone", figureCaption: "A virtual tumour board: agents run as a DAG over a knowledge graph, with a dynamics simulator and counterfactual therapy reasoning.", links: [
      { label: "Repository", href: "https://github.com/TEKURU-ZENO/PERSEPHONE" }
    ] }
];

export const CHARTS: Record<string, ChartData> = {
  "evanthea": { kind: "paired", unit: "Spearman rho", domainMax: 1.0, seriesA: "Hybrid baseline", seriesB: "Fine-tuned ESM-2", rows: [
      { label: "GFP", a: 0.673, b: 0.701 },
      { label: "TEM-1", a: 0.869, b: 0.917 },
      { label: "BRCA1", a: 0.509, b: 0.595 },
      { label: "p53", a: 0.599, b: 0.733 }
    ] },
  "astraeus": { kind: "paired", unit: "Macro-F1", domainMax: 0.8, seriesA: "Astromer sequence model", seriesB: "Physical-feature RF", rows: [
      { label: "Transient classification", a: 0.53, b: 0.59 }
    ] },
  "arbiter": { kind: "ci", unit: "Human agreement", domainMax: 1.0, seriesA: "Single judge", seriesB: "Council", rows: [
      { label: "Adversarial LLMBar", a: 0.63, aLo: 0.486, aHi: 0.755, b: 0.761, bLo: 0.621, bHi: 0.861 },
      { label: "Standard MT-Bench", a: 0.655, aLo: 0.587, aHi: 0.717, b: 0.655, bLo: 0.587, bHi: 0.717 }
    ] },
  "terramind": { kind: "paired", unit: "Water IoU", domainMax: 0.8, seriesA: "Before adaptation", seriesB: "After AdaBN", rows: [
      { label: "Bolivia", a: 0.598, b: 0.667 },
      { label: "Somalia", a: 0.375, b: 0.487 },
      { label: "Ghana", a: 0.481, b: 0.564 }
    ] },
};

export const CATEGORIES: Category[] = ['AI & Agents', 'Bio & Science', 'Systems', 'Product'];

export const INDEX: IndexProject[] = [
  { name: "HISTOPATH", domain: "Computational pathology", category: "Bio & Science", desc: "A pre-registered study of whether spatial prediction consistency improves stain robustness in cell classification. Seven architectures, three seeds, two real datasets, with an honest null on the proposed method.", stack: [
      "Python",
      "PyTorch",
      "PyTorch Geometric",
      "GNNs"
    ], href: "https://github.com/TEKURU-ZENO/Histopathology-Cell-Classification" },
  { name: "Protea", domain: "Protein-interaction networks", category: "Bio & Science", desc: "A GNN that earns its complexity on cold-start proteins: where a topology baseline collapses to chance, GatedDualSAGE holds by propagating ESM-2 features. Scores 0.989 on the standard split.", stack: [
      "Python",
      "GraphSAGE",
      "ESM-2",
      "FastAPI"
    ], href: "https://github.com/TEKURU-ZENO/Protea" },
  { name: "EUTERPE", domain: "Music recommendation", category: "AI & Agents", desc: "A music discovery engine on real Last.fm data. A sequential-plus-matrix-factorisation hybrid beats a strong ALS baseline by 7.7% NDCG with significance, on a frozen test split with bootstrap intervals.", stack: [
      "Python",
      "PyTorch",
      "SASRec",
      "ALS",
      "FastAPI"
    ], href: "https://github.com/TEKURU-ZENO/EUTERPE" },
  { name: "NEXUS", domain: "Multi-agent decision system", category: "AI & Agents", desc: "A LangGraph multi-agent system with a critic, rebuttal and judge debate loop, computed confidence, a golden-missions eval set and a red-team suite. Strict typing, 58 tests.", stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "React"
    ], href: "https://github.com/TEKURU-ZENO/Nexus-AI" },
  { name: "PAKKA", domain: "Construction-tech payments", category: "Product", desc: "Pay a contractor only for work you can see. Gemini observes site photos; a deterministic rules engine decides every verdict and rupee, with anti-fraud hashing and prompt-injection defence.", stack: [
      "JavaScript",
      "Gemini",
      "Cloud Run",
      "Node.js"
    ], href: "https://github.com/TEKURU-ZENO/Pakka" },
  { name: "TRACEKIT", domain: "Developer tooling", category: "Product", desc: "A codebase intelligence platform: a real Python AST parser, a dependency graph with change-impact analysis, and a GraphRAG assistant that separates confirmed structural facts from inferred conclusions with file-line citations.", stack: [
      "TypeScript",
      "FastAPI",
      "Next.js",
      "tree-sitter"
    ], href: "https://github.com/TEKURU-ZENO/TraceKit" },
  { name: "HECATE", domain: "Self-healing SRE platform", category: "Systems", desc: "Seven agents on a Kafka bus detect, diagnose and remediate incidents on Kubernetes. A dual detector lifts recall from 53.8% to 81.7% while keeping zero burst false alarms.", stack: [
      "Python",
      "Kafka",
      "Kubernetes",
      "Prometheus",
      "Jaeger"
    ], href: "https://github.com/TEKURU-ZENO/HECATE" },
  { name: "SELENE-OS", domain: "Multi-agent operating system", category: "AI & Agents", desc: "A governed agent runtime with MCP tools, human-in-the-loop and sandboxing. Against a fair ReAct baseline on 30 tasks it reaches 96.7% success and a 2.65x parallel-DAG speedup.", stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "PostgreSQL",
      "Redis"
    ], href: "https://github.com/TEKURU-ZENO/SELENE-OS" },
  { name: "AMORA", domain: "Agentic matchmaking", category: "AI & Agents", desc: "Agents build evidence-backed profiles and run simulated dates. A live llama3 study halves prediction error and lifts ranking correlation from -0.09 to +0.49 over a profile-only baseline.", stack: [
      "Python",
      "Ollama",
      "FastAPI",
      "Pydantic"
    ], href: "https://github.com/TEKURU-ZENO/AMORA" },
  { name: "PSYCHE", domain: "Mental-health cognitive twin", category: "Bio & Science", desc: "A hierarchical personalised GRU with per-participant empirical-Bayes blending. It lifts held-out state accuracy over a flat GRU and a Holt-Markov baseline, with an honest per-participant breakdown.", stack: [
      "Python",
      "GRU",
      "FastAPI",
      "PostgreSQL"
    ], href: "https://github.com/TEKURU-ZENO/PSYCHE-Predictive-System-for-Cognition-Habits-Evolution" },
  { name: "BioGPT-DDI", domain: "Drug-interaction intelligence", category: "Bio & Science", desc: "A mechanism-aware drug interaction engine covering metabolic pathways and pharmacogenomic phenoconversion, with source-cited reports. Published in IJIREEICE; 250 tests.", stack: [
      "Python",
      "FastAPI",
      "React"
    ], href: "https://github.com/TEKURU-ZENO/BioGPT-DDI" },
  { name: "ATLASC", domain: "Causal perturbation genomics", category: "Bio & Science", desc: "Intervention-aware simulation of single-cell dynamics under gene perturbations, with a 12-seed active-learning benchmark and an honest negative result: active learning does not beat random here.", stack: [
      "Python",
      "Causal ML",
      "FastAPI",
      "Next.js"
    ], href: "https://github.com/TEKURU-ZENO/ATLASC" },
  { name: "NEXUS-GRID", domain: "Infrastructure intelligence", category: "Systems", desc: "Streams infrastructure telemetry through Spark, models the system as a Neo4j dependency graph, and forecasts anomalies and capacity before they hit.", stack: [
      "Spark",
      "Kafka",
      "Delta Lake",
      "Neo4j",
      "Go"
    ] },
  { name: "COUNTER", domain: "Real-time voice agent", category: "AI & Agents", desc: "A phone ordering agent for takeaways: it takes the order by voice, handles interruptions, calls tools mid-call and gets it paid, with a ledger that checks every step. Adversarial eval, 128 tests.", stack: [
      "Python",
      "Whisper",
      "Twilio",
      "PayPal",
      "Postgres"
    ], href: "https://github.com/TEKURU-ZENO/COUNTER" },
  { name: "Recoup", domain: "Payment recovery", category: "Systems", desc: "A deterministic state machine decides what is allowed on a failed payment; the model only writes the message, inside a validated payload. Paired benchmark with a null test, 132 tests.", stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Razorpay",
      "Next.js"
    ], href: "https://github.com/TEKURU-ZENO/Recoup" },
  { name: "SIDEQUEST", domain: "Real-time creator tooling", category: "Product", desc: "A Twitch community engine on an event-sourced monorepo, with a transactional outbox and EventSub de-duplication. Builds and tests green out of the box.", stack: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL"
    ], href: "https://github.com/TEKURU-ZENO/SIDEQUEST" },
  { name: "FAULTLINE", domain: "Agentic incident RCA", category: "Systems", desc: "A multi-agent incident commander whose memory lives in a graph database, tracing root causes with real Cypher queries and graph algorithms.", stack: [
      "Python",
      "FalkorDB",
      "LangGraph",
      "FastAPI"
    ], href: "https://github.com/TEKURU-ZENO/FAULTLINE" },
  { name: "ATLAS-SENTINEL", domain: "Industrial safety", category: "Systems", desc: "Compound-risk scoring over sensor data, validated against incident windows for lead time, precision and false-alarm rate, with honest caveats.", stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Next.js"
    ], href: "https://github.com/TEKURU-ZENO/ATLAS-SENTINEL" },
  { name: "MIRROR", domain: "Field incident assessment", category: "Product", desc: "An offline-first PWA for field damage reports with a real multimodal pipeline: photos go to a live vision endpoint, raw responses committed and bound to each image by hash.", stack: [
      "TypeScript",
      "React",
      "Gemini",
      "Firebase",
      "PWA"
    ], href: "https://github.com/TEKURU-ZENO/MIRROR" },
  { name: "VeriX", domain: "Resilience testing", category: "Product", desc: "A full-stack app with a network failure simulator built in, so resilience is tested rather than assumed.", stack: [
      "Angular 17",
      "TypeScript",
      "Node",
      "MongoDB",
      "Docker"
    ], href: "https://github.com/TEKURU-ZENO/VeriX" },
  { name: "FORGE / Nexus Studio", domain: "Collaborative AI workspace", category: "AI & Agents", desc: "A collaborative AI dev workspace. I own the agent layer, including a browser agent that drives web actions on its own.", stack: [
      "Python",
      "LangGraph",
      "React"
    ], href: "https://github.com/anjali-0404/Multiagent" },
  { name: "OCR Document Reading System", domain: "Hospital records, with SIMS Chennai", category: "AI & Agents", desc: "A Hospital Information System plugin that reads printed and handwritten medical documents, then digitises and summarises them.", stack: [
      "PaddleOCR",
      "TrOCR",
      "Gemini",
      "FastAPI"
    ] },
  { name: "Diagnostic Booking Backend", domain: "Healthcare payments", category: "Systems", desc: "Test booking with mock payments and idempotent webhooks. Built as a take-home for EVE Healthcare.", stack: [
      "Backend",
      "Payments",
      "Webhooks"
    ], href: "https://github.com/TEKURU-ZENO/Diagnostic-Healthcare-Booking-Payment-Backend" },
  { name: "DesignVerse", domain: "Hackathon winner", category: "Product", desc: "A natural-language to UI generator that turns plain English into React elements.", stack: [
      "React",
      "TypeScript",
      "OpenAI API",
      "Next.js"
    ], href: "https://github.com/TEKURU-ZENO/Designverse" },
  { name: "Aperture 3.0", domain: "Open source", category: "Systems", desc: "An upstream open-source contribution, merged.", stack: [
      "Open Source"
    ] },
  { name: "Luxury Peaks", domain: "Hospitality booking", category: "Product", desc: "A premium hospitality and booking platform with a high-end, responsive interface.", stack: [
      "React",
      "Node.js",
      "Tailwind CSS"
    ], href: "https://github.com/TEKURU-ZENO/Luxury_Peaks" },
];

export const DOMAINS = [
  "Astronomy",
  "Protein engineering",
  "Precision oncology",
  "Flood mapping",
  "Computational pathology",
  "Drug safety",
  "Single-cell genomics",
  "Music discovery",
  "Mental health",
  "Accessibility",
  "Payments",
  "Voice agents",
  "Site reliability",
  "Developer tooling",
  "Industrial safety",
  "Creator tools"
];
