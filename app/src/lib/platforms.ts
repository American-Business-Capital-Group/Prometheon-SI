export type PlatformId =
  | "prometheon"
  | "legacy"
  | "lampas"
  | "ignis"
  | "civilization";

export interface PlatformSample {
  prompt: string;
  answer: string;
  route: string;
}

export interface Platform {
  id: PlatformId;
  /** Exact label used in the chat platform dropdown. */
  label: string;
  name: string;
  href: string;
  tagline: string;
  description: string[];
  /** Platform art shown on its page (path under /images). */
  art: string;
  /** Kit horizontal logo (no-background) — used wherever the brand is stated. */
  logo: string;
  /** Black-face gold badge tile (web derivative of the 8K-class original in /badges). */
  badge: string;
  /** Angled product shot of the badge tile (web derivative), where one exists. */
  badgeAngled?: string;
  /** Second scene image for the platform page. */
  scene: string;
  /** Labeled sample exchange (drawn from verified live runs). */
  sample: PlatformSample;
}

export const PLATFORMS: Platform[] = [
  {
    id: "prometheon",
    label: "Prometheon SI",
    name: "Prometheon SI",
    href: "/platforms/prometheon",
    tagline: "The routed aggregate: one composer over a governed model registry.",
    description: [
      "Prometheon SI is the flagship platform: a single chat composer over a governed registry of AI models and capabilities. Every prompt runs the full pipeline — Process Manager, Decision Intelligence, Decision Reasoning, Decision Options, Output Generator — and every run is registered with the Fence and traced end to end.",
      "Routing draws on a registry of 5,507 records, of which 95 are Approved for live routing today. In Auto mode the router picks the model type, vendor, and model for the task; in Manual mode you make those three picks yourself from the same Approved catalog. Assistant messages show the route that served them and the tokens the run used, so the work is auditable rather than a black box.",
    ],
    art: "/images/platform-prometheon.jpg",
    logo: "/logos/prometheon.png",
    badge: "/badges/badge-prometheon-web.jpg",
    badgeAngled: "/badges/badge-prometheon-angled-web.jpg",
    scene: "/images/light-keynote.jpg",
    sample: {
      prompt: "In one short sentence, what is Prometheon SI?",
      answer:
        "Prometheon SI is the system I operate as, built to complete your tasks fully and exactly as specified.",
      route: "instruction-tuned · DeepSeek · DeepSeek-V4-Pro · Fence: granted · 345 tokens",
    },
  },
  {
    id: "legacy",
    label: "Legacy Agents SI",
    name: "Legacy Agents SI",
    href: "/platforms/legacy-agents",
    tagline: "The supervised agent pilot: durable agents working under a supervisor.",
    description: [
      "Legacy Agents SI is the supervised-agents platform. A supervisor agent plans and delegates work to durable worker agents, keeps the task state, and reports results back into the same chat surface as every other platform.",
      "It is the straightforward, dependable lane of the family: agents with defined jobs, supervised execution, and a clear record of what each agent did. Choose it when the work is a defined job to be carried out rather than an open-ended model task.",
    ],
    art: "/images/platform-legacy.jpg",
    logo: "/logos/legacy.png",
    badge: "/badges/badge-legacy-web.jpg",
    badgeAngled: "/badges/badge-legacy-angled-web.jpg",
    scene: "/images/legacy-handover.jpg",
    sample: {
      prompt: "Give me a status synthesis for this week's work queue.",
      answer:
        "The supervisor decomposed the job into four worker lanes — lane registry summary, risk assessment, next-steps planning, and status synthesis — ran them under supervision, and returned the aggregate with a verification verdict appended.",
      route: "legacy-supervisor · Fence: granted (wrapper run)",
    },
  },
  {
    id: "lampas",
    label: "Lampas SI by Pyr Neural Network",
    name: "Lampas SI",
    href: "/platforms/lampas",
    tagline: "The recursive engine: agents that spawn governed generations of agents.",
    description: [
      "Lampas SI is the recursive engine, built on the Pyr Neural Network. A Lampas run can spawn child agents — and those children can spawn further generations — when the work calls for it, including on the agents' own initiative inside the bounds they are given.",
      "Recursion is governed, not open-ended: every spawn clears the Fence with a single GRANTED or DENIED check against the registry, budget, and depth limits before it exists. A Lampas chat returns a summary of the spawn tree it created alongside its answer.",
    ],
    art: "/images/platform-lampas.jpg",
    logo: "/logos/lampas.png",
    badge: "/badges/badge-lampas-web.jpg",
    scene: "/images/lampas-torch.jpg",
    sample: {
      prompt: "Describe what Lampas SI does, in one short paragraph.",
      answer:
        "Lampas SI is the recursive creator engine: it brings agents into being and can spawn governed generations of agents when the work calls for it — every spawn clearing the Fence first. (This sample run solved directly at depth 0: 1 agent, no spawns needed.)",
      route: "Lampas Fence (8798) · 1 agent · max depth 0 · 399 of 600,000 budget tokens",
    },
  },
  {
    id: "ignis",
    label: "Ignis by Pyr Neural Network",
    name: "Ignis",
    href: "/platforms/ignis",
    tagline: "The fast lane: a direct model service on the Pyr Neural Network.",
    description: [
      "Ignis is the direct-service lane of the Pyr Neural Network family: a lightweight HTTP model service for fast, focused work where the full routing pipeline is more than the task needs.",
      "Ignis answers through the same chat, under the same account and wallet, with its route labeled on every reply so you always know which service produced the answer.",
    ],
    art: "/images/platform-ignis.jpg",
    logo: "/logos/ignis.png",
    badge: "/badges/badge-ignis-web.jpg",
    badgeAngled: "/badges/badge-ignis-angled-web.jpg",
    scene: "/images/ignis-pour.jpg",
    sample: {
      prompt: "Say hello in one short sentence.",
      answer: "Hello!",
      route: "ignis-intent:quick_chat · ollama-local · gpt-oss:20b · Fence: granted",
    },
  },
  {
    id: "civilization",
    label: "AI Civilization",
    name: "AI Civilization",
    href: "/platforms/ai-civilization",
    tagline: "The agentic society: a live world of supervisors and workers.",
    description: [
      "AI Civilization is the agentic-society platform: a persistent staging world populated by Supervisor and Worker agents that hold roles, take on work, and coordinate with each other over time.",
      "Chatting with AI Civilization grounds the model's answer in the live state of that world — who is doing what, and what has changed. If the model leg is unavailable, the platform returns the live state summary labeled as such; it never invents world state.",
    ],
    art: "/images/civ-plaza.jpg",
    logo: "/logos/civilization.png",
    badge: "/badges/badge-civilization-web.jpg",
    badgeAngled: "/badges/badge-civilization-angled-web.jpg",
    scene: "/images/civ-dawn.jpg",
    sample: {
      prompt: "Who is closest to the center of the world right now, and where is everyone headed?",
      answer:
        "Mara is closest to the tile center at her live coordinates; the society's agents are en route to their current targets — Dunkin', Dearborn St & Monroe St, East Madison Street, and South Wacker Drive. (Society dispatch: agents Mara and Juno answered from live world state.)",
      route: "AI Civilization / society · Fence: granted · grounded in live world state",
    },
  },
];

export function platformById(id: string): Platform {
  return PLATFORMS.find((p) => p.id === id) ?? PLATFORMS[0];
}
