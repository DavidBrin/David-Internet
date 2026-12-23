import { describe, expect, it } from "vitest";
import { loadAllSearchDocs } from "@/lib/content.server";
import { createEngine } from "@/lib/search";

const engine = createEngine(loadAllSearchDocs());

describe("softserve is searchable", () => {
  it.each([
    "softserve",
    "soft serve",
    "ai software engineer",
    "app builder",
    "code generator",
    "spec to code",
  ])("ranks softserve first for %j", (query) => {
    expect(engine.search(query)[0].doc.project).toBe("softserve");
  });
});
