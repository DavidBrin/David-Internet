import type { SiteManifest } from "@/lib/types";
import { LECTURES_TOTAL_MINUTES } from "@/lib/lectures";

const site: SiteManifest = {
  project: "world-models-lab",
  displayName: "World Models Lab",
  fakeDomain: "worldmodels.davids.net",
  liveUrl: "https://world-models-lab-drab.vercel.app",
  tagline: "a 13-week course on how AI predicts, with an interactive lesson and a video lecture for each topic",
  description:
    "A self-study course in fifteen lessons. It starts with how 2026 language models work, moves on to world models that predict what an action will do, and ends with prediction models for robots, molecules and weather. Every lesson opens on something you can poke at, and each one has an animated lecture on the YouTube replica.",
  accentColor: "#2b4fe0",
  favicon: "🔭",
  techStack: [
    "Hand-written HTML lessons (canvas and SVG)",
    "Python static site generator",
    "PyTorch",
    "MiniGrid",
    "Playwright",
    "GSAP and KaTeX (lectures)",
    "Kokoro-82M (narration)",
    "ffmpeg",
  ],
  needsDatabase: false,
  deepLinks: [
    {
      path: "/",
      title: "The lesson plan: 13 weeks, 15 lessons - World Models Lab",
      snippet:
        "The whole course on one page: three parts, thirteen weeks, and the lessons, readings and builds for each week. Start with week 1 or jump to any lesson.",
      keywords: ["lesson plan", "course", "syllabus", "curriculum", "learning plan", "study plan", "machine learning course", "13 weeks"],
    },
    {
      path: "/lessons/01-transformer-block.html",
      title: "Lesson 1: The 2026 transformer block - World Models Lab",
      snippet: "Switch between ten models from 2017 to 2026 and watch each part of the block change: normalization, position encoding, attention, feed-forward.",
      keywords: ["transformer", "transformer block", "rope", "swiglu", "rmsnorm", "2026 llm"],
    },
    {
      path: "/lessons/02-kv-cache-ladder.html",
      title: "Lesson 2: The KV-cache ladder - World Models Lab",
      snippet: "Turn up the context length and compare cache memory for MHA, GQA, MLA, sliding windows, sparse and compressed attention, and fixed-size state.",
      keywords: ["kv cache", "gqa", "mla", "multi-head latent attention", "sliding window attention", "context length"],
    },
    {
      path: "/lessons/03-fixed-size-memory.html",
      title: "Lesson 3: Attention vs. fixed-size memory - World Models Lab",
      snippet: "Store key-value pairs, then read them back through softmax attention, linear attention and the gated delta rule.",
      keywords: ["linear attention", "deltanet", "gated delta rule", "state space model", "ssm", "mamba"],
    },
    {
      path: "/lessons/04-moe-routing.html",
      title: "Lesson 4: Mixture-of-experts routing - World Models Lab",
      snippet: "Route a batch of tokens through experts, watch the load pile up on a few of them, then switch on bias-based balancing.",
      keywords: ["mixture of experts", "moe", "expert routing", "load balancing"],
    },
    {
      path: "/lessons/05-reasoning-rl.html",
      title: "Lesson 5: Reasoning with RL - World Models Lab",
      snippet: "Sample a group of answers, compute GRPO advantages, then apply the DAPO, Dr. GRPO and GSPO fixes.",
      keywords: ["grpo", "reasoning models", "reinforcement learning", "dapo", "gspo", "rlvr"],
    },
    {
      path: "/lessons/06-faster-decoding.html",
      title: "Lesson 6: Faster decoding - World Models Lab",
      snippet: "Race autoregressive, speculative and block-diffusion decoding and see where each one wins.",
      keywords: ["speculative decoding", "multi-token prediction", "diffusion language model", "inference speed"],
    },
    {
      path: "/lessons/07-next-state.html",
      title: "Lesson 7: Next token to next state - World Models Lab",
      snippet: "From language models to world models: the vision, memory and controller loop, and a probe that reads a board out of a model that only saw moves.",
      keywords: ["world model", "next state prediction", "othello gpt", "dynamics model", "ha and schmidhuber"],
    },
    {
      path: "/lessons/08-imagination-planning.html",
      title: "Lesson 8: Imagination and planning - World Models Lab",
      snippet: "Plan inside a learned gridworld model, inject errors into it, and watch the planner find and exploit them.",
      keywords: ["model predictive control", "mpc", "planning", "cross-entropy method", "model exploitation", "planet"],
    },
    {
      path: "/lessons/09-learning-in-imagination.html",
      title: "Lesson 9: Learning inside the model - World Models Lab",
      snippet: "Step a recurrent state-space model through observing and imagining, from DreamerV3 to Dreamer 4.",
      keywords: ["dreamer", "dreamerv3", "rssm", "model-based reinforcement learning", "imagination training"],
    },
    {
      path: "/lessons/10-predict-meaning.html",
      title: "Lesson 10: Predict meaning, not pixels - World Models Lab",
      snippet: "Compare predicting pixels with predicting representations, then plan toward a goal embedding by sampling action sequences.",
      keywords: ["jepa", "v-jepa", "joint embedding predictive architecture", "representation learning"],
    },
    {
      path: "/lessons/11-frontier-simulators.html",
      title: "Lesson 11: The frontier simulators - World Models Lab",
      snippet: "A timeline of the big world simulators, sorted by what each one is for: rendering, simulating or planning.",
      keywords: ["genie", "cosmos", "world simulator", "interactive video generation"],
    },
    {
      path: "/lessons/12-useful-world-model.html",
      title: "Lesson 12: Is it a useful world model? - World Models Lab",
      snippet: "Plausible, controllable, actionable: live tests for action sensitivity, drift and recovery.",
      keywords: ["world model evaluation", "world model benchmark", "counterfactual test"],
    },
    {
      path: "/lessons/13-robots.html",
      title: "Lesson 13: Robots - World Models Lab",
      snippet: "Score a robot's candidate actions inside a learned model before it moves, plus world action models and policy evaluation.",
      keywords: ["robotics", "robot learning", "world action model", "vision-language-action", "vla"],
    },
    {
      path: "/lessons/14-molecules-through-time.html",
      title: "Lesson 14: Molecules through time - World Models Lab",
      snippet: "Langevin dynamics on an energy landscape against a learned model that jumps many steps at once.",
      keywords: ["molecular dynamics", "langevin dynamics", "protein dynamics", "boltzmann"],
    },
    {
      path: "/lessons/15-fields-weather-physics.html",
      title: "Lesson 15: Fields: weather and physics - World Models Lab",
      snippet: "Roll a learned surrogate forward on a fluid field and watch the errors and the ensemble spread grow.",
      keywords: ["ai weather forecasting", "neural operator", "pde surrogate", "ensemble forecast", "fluid dynamics"],
    },
    {
      path: "/notebooks/world-model-end-to-end/",
      title: "A world model from pixels to planning, in one notebook - World Models Lab",
      snippet: "Builds a world model from camera images, trains it, plans with it, then fine-tunes it after the robot changes. Rendered with its outputs, with a download link.",
      keywords: ["notebook", "jupyter", "pytorch world model", "tutorial", "fine-tuning"],
    },
    {
      path: "/library/readings/",
      title: "Readings and sources - World Models Lab",
      snippet: "The course reading list, the research notes behind the lessons, and every source link in one place.",
      keywords: ["reading list", "papers", "world model papers", "references"],
    },
  ],
  images: [
    { src: "/content/world-models-lab/screenshots/lesson-plan.png", caption: "The lesson plan: three parts, thirteen weeks, with the course menu open", targetPath: "/" },
    { src: "/content/world-models-lab/screenshots/lesson-planning.png", caption: "Lesson 8's bench: a planner trying routes inside a learned model of the room", targetPath: "/lessons/08-imagination-planning.html" },
    { src: "/content/world-models-lab/screenshots/lesson-weather.png", caption: "Lesson 15's bench: a learned surrogate rolled forward on a fluid field", targetPath: "/lessons/15-fields-weather-physics.html" },
    { src: "/content/world-models-lab/screenshots/week-page.png", caption: "One week: its lessons, focus, build, readings and deliverable", targetPath: "/weeks/3/" },
  ],
  // The lectures are listed under the YouTube replica, which hosts them (src/lib/lectures.ts).
  videos: [],
  keywords: [
    "world models lab", "world models", "world model", "lesson plan", "ai course", "machine learning course", "lectures", "lessons",
    "how llms work", "model-based reinforcement learning", "self-study",
  ],
  knowledgePanel: {
    type: "Online course",
    facts: {
      Length: "13 weeks, 15 lessons, 6 to 8 hours a week",
      "Part I": "How 2026 language models work (weeks 1-2)",
      "Part II": "World models: predicting what an action will do (weeks 3-10)",
      "Part III": "Robots, molecules and weather (weeks 11-13)",
      Lessons: "Each opens on an interactive simulation and lists its sources, marked by how well they were checked",
      Lectures: `One per lesson, ${LECTURES_TOTAL_MINUTES} minutes in all, on the YouTube replica`,
      Level: "For people who already know neural networks well",
    },
  },
  docs: { readme: true, spec: false, decisions: false },
};

export default site;
