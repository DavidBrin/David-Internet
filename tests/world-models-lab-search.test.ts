import { describe, expect, it } from "vitest";
import { loadAllSearchDocs } from "@/lib/content.server";
import { LECTURES } from "@/lib/lectures";
import { manifests } from "@/lib/manifests";
import { videoResults } from "@/lib/media";
import { createEngine } from "@/lib/search";

const engine = createEngine(loadAllSearchDocs());

describe("World Models Lab is searchable", () => {
  it.each(["world models lab", "world models", "lesson plan", "machine learning course", "kv cache", "mixture of experts", "speculative decoding", "dreamer", "jepa"])(
    "ranks the course first for %j",
    (query) => {
      expect(engine.search(query)[0].doc.project).toBe("world-models-lab");
    },
  );

  it("finds the lesson itself, not only the front page", () => {
    expect(engine.search("mixture of experts")[0].doc.href).toContain("/lessons/04-moe-routing.html");
    expect(engine.search("molecular dynamics")[0].doc.href).toContain("/lessons/14-molecules-through-time.html");
  });

  it("finds the Wikipedia article", () => {
    expect(engine.search("world models lab wikipedia").some((r) => r.doc.href.endsWith("/wiki/World_Models_Lab"))).toBe(true);
  });

  it("lists all fifteen lectures in the Videos tab", () => {
    expect(LECTURES).toHaveLength(15);
    const hrefs = videoResults(manifests, "world models lab").map((r) => r.href);
    for (const lecture of LECTURES) expect(hrefs).toContain(`https://youtube-david.vercel.app${lecture.watchPath}`);
  });
});
