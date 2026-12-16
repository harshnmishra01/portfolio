/**
 * Every fact on the site comes from this file. Sources: Harsh's resume
 * (Dec 2026) and the READMEs of his public GitHub repositories.
 * Keep it honest: if something is not built, running or public, say so.
 */

export const site = {
  name: "Harsh Mishra",
  shortName: "Harsh",
  role: "Backend Engineer",
  tagline: "Backend engineer, shipping AI.",
  description:
    "Harsh Mishra is a backend engineer at S2 building Python, Django and FastAPI services, PostgreSQL data systems and LLM agents that run in daily production.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://harshnmishra01.github.io/portfolio").replace(/\/$/, ""),
  email: "harshnmishra01@gmail.com",
  phone: { display: "+91 95341 17011", tel: "+919534117011" },
  github: "https://github.com/harshnmishra01",
  githubHandle: "harshnmishra01",
  linkedin: "https://www.linkedin.com/in/codedharsh/",
  linkedinHandle: "codedharsh",
  resumePath: "/resume/Harsh_Mishra_Resume.pdf",
  current: { title: "Software Developer (SDE 1)", company: "S2", since: "Jul 2025" },
  keywords: [
    "Harsh Mishra",
    "backend engineer",
    "software engineer",
    "Python",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "LLM agents",
    "MCP server",
    "data pipelines",
    "IIIT Bhubaneswar",
  ],
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Software Developer (SDE 1) at S2",
  lead: "I build Python services, PostgreSQL data systems and LLM agents that keep running after the demo: validated outputs, fallbacks, deterministic scoring and tests.",
};

/** The S2 funding-research agent, drawn step by step in the hero. */
export const pipeline = {
  title: "funding-research-agent",
  caption: "The daily run of the data procurement agent I built and run at S2.",
  schedule: "daily · systemd timer · GCP VM",
  steps: [
    { key: "crawl", label: "Crawl", detail: "~60 government & industry portals + a rotating pool of ~2,100 queries" },
    { key: "triage", label: "Triage", detail: "keyword gate decides which pages earn an LLM call" },
    { key: "extract", label: "Extract", detail: "Gemini, Groq fallback → Pydantic-validated JSON" },
    { key: "check", label: "Check", detail: "eligibility against explicit scheme rules" },
    { key: "dedupe", label: "Dedupe", detail: "RapidFuzz + safe merge rules, expired items archived" },
    { key: "score", label: "Score", detail: "deterministic 0–100" },
    { key: "sync", label: "Sync", detail: "SQLite state → Google Sheets + HTML email report" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a backend engineer at S2. I joined as an intern in June 2024 while finishing my B.Tech in Computer Science at IIIT Bhubaneswar, and moved to full-time in July 2025.",
    "Most of my work is the part users never see: REST APIs for Flutter and web clients, PostgreSQL schemas and the queries behind reporting dashboards, scrapers that turn messy public portals into clean records, and deployments on AWS and GCP that I watch in Datadog and Grafana.",
    "Lately I ship LLM features the same way I ship everything else: structured outputs, fallbacks, deterministic scoring and tests, so they keep working on day 300, not just on demo day.",
  ],
  facts: [
    { label: "Now", value: "SDE 1 at S2" },
    { label: "Experience", value: "1.5 yrs full-time, after a 1-year internship" },
    { label: "Education", value: "B.Tech CSE, IIIT Bhubaneswar (2025)" },
    { label: "Focus", value: "Python backends, data pipelines, LLM agents" },
  ],
};

export const stats = [
  { value: 5000, prefix: "", suffix: "", label: "active users on RailOps, grown from 200", note: "Contributed at S2" },
  { value: 2100, prefix: "~", suffix: "", label: "rotating search queries crawled by my agent", note: "Plus ~60 portals, daily" },
  { value: 78, prefix: "", suffix: "", label: "tests in my open-source MCP server", note: "CI on Node 20 & 22" },
  { value: 206, prefix: "#", suffix: "", label: "of 20,000+ in the CySecK CTF", note: "IISc & Cisco" },
];

export type SkillGroup = { name: string; items: string[]; usedIn: string };

export const skills: SkillGroup[] = [
  {
    name: "Backend",
    items: ["Django", "Django REST Framework", "FastAPI", "SQLAlchemy", "Alembic", "REST API design", "JWT", "OAuth 2.0", "OpenAPI / Swagger", "Background workers & job queues"],
    usedIn: "S2 services, FinTrack API, Flodo, AI Job Search Agent",
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "Schema design", "Query optimisation", "Materialized views", "SQLite", "pandas"],
    usedIn: "Fixed N+1 bottlenecks and added materialized views for S2 reporting",
  },
  {
    name: "AI / LLM",
    items: ["Anthropic Claude API", "Google Gemini", "Groq", "LangGraph", "Tool calling & agents", "Structured outputs (Pydantic)", "Model Context Protocol", "Prompt engineering"],
    usedIn: "Funding-research agent, AI Job Search Agent, PR Review MCP Server",
  },
  {
    name: "Data & Automation",
    items: ["Selenium WebDriver", "BeautifulSoup", "trafilatura", "RSS ingestion", "Rate-limited crawling", "RapidFuzz", "cron & systemd timers", "Google Sheets / Drive APIs", "Google Apps Script"],
    usedIn: "S2Analytica (RailMadad extraction), funding-research agent, status-mail automation",
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS EC2", "GCP Compute Engine", "Docker", "Docker Compose", "Linux", "systemd", "GitHub Actions", "Git"],
    usedIn: "Production services and agents at S2",
  },
  {
    name: "Languages",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "Dart", "C", "C++"],
    usedIn: "Python daily; TypeScript for the MCP server; Dart for Flutter",
  },
  {
    name: "Frontend",
    items: ["Next.js", "Flutter", "HTML", "CSS"],
    usedIn: "Flodo (Flutter), job-agent dashboard (Next.js), this site",
  },
  {
    name: "Testing & Monitoring",
    items: ["pytest", "Vitest", "msw", "Datadog", "Grafana"],
    usedIn: "78 Vitest tests on the MCP server; Datadog & Grafana for S2 services",
  },
];

export const marquee = [
  "Python", "Django", "FastAPI", "PostgreSQL", "LLM agents", "Pydantic", "Selenium",
  "Docker", "GCP", "AWS", "TypeScript", "MCP", "Gemini", "Claude", "RapidFuzz", "systemd",
];

export type Role = { title: string; period: string };
export type Experience = {
  org: string;
  context?: string;
  roles: Role[];
  points: string[];
  projects?: { name: string; text: string }[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    org: "S2",
    roles: [
      { title: "Software Developer (SDE 1)", period: "Jul 2025 – Present" },
      { title: "Software Developer Intern", period: "Jun 2024 – Jun 2025" },
    ],
    points: [
      "Develop Python/Django services and REST APIs for Flutter and web clients, working with the product and frontend teams.",
      "Designed and optimised PostgreSQL schemas and complex SQL for operational and analytics workloads; resolved N+1 bottlenecks and added materialized views to speed up reporting.",
      "Deploy, scale and monitor production services on AWS EC2 and GCP Compute Engine (Datadog, Grafana), serving thousands of users.",
      "Review code, mentor junior developers, and automated the team's daily status emails with Google Apps Script.",
    ],
    projects: [
      {
        name: "Funding-research agent",
        text: "S2's multi-source data procurement agent, which I built and run solo, in daily production on a GCP VM. LLM extraction with Pydantic validation, RapidFuzz dedup, deterministic scoring and Google Sheets sync.",
      },
      {
        name: "S2Analytica",
        text: "Selenium WebDriver automation that extracts operational data from Indian Railways' RailMadad portal on cron schedules, feeding backend services and analytics dashboards over high-volume feedback data.",
      },
      {
        name: "RailOps",
        text: "Contributed to a staff-tracking and customer-feedback analysis platform that scaled from 200 to 5,000 active users.",
      },
    ],
    tags: ["Python", "Django", "PostgreSQL", "Selenium", "AWS", "GCP", "Datadog", "Grafana"],
  },
  {
    org: "Infosec Society",
    context: "IIIT Bhubaneswar",
    roles: [{ title: "Tech Lead", period: "Aug 2023 – May 2024" }],
    points: [
      "Led the college's cybersecurity club.",
      "Coordinated a hackathon with 20+ teams from across colleges.",
    ],
    tags: ["Security", "CTF", "Leadership"],
  },
  {
    org: "IIIT Bhubaneswar",
    roles: [{ title: "B.Tech, Computer Science & Engineering", period: "Graduated 2025" }],
    points: ["CGPA 7.67. Worked at S2 alongside the final year of the degree."],
    tags: ["Computer Science"],
  },
];

export type ProjectStatus = "production" | "open-source" | "partial" | "built";
export type Project = {
  slug: string;
  name: string;
  kicker: string;
  year: string;
  status: { kind: ProjectStatus; label: string };
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  repoNote?: string;
  demoNote?: string;
  command?: string;
  spec: { k: string; v: string }[];
};

export const projects: Project[] = [
  {
    slug: "funding-agent",
    name: "Funding-Research Agent",
    kicker: "Data procurement · LLM extraction",
    year: "2026",
    status: { kind: "production", label: "In daily production" },
    summary:
      "S2's multi-source data procurement agent, which I built and run on my own. Every day it crawls government and industry portals, turns unstructured scheme pages into structured, deduplicated, scored records, and syncs them to the team's Google Sheet.",
    highlights: [
      "Crawls ~60 portals plus a rotating pool of ~2,100 search queries, politely: robots.txt-aware with per-host rate limits.",
      "A keyword triage gate decides which pages earn one LLM call (Gemini, Groq fallback); output is Pydantic-validated JSON checked against explicit scheme rules.",
      "RapidFuzz dedup with safe merge rules, auto-archiving of expired items, deterministic 0–100 scoring, SQLite state, Sheets sync and HTML email reports.",
    ],
    stack: ["Python", "Gemini", "Groq", "Pydantic", "RapidFuzz", "SQLite", "Google Sheets API", "GCP", "systemd"],
    repoNote: "Company project at S2, code is private",
    demoNote: "Runs on a private VM",
    spec: [
      { k: "schedule", v: "daily · systemd timer · GCP VM" },
      { k: "sources", v: "~60 portals + ~2,100 rotating queries" },
      { k: "politeness", v: "robots.txt · per-host rate limits" },
      { k: "llm", v: "gemini → groq fallback" },
      { k: "output", v: "pydantic-validated json" },
      { k: "dedup", v: "rapidfuzz · safe merge rules" },
      { k: "score", v: "deterministic 0–100" },
      { k: "sync", v: "sqlite → google sheets + email" },
    ],
  },
  {
    slug: "pr-review-mcp",
    name: "GitHub PR Review MCP Server",
    kicker: "Open source · Model Context Protocol",
    year: "2026",
    status: { kind: "open-source", label: "Open source · CI green" },
    summary:
      "An MCP server that gives an LLM client (Claude Desktop, Claude Code or any MCP client) the tools to review GitHub pull requests well. The client's model does the reviewing; the server hands it a right-sized, line-numbered view of the PR and refuses to post comments GitHub would reject.",
    highlights: [
      "7 tools and a review prompt: diff paged under a token budget, deterministic risk scoring, file content at any ref, and a review builder that checks every line comment against the diff.",
      "create_review defaults to dry run and pins the head SHA, so a force-pushed PR or a bad line number never turns into a wrong review.",
      "fetch client with an ETag/LRU cache, rate-limit backoff and read-only retries; 78 Vitest tests with recorded fixtures, CI on Node 20 and 22.",
    ],
    stack: ["TypeScript", "Node.js", "MCP SDK", "zod", "GitHub REST API", "Vitest", "msw", "GitHub Actions"],
    repo: "https://github.com/harshnmishra01/GitHub-PR-Review-MCP-Server",
    command: "npx -y github:harshnmishra01/GitHub-PR-Review-MCP-Server",
    spec: [
      { k: "tools", v: "7 · get_diff, analyze_pr_risk, create_review …" },
      { k: "diff", v: "hunks paged under max_tokens" },
      { k: "risk", v: "path + regex rules, score 0–100" },
      { k: "safety", v: "dry_run: true by default" },
      { k: "cache", v: "etag / if-none-match · lru" },
      { k: "tests", v: "78 · vitest + msw fixtures" },
      { k: "ci", v: "node 20 ✓ · node 22 ✓" },
    ],
  },
  {
    slug: "job-search-agent",
    name: "AI Job Search Agent",
    kicker: "Multi-source ingestion · FastAPI",
    year: "2026",
    status: { kind: "partial", label: "Discovery in daily production" },
    summary:
      "A multi-user job-discovery agent. Its ingestion pipeline runs daily on a GCP VM: it traces funding news to company careers pages and ATS boards, pulls five job feeds, and keeps only clean, live, deduplicated openings.",
    highlights: [
      "Traces funding-news RSS to careers pages and ATS boards, and pulls Remotive, RemoteOK, Himalayas, HN Who's Hiring and Adzuna.",
      "Normalises and deduplicates by source ID, canonical apply URL and similarity, then verifies each opening is still live: ~3,700 jobs indexed from 486 companies.",
      "Next stage, built but not switched on yet: Claude-based match scoring and fact-checked application documents, with a per-user Google Sheet and Next.js dashboard.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Docker Compose", "GCP", "Claude API", "Next.js"],
    repoNote: "Private repository",
    spec: [
      { k: "feeds", v: "remotive · remoteok · himalayas · hn · adzuna" },
      { k: "trace", v: "funding news → careers page → ATS" },
      { k: "dedup", v: "source id · canonical url · similarity" },
      { k: "verify", v: "dead links dropped" },
      { k: "indexed", v: "~3,700 jobs · 486 companies" },
      { k: "next", v: "claude matching (built, not live)" },
    ],
  },
  {
    slug: "flodo",
    name: "Flodo Task Manager",
    kicker: "Full-stack · Flutter + DRF",
    year: "2026",
    status: { kind: "built", label: "Take-home assignment" },
    summary:
      "A full-stack task manager with a Flutter client and a Django REST Framework API, built for Flodo AI's assignment. The interesting part is the data model: tasks can be blocked by other tasks.",
    highlights: [
      "\"Blocked by\" dependencies: a task stays de-emphasised and locked until its prerequisites are done.",
      "300 ms debounced search with match highlighting, status filter chips and draft persistence.",
      "Optimistic swipe-to-delete with undo: the DELETE only goes out if the user doesn't take it back. OpenAPI 3 docs via drf-spectacular.",
    ],
    stack: ["Flutter", "Dart", "Provider", "Django REST Framework", "drf-spectacular", "SQLite"],
    repo: "https://github.com/harshnmishra01/Flodo-AI-Assignment",
    spec: [
      { k: "client", v: "flutter · provider" },
      { k: "api", v: "django rest framework" },
      { k: "model", v: "task.blocked_by → [task]" },
      { k: "search", v: "300 ms debounce" },
      { k: "delete", v: "optimistic · undo" },
      { k: "docs", v: "openapi 3 · swagger ui" },
    ],
  },
];

export const moreProjects = [
  {
    name: "FinTrack API",
    text: "Take-home assignment: a finance-dashboard backend with JWT auth (refresh-token blacklist on logout), Viewer / Analyst / Admin roles, soft-deleted records, filters, and ORM-aggregated monthly and weekly trends.",
    stack: ["Django REST Framework", "JWT", "django-filter", "drf-spectacular"],
    repo: "https://github.com/harshnmishra01/zorvyn",
  },
  {
    name: "Daily Status Mails",
    text: "Google Apps Script that turns a shared Sheet into a formatted daily status email on a time-driven trigger. Built for my teammates at S2; 5 stars on GitHub.",
    stack: ["Google Apps Script", "Google Sheets"],
    repo: "https://github.com/harshnmishra01/automate_statusMails",
  },
  {
    name: "Network Traffic Analyzer",
    text: "A small Scapy tool that analyses network traffic: source and destination IPs, the ports in use and more.",
    stack: ["Python", "Scapy"],
    repo: "https://github.com/harshnmishra01/Network-Traffic-Analyzer",
  },
  {
    name: "Encryption Tool",
    text: "Encryption and decryption with the Blowfish cipher, for safer transmission of data.",
    stack: ["Python", "Blowfish"],
    repo: "https://github.com/harshnmishra01/Encryption",
  },
];

export const achievements = [
  {
    figure: "#206",
    title: "CySecK Capture The Flag",
    text: "Ranked 206 out of 20,000+ participants in the CTF run by IISc and Cisco.",
  },
  {
    figure: "20+",
    title: "Teams at our hackathon",
    text: "As Tech Lead of IIIT Bhubaneswar's Infosec Society, I coordinated a cybersecurity hackathon with 20+ teams from across colleges.",
  },
  {
    figure: "200→5k",
    title: "RailOps growth",
    text: "Contributed to the S2 platform for staff tracking and feedback analysis as it scaled from 200 to 5,000 active users.",
  },
  {
    figure: "Intern→SDE",
    title: "Converted to full-time",
    text: "Joined S2 as a Software Developer Intern in June 2024 and moved to SDE 1 in July 2025.",
  },
  {
    figure: "Daily",
    title: "An agent in production",
    text: "Built, and run on my own, an LLM-backed data procurement agent that runs every day on a GCP VM.",
  },
  {
    figure: "78",
    title: "Tests on an open-source MCP server",
    text: "Shipped a TypeScript MCP server for PR reviews with 78 tests and CI on Node 20 and 22.",
  },
];

export const achievementsFootnote = "Also certified in Ethical Hacking.";
