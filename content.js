/*
  Everything the site shows lives in this file.
  To add a project: copy one block inside `projects` (from `{` to `},`), paste it where you want it
  in the list, and change the text. Put `featured: true` on the one that should get the big card.
  Save, commit, push. Vercel and GitHub Pages pick it up on their own.
*/
const SITE = {
  name: "M S Balaji",
  role: "Software Engineer",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "msbalaji2620@gmail.com",
  github: "https://github.com/Peduro",
  linkedin: "https://www.linkedin.com/in/invenscien",
  resume: "assets/M_S_Balaji_Resume.pdf",
  url: "https://invenx.vercel.app",

  // Hero. Wrap a phrase in *stars* to set it in the italic serif.
  headline: "I build AI agents that *investigate production* and show their evidence.",
  intro:
    "Software engineer at tsworks with 2 years of experience in Python backend and full-stack development. " +
    "These days I build production AI agents on Anthropic's Claude Managed Agents and MCP, and work on the " +
    "Azure Data Factory and Snowflake platform they read from.",
  now: "AI & data engineering on a client project",

  stats: [
    { value: 190, suffix: "+", label: "bugs filed by the log analysis agent", note: "over 1,000+ production runs" },
    { text: "3-4", suffix: " min", label: "to triage a customer ticket", note: "down from hours, 200+ tickets" },
    { value: 100, suffix: "+", label: "read-only MCP tools", note: "across 12 production systems" },
    { value: 35, suffix: "+", label: "prompt releases shipped", note: "validated on historical data, scripted rollback" },
  ],

  // Selected work at tsworks (client project). Resume-level detail only, no client names.
  work: [
    {
      id: "log-agent",
      kind: "Multi-agent system",
      title: "Log Analysis Agent",
      body:
        "Monitors production errors across Application Insights, Grafana Loki and GitHub, groups them by root " +
        "cause and raises deduplicated Jira bugs on its own, one per cause, with the evidence attached.",
      detail:
        "Built as a multi-agent system: an orchestrator routes work to application-specific agents, which load " +
        "their skills from a version-controlled skills repository I set up in Git.",
      metrics: [["190+", "bugs filed"], ["1,000+", "production runs"]],
      stack: ["Claude Managed Agents", "MCP", "KQL", "App Insights", "Grafana Loki", "Jira"],
    },
    {
      id: "triage",
      kind: "Event-driven agent",
      title: "Mobile App Triage Agent",
      body:
        "A Jira webhook starts one agent run per ticket on Azure Functions. The agent diagnoses the customer's " +
        "issue across eight systems and posts an evidence-backed root cause and owning team, after validation " +
        "guardrails check the result.",
      metrics: [["3-4 min", "per ticket, was hours"], ["200+", "tickets"]],
      stack: ["Azure Functions", "Webhooks", "Guardrails", "Claude", "MCP"],
    },
    {
      id: "mcp",
      kind: "Tooling",
      title: "Diagnostics MCP server",
      body:
        "An internal MCP server with 100+ read-only tools across 12 production systems (Snowflake, PostgreSQL, " +
        "Grafana, GitHub, Jira and vendor APIs) plus seven investigation playbooks. Read-only by design.",
      detail:
        "Also contributed 10+ tools to the team's Python MCP server across 39 merged pull requests, including one " +
        "that maps production stack traces back to TypeScript source on GitHub.",
      metrics: [["100+", "tools"], ["12", "systems"], ["39", "merged PRs"]],
      stack: ["Python", "MCP", "Snowflake", "PostgreSQL", "Grafana", "GitHub API"],
    },
    {
      id: "evals",
      kind: "LLM evaluation",
      title: "Evaluation and release loop",
      body:
        "Regression tests built from past incidents run in CI, skill usage is tracked in Grafana, and every prompt " +
        "release is replayed on historical production data before it goes live, with a scripted rollback.",
      metrics: [["35+", "prompt releases"]],
      stack: ["CI", "Regression evals", "Grafana", "Prompt versioning"],
    },
    {
      id: "data",
      kind: "Data engineering",
      title: "Data platform and observability",
      body:
        "Metadata-driven Azure Data Factory pipelines loading 24 source systems into Snowflake and PostgreSQL with " +
        "incremental loads. Built a reconciliation monitor and a Grafana observability dashboard (pipeline " +
        "failures, Snowflake tasks, dynamic tables, cost and freshness) that replaced a weekly report.",
      metrics: [["24", "source systems"], ["60+", "data incidents resolved"]],
      stack: ["Azure Data Factory", "Snowflake", "PostgreSQL", "Python", "Grafana", "Streamlit"],
    },
  ],

  experience: [
    {
      when: "Feb 2025 - Present",
      org: "tsworks",
      role: "Software Engineer",
      place: "Bengaluru",
      items: [
        {
          title: "Client project",
          sub: "AI & Data Engineer, current",
          text:
            "Production AI agents (log analysis, ticket triage, diagnostics MCP server, evaluation loop) and an " +
            "Azure Data Factory + Snowflake data platform. Resolved 60+ production data incidents and 55+ " +
            "customer-reported app issues through root-cause analysis.",
        },
        {
          title: "UPI Payment Portal",
          sub: "Next.js, FastAPI, PostgreSQL, AWS EKS",
          text:
            "Designed a multi-tenant FastAPI backend on PostgreSQL with Row-Level Security, JWT authentication, " +
            "invite-based onboarding and role-based access, plus an admin dashboard for real-time transaction " +
            "monitoring with SNS/SES alerts. Showed failing UPI payment links could run on a bank merchant ID " +
            "without a payment aggregator.",
        },
        {
          title: "Banking & financial services platform",
          sub: "Angular Developer",
          text:
            "Built Angular features from Figma designs with real-time REST integration, fixed defects in filter and " +
            "export workflows, and kept 80%+ test coverage with Jasmine/Karma through SonarQube gates on every PR.",
        },
        {
          title: "Company website",
          sub: "Gatsby, Strapi CMS, GraphQL, CloudFront",
          text:
            "Built the site on Strapi so non-technical teams publish on their own, and improved FCP/LCP by 50% " +
            "with CloudFront caching, WebP images and lazy loading.",
        },
      ],
    },
    {
      when: "2023",
      org: "KCG College of Technology",
      role: "B.E., Electronics & Communication Engineering",
      place: "Chennai",
      items: [],
    },
  ],

  projects: [
    {
      title: "RAG Pipeline",
      year: "2026",
      blurb:
        "Document Q&A over PDF, Word, Excel, CSV and Markdown. Hybrid retrieval (FAISS vectors + BM25, merged " +
        "with reciprocal rank fusion), cross-encoder re-ranking and cited answers, with a relevance cutoff that " +
        "says it doesn't know instead of guessing.",
      points: [
        "Incremental indexing: SHA-256 per file, only changed files are re-embedded",
        "FastAPI service (ask, upload, ingest) and a Streamlit chat UI",
        "Offline pytest suite with a fake embedder",
      ],
      tags: ["Python", "LangChain", "FAISS", "BM25", "FastAPI", "Streamlit", "Groq"],
      links: { code: "https://github.com/Peduro/rag-pipeline" },
    },
    {
      title: "E-Commerce Platform",
      year: "",
      blurb:
        "Full-stack store with autocomplete product search, saved search history and real-time cart state.",
      points: [],
      tags: ["Angular 19", "Spring Boot", "REST APIs", "AWS S3", "CloudFront"],
      links: {},
    },
  ],

  skills: [
    ["ai", ["LLM agents", "Multi-agent orchestration", "Tool calling (MCP)", "RAG", "Hybrid search", "Re-ranking",
            "Prompt engineering", "LLM evaluation", "Guardrails"]],
    ["languages", ["Python", "TypeScript", "SQL", "KQL", "Java"]],
    ["backend", ["FastAPI", "LangChain", "REST APIs", "Webhooks", "Event-driven services", "Docker"]],
    ["data", ["Snowflake", "Azure Data Factory", "PostgreSQL", "ETL / ELT", "Incremental loads", "FAISS", "Grafana"]],
    ["cloud", ["Azure Functions", "Container Apps", "App Insights", "AWS EKS", "AWS S3"]],
    ["frontend & tools", ["React", "Angular", "Streamlit", "Git", "CI", "Claude Code"]],
  ],

  certifications: [
    { name: "SnowPro Core Certification", by: "Snowflake", when: "Apr 2026" },
    { name: "Azure Developer Associate (AZ-204)", by: "Microsoft", when: "Earned Sep 2025" },
  ],
};
