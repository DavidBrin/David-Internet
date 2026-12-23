import type { SiteManifest } from "@/lib/types";

const site: SiteManifest = {
  project: "softserve",
  displayName: "softserve",
  fakeDomain: "softserve.davids.net",
  liveUrl: "https://softserve-david.vercel.app",
  tagline: "Describe a small program, watch it get built, and download the code in a folder.",
  description:
    "An AI software engineer that fits in a browser tab. Write what you want in a chat box, or attach a plain-text spec, and a line of agents writes the specification, the tests and the code, runs it, repairs what fails and reviews the result. You try it on the page, ask for changes to it, and download it as a folder. It makes web pages and Python command-line programs. The process rules are ordinary code; Gemini is called only to think and to write.",
  accentColor: "#b0194f",
  favicon: "🍦",
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript (strict)",
    "Google Gemini (free tier) over server-sent events",
    "Sandboxed iframe runner",
    "Pyodide (Python in WebAssembly)",
    "acorn",
    "zod",
    "IndexedDB",
    "Vitest",
    "Playwright",
  ],
  needsDatabase: false,
  deepLinks: [
    {
      path: "/",
      title: "softserve: describe a small program and get the code in a folder",
      snippet:
        "Write a request or attach a .txt, .md, .json, .yaml or .csv file. Seven stages run: spec, plan, tests, build, repair, review, package. Then try the result in a live preview and download the zip.",
      keywords: ["softserve", "ai software engineer", "app builder", "code generator", "vibe coding", "multi-agent"],
    },
  ],
  images: [
    { src: "/content/softserve/screenshots/result.png", caption: "A finished build: the verdict, the download, and a live preview of the tea timer it made", targetPath: "/" },
    { src: "/content/softserve/screenshots/building.png", caption: "Step 4 of 7: the cone fills while the code is written, beside the spec it agreed to", targetPath: "/" },
    { src: "/content/softserve/screenshots/home.png", caption: "The start page: one box, one attachment, three examples", targetPath: "/" },
    { src: "/content/softserve/screenshots/report.png", caption: "The report: each requirement as passed, failed or not checked, and what was not tested", targetPath: "/" },
    { src: "/content/softserve/screenshots/phone-result.png", caption: "The same finished build on a phone", targetPath: "/" },
  ],
  videos: [],
  keywords: [
    "softserve", "soft serve", "ai software engineer", "ai coding agent", "coding agents", "app builder", "code generator",
    "software generator", "multi-agent", "spec to code", "text to app", "vibe coding", "gemini", "pyodide", "download code folder",
  ],
  knowledgePanel: {
    type: "AI software generator",
    facts: {
      Input: "A chat request, with one plain-text attachment if you like",
      Output: "A folder of code with tests, a spec and an honest report; a live preview for web pages",
      Makes: "Web pages (plain HTML, CSS, JavaScript) and Python command-line programs",
      Process: "Spec, plan, tests, build, repair, review, package, with code deciding what passes",
      "Build time": "59 to 125 seconds in ten live builds",
      Changes: "Ask for a change to a finished program: a short edit spec, the same files edited, and an undo",
      Origin: "Twelve research agents, one spec, five build agents and an independent review, run by Claude",
      Hosting: "Vercel and Google Gemini, free tiers; not available from the EEA, UK or Switzerland",
    },
  },
  docs: { readme: true, spec: true, decisions: true },
};

export default site;
