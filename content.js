/*
  Everything the site shows lives in this file.

  Add a project: copy one block inside `projects` (from `{` to `},`), paste it where you want it in the
  list, and change the text. `featured: true` gives it the big card. Put a working URL in `links.live`
  and the card gets a "Live" badge and a "Try it live" button.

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
  headline: "I turn messy data and plain questions into *answers you can check*.",
  intro:
    "I'm a software engineer in Bengaluru with 2 years of experience across Python, data and the web. " +
    "I like building things end to end, and lately I've been deep in AI agents, retrieval and evaluation: " +
    "getting an LLM to show its working so you can verify the answer. Some of what I build, you can try " +
    "right here.",
  now: "Text-to-SQL with guardrails and an eval harness",

  // ---------------------------------------------------------------- projects (shown first)
  projects: [
    {
      title: "DuckDB SQL Agent",
      year: "2026",
      featured: true,
      blurb:
        "Ask a database questions in plain English. An LLM writes the SQL, a sqlglot guard checks every " +
        "query before it runs, and failed queries go back to the model with the exact error to fix.",
      points: [
        "Allow-list guard: one SELECT, known tables only, no file or network functions, row cap, read-only connection with a timeout",
        "Schema card built from introspection plus a small semantic layer (what 'revenue' means), so the model uses the right formulas",
        "41-question execution-accuracy eval against hand-written gold SQL, three models compared",
      ],
      metrics: [["97.6%", "accuracy, gpt-oss-120b"], ["3/3", "unanswerable questions declined"], ["75", "offline tests in CI"]],
      tags: ["Python", "DuckDB", "sqlglot", "FastAPI", "Groq", "pytest", "Vercel"],
      links: { code: "https://github.com/Peduro/duckdb-sql-agent", live: "https://duckdb-sql-agent.vercel.app" },
    },
    {
      title: "tablelens",
      year: "2026",
      blurb:
        "Drop a CSV, Parquet or JSON file and get a data-quality report in about a second. DuckDB runs " +
        "inside the browser tab as WebAssembly, so the file never leaves your machine.",
      points: [
        "12 checks in plain SQL: duplicate rows, reused IDs, mixed date formats, stray whitespace, case variants, IQR outliers, negative quantities",
        "Health score with the arithmetic printed on the page, and every issue carries the query that finds its rows",
        "SQL console over the loaded table, Markdown and JSON export, no server and no build step",
      ],
      tags: ["DuckDB-WASM", "SQL", "JavaScript", "WebAssembly", "Data quality"],
      links: { code: "https://github.com/Peduro/tablelens", live: "https://peduro.github.io/tablelens/" },
    },
    {
      title: "RAG Pipeline",
      year: "2026",
      blurb:
        "Document Q&A over PDF, Word, Excel, CSV and Markdown. Hybrid retrieval (FAISS vectors + BM25, merged " +
        "with reciprocal rank fusion), cross-encoder re-ranking and cited answers, with a relevance cutoff " +
        "that says it doesn't know instead of guessing.",
      points: [
        "Incremental indexing: SHA-256 per file, only changed files are re-embedded",
        "FastAPI service (ask, upload, ingest) and a Streamlit chat UI",
      ],
      tags: ["Python", "LangChain", "FAISS", "BM25", "FastAPI", "Streamlit", "Groq"],
      links: { code: "https://github.com/Peduro/rag-pipeline" },
    },
    {
      title: "E-Commerce Platform",
      year: "",
      blurb: "Full-stack store with autocomplete product search, saved search history and real-time cart state.",
      points: [],
      tags: ["Angular 19", "Spring Boot", "REST APIs", "AWS S3", "CloudFront"],
      links: {},
    },
  ],

  // ---------------------------------------------------------------- how I build (the "about" section)
  principles: [
    {
      title: "Show the evidence",
      text:
        "An answer is only useful if you can check it. My agents attach the logs they used, the RAG pipeline " +
        "cites its sources, and the SQL agent shows the query it ran.",
    },
    {
      title: "Measure before you trust",
      text:
        "I write the eval before I tune the prompt. The SQL agent is scored against hand-written gold queries; " +
        "at work, every prompt release is replayed on past production data before it ships.",
    },
    {
      title: "Read-only by default",
      text:
        "Tools that touch real systems shouldn't be able to break them. The diagnostics MCP server I built has " +
        "100+ tools, and none of them can write.",
    },
    {
      title: "Ship the whole thing",
      text:
        "Data model, API, UI, deploy. I'd rather finish something small end to end than half-build something " +
        "big. This site is plain HTML, CSS and JavaScript.",
    },
  ],
  exploring: ["Agent evals", "Text-to-SQL", "MCP servers", "DuckDB", "Hybrid search", "Guardrails"],
  // Optional: things about you outside work (e.g. "Chess", "Long rides"). Shown only if not empty.
  offline: [],

  // ---------------------------------------------------------------- work
  work: {
    org: "tsworks",
    role: "Software Engineer",
    when: "Feb 2025 - Present",
    place: "Bengaluru",
    client: "Client project · AI & Data Engineer · current",
    stats: [
      { value: 190, suffix: "+", label: "bugs filed by the log analysis agent", note: "over 1,000+ production runs" },
      { text: "3-4", suffix: " min", label: "to triage a customer ticket", note: "down from hours, 200+ tickets" },
      { value: 100, suffix: "+", label: "read-only MCP tools", note: "across 12 production systems" },
      { value: 60, suffix: "+", label: "production data incidents resolved", note: "ADF + Snowflake platform" },
    ],
    highlights: [
      {
        kind: "Multi-agent system",
        title: "Log Analysis Agent",
        body:
          "Monitors production errors across Application Insights, Grafana Loki and GitHub, groups them by root " +
          "cause and raises deduplicated Jira bugs with the evidence attached. An orchestrator routes work to " +
          "application-specific agents that load versioned skills from Git.",
        metrics: [["190+", "bugs filed"], ["1,000+", "production runs"]],
        stack: ["Claude Managed Agents", "MCP", "KQL", "Grafana Loki", "Jira"],
      },
      {
        kind: "Event-driven agent",
        title: "Mobile App Triage Agent",
        body:
          "A Jira webhook starts one agent run per ticket on Azure Functions. It diagnoses the issue across eight " +
          "systems and posts an evidence-backed root cause after validation guardrails check the result.",
        metrics: [["3-4 min", "per ticket, was hours"], ["200+", "tickets"]],
        stack: ["Azure Functions", "Webhooks", "Guardrails", "MCP"],
      },
      {
        kind: "Tooling",
        title: "Diagnostics MCP server",
        body:
          "100+ read-only tools across 12 production systems and seven investigation playbooks. Also contributed " +
          "10+ tools to the team's Python MCP server across 39 merged pull requests.",
        metrics: [["100+", "tools"], ["39", "merged PRs"]],
        stack: ["Python", "MCP", "Snowflake", "PostgreSQL", "Grafana"],
      },
      {
        kind: "LLM evaluation",
        title: "Evaluation and release loop",
        body:
          "Regression tests from past incidents run in CI, skill usage is tracked in Grafana, and each prompt " +
          "release is replayed on historical production data before going live, with a scripted rollback.",
        metrics: [["35+", "prompt releases"]],
        stack: ["CI", "Regression evals", "Grafana"],
      },
      {
        kind: "Data engineering",
        title: "Data platform and observability",
        body:
          "Metadata-driven Azure Data Factory pipelines loading 24 source systems into Snowflake and PostgreSQL " +
          "with incremental loads, a reconciliation monitor, and a Grafana observability dashboard that replaced " +
          "a weekly report.",
        metrics: [["24", "source systems"]],
        stack: ["Azure Data Factory", "Snowflake", "PostgreSQL", "Grafana"],
      },
    ],
    earlier: [
      {
        title: "UPI Payment Portal",
        sub: "Next.js, FastAPI, PostgreSQL, AWS EKS",
        text:
          "Multi-tenant FastAPI backend with PostgreSQL Row-Level Security, JWT auth, invite-based onboarding and " +
          "role-based access, plus a real-time transaction dashboard with SNS/SES alerts.",
      },
      {
        title: "Banking & financial services platform",
        sub: "Angular Developer",
        text:
          "Angular features from Figma designs with real-time REST integration; 80%+ test coverage with " +
          "Jasmine/Karma through SonarQube gates on every PR.",
      },
      {
        title: "Company website",
        sub: "Gatsby, Strapi CMS, GraphQL, CloudFront",
        text: "Built on Strapi so non-technical teams publish on their own; FCP/LCP improved by 50%.",
      },
    ],
  },

  education: { school: "KCG College of Technology, Chennai", degree: "B.E., Electronics & Communication Engineering", year: "2023" },

  skills: [
    ["ai", ["LLM agents", "Multi-agent orchestration", "Tool calling (MCP)", "RAG", "Hybrid search", "Re-ranking",
            "Prompt engineering", "LLM evaluation", "Guardrails"]],
    ["languages", ["Python", "TypeScript", "SQL", "KQL", "Java"]],
    ["backend", ["FastAPI", "LangChain", "REST APIs", "Webhooks", "Event-driven services", "Docker"]],
    ["data", ["Snowflake", "DuckDB", "Azure Data Factory", "PostgreSQL", "ETL / ELT", "Incremental loads", "FAISS", "Grafana"]],
    ["cloud", ["Azure Functions", "Container Apps", "App Insights", "AWS EKS", "AWS S3"]],
    ["frontend & tools", ["React", "Angular", "Streamlit", "Git", "CI", "Claude Code"]],
  ],

  certifications: [
    { name: "SnowPro Core Certification", by: "Snowflake", when: "Apr 2026" },
    { name: "Azure Developer Associate (AZ-204)", by: "Microsoft", when: "Earned Sep 2025" },
  ],
};
