import { describe, expect, it } from "vitest";
import { loadAllSearchDocs } from "@/lib/content.server";
import { createEngine } from "@/lib/search";

const engine = createEngine(loadAllSearchDocs());

describe("Catfish Caper is searchable", () => {
  it.each([
    "catfish caper",
    "shark maze",
    "mercat",
    "cat fish game",
    "ocean maze chase",
    "retro pixel game",
  ])("ranks Catfish Caper first for %j", (query) => {
    expect(engine.search(query)[0].doc.project).toBe("catfish-caper");
  });
});
