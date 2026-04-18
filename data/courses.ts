export type Course = {
  slug: string;
  title: string;
  difficulty: "Foundational" | "Intermediate" | "Advanced";
  duration: string;
  priceTier: "Free" | "Pro" | "Enterprise";
  description: string;
  syllabus: string[];
};

export const courses: Course[] = [
  {
    slug: "llm-systems",
    title: "LLM Systems Engineering",
    difficulty: "Advanced",
    duration: "8 weeks",
    priceTier: "Pro",
    description: "Architect retrieval, agents, evals, and inference pipelines for production-grade AI systems.",
    syllabus: [
      "Context windows, token economics, and routing strategies",
      "RAG indexing, hybrid retrieval, and feedback loops",
      "Guardrails, eval harnesses, and observability"
    ]
  },
  {
    slug: "applied-mlops",
    title: "Applied MLOps for AI Teams",
    difficulty: "Intermediate",
    duration: "6 weeks",
    priceTier: "Pro",
    description: "Deploy reproducible AI products with versioned data, CI gates, and monitored model releases.",
    syllabus: [
      "Dataset lineage and experiment tracking",
      "Serving infrastructure and autoscaling strategies",
      "Runtime monitoring, rollback, and incident playbooks"
    ]
  },
  {
    slug: "agentic-workflows",
    title: "Agentic Workflow Design",
    difficulty: "Foundational",
    duration: "4 weeks",
    priceTier: "Free",
    description: "Design resilient multi-step copilots that reason, act, and verify work against business constraints.",
    syllabus: [
      "Tool use patterns and delegation boundaries",
      "State machines, retries, and task decomposition",
      "Human-in-the-loop review checkpoints"
    ]
  }
];
