/**
 * The Wikipedia replica — the user-facing encyclopedia over these projects.
 * Every project's repo documentation has a hand-written encyclopedia article
 * in Replicates/Wikipedia; docs links route there instead of to the vendored
 * README dumps. Slugs must match Replicates/Wikipedia src/content/projects.ts.
 */

/** Live deployment of the Wikipedia replica (no trailing slash). */
export const WIKIPEDIA_BASE_URL = "https://davids-wikipedia.vercel.app";

/** Fake display domain for wiki results, in the style of the manifests' fakeDomain. */
export const WIKIPEDIA_FAKE_DOMAIN = "wikipedia.davids.net";

/** Article slug per project slug. */
export const WIKI_SLUGS: Record<string, string> = {
  linear: "Linear_(replica)",
  notion: "Notion_(replica)",
  youtube: "YouTube_(replica)",
  "super-smash": "Super_Smash_(replica)",
  "fake-phone": "Fake_Phone",
  bet: "Bet_(app)",
  "dollar-pixels": "Dollar_Pixels",
  "fl-studio": "FL_Studio_(replica)",
  "island-empire": "Island_Empire_(replica)",
  risk: "Risk_(replica)",
  "catfish-caper": "Catfish_Caper_(game)",
  "art-wall": "Art_Wall",
  verilog: "Verilog",
  nocturnal: "Nocturnal_Neuro",
  signals: "Signals_and_Systems_Lab",
  quantum: "Quantum_Playground",
  hardhack: "HardHack_2026",
  esp32: "ESP32_Thermal_TinyML",
  organoids: "Organoids_on_Psychedelics",
  spikes: "Anatomy_of_a_Spike",
  vision: "Computer_Vision",
  arxiv: "ArXiv_Semantic_Graph",
  crossteach: "Cross-Teaching_Segmentation",
  p300: "P300_Speller",
  sql: "SQL_Playground",
  modeling: "Early_3D_Modeling",
  earlycode: "Early_Code",
  "agent-memory": "Agent_Memory",
  "autonomous-car": "Autonomous_Car",
  "delta-cloud": "Delta_Cloud",
  leaders: "Leaders_(game)",
  softserve: "Softserve",
  "world-models-lab": "World_Models_Lab",
};

/** true when the project has an encyclopedia article. */
export function hasWikiArticle(project: string): boolean {
  return project in WIKI_SLUGS;
}

/** Full URL of a project's encyclopedia article (base page if unmapped). */
export function wikiUrlFor(project: string): string {
  const slug = WIKI_SLUGS[project];
  return slug ? `${WIKIPEDIA_BASE_URL}/wiki/${slug}` : WIKIPEDIA_BASE_URL;
}

/**
 * Articles whose title no longer follows from their slug. The slug stays so
 * every inbound link keeps working; the title follows the product's name.
 */
const WIKI_TITLE_OVERRIDES: Record<string, string> = {
  "super-smash": "David-Smash (replica)",
};

/** The article's display title, derived from its slug ("Linear_(replica)" → "Linear (replica)") unless overridden. */
export function wikiTitleFor(project: string): string | null {
  const override = WIKI_TITLE_OVERRIDES[project];
  if (override) return override;
  const slug = WIKI_SLUGS[project];
  return slug ? slug.replace(/_/g, " ") : null;
}
