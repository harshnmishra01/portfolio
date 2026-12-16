/**
 * Every fact on the site comes from this file. Sources: Harsh's resume
 * (Dec 2026) and the READMEs of his public GitHub repositories.
 * Keep it honest: if something is not built, running or public, say so.
 */

export const site = {
  name: "Harsh Mishra",
  shortName: "Harsh",
  role: "Python & Django Backend Engineer",
  tagline: "Backend Software Engineer",
  description:
    "Explore Harsh Mishra’s backend engineering work, from WagonEye’s computer vision pipeline at S2 to Switchyard’s interactive rail scheduling demo.",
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
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "SDE 1 at S2 · Full-time since July 2025",
  lead: "I build backend systems for railway operations. My latest product at S2 is WagonEye, where I built the entire backend and machine learning pipeline. I also contributed to RailOps as it grew from 200 to 5,000 active users.",
  stack: "Python · Django · PostgreSQL · FastAPI",
};

/** The S2 funding-research agent, drawn step by step in the hero. */
export const pipeline = {
  title: "funding-research-agent",
  caption: "A walkthrough of the daily funding pipeline I built and operate at S2.",
  schedule: "daily · systemd timer · GCP VM",
  steps: [
    { key: "crawl", label: "Crawl", detail: "~60 government & industry portals + a rotating pool of ~2,100 queries" },
    { key: "triage", label: "Triage", detail: "filter pages by keyword before calling the model" },
    { key: "extract", label: "Extract", detail: "Gemini, Groq fallback → Pydantic-validated JSON" },
    { key: "check", label: "Check", detail: "eligibility against explicit scheme rules" },
    { key: "dedupe", label: "Dedupe", detail: "RapidFuzz + safe merge rules, expired items archived" },
    { key: "score", label: "Score", detail: "deterministic 0–100" },
    { key: "sync", label: "Sync", detail: "SQLite state → Google Sheets + HTML email report" },
  ],
};

export type SkillGroup = { name: string; items: string[]; usedIn: string };

export const skills: SkillGroup[] = [
  {
    name: "Backend",
    items: ["Python", "Django", "Django REST Framework", "FastAPI", "JWT", "OpenAPI"],
    usedIn: "I build APIs for Flutter and web clients at S2. FinTrack uses Django REST Framework and the job discovery service uses FastAPI.",
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "SQL", "Django ORM", "Materialized views", "SQLite", "Alembic"],
    usedIn: "I optimised PostgreSQL reporting at S2 and used Django ORM aggregations for FinTrack’s weekly and monthly reports.",
  },
  {
    name: "Data & AI",
    items: ["DETR", "YOLOv8", "Amazon Rekognition", "RapidFuzz", "Pydantic", "Gemini", "Groq", "MCP"],
    usedIn: "For WagonEye, I used DETR for object detection, YOLOv8 for train classification and Amazon Rekognition for optical character recognition (OCR).",
  },
  {
    name: "Cloud & operations",
    items: ["AWS EC2", "Amazon RDS", "Amazon S3", "GCP Compute Engine", "Docker Compose", "systemd", "Datadog", "Grafana"],
    usedIn: "WagonEye stores raw images and videos in Amazon S3 and uses PostgreSQL on Amazon RDS. A systemd timer schedules the funding pipeline on a GCP VM.",
  },
  {
    name: "Developer tools",
    items: ["TypeScript", "Node.js", "Vitest", "MSW", "GitHub Actions"],
    usedIn: "The PR review server uses recorded GitHub responses in tests and runs CI on Node 20 and 22.",
  },
];

export type Role = { title: string; period: string };
export type Experience = {
  org: string;
  context?: string;
  roles: Role[];
  points: string[];
  projects?: { name: string; text: string; url?: string; latest?: boolean }[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    org: "S2",
    context: "Railway operations, computer vision and automation",
    roles: [
      { title: "Software Developer (SDE 1)", period: "Jul 2025 – Present" },
      { title: "Software Developer Intern", period: "Jun 2024 – Jun 2025" },
    ],
    points: [
      "Build Django REST APIs for Flutter and web clients with the product and frontend teams.",
      "Design PostgreSQL schemas, resolve N+1 queries and use materialized views for reporting dashboards.",
      "Deploy services on AWS EC2 and Google Compute Engine and monitor them with Datadog and Grafana.",
      "Review code and mentor junior developers.",
    ],
    projects: [
      {
        name: "WagonEye",
        latest: true,
        url: "https://suvidhaen.com/wagoneye",
        text: "I built the complete backend and ML pipeline. I used DETR for object detection, YOLOv8 to classify trains and Amazon Rekognition for OCR. I stored raw images and videos in Amazon S3 and ran PostgreSQL on Amazon RDS.",
      },
      {
        name: "RailOps",
        text: "Contributed to the staff tracking and customer feedback platform as it grew from 200 to 5,000 active users.",
      },
      {
        name: "Funding research",
        text: "I built and now operate a daily Python pipeline that extracts, validates and ranks funding opportunities for the team.",
      },
    ],
    tags: ["Python", "Django", "PostgreSQL", "DETR", "YOLOv8", "AWS", "GCP", "Datadog", "Grafana"],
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
];

export type ProjectStatus = "production" | "open-source" | "partial" | "built";
export type Project = {
  slug: string;
  name: string;
  kicker: string;
  year?: string;
  study?: {
    title: string;
    paragraphs: string[];
    link?: { label: string; url: string };
  };
  evidence?: { label: string; url: string };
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
    slug: "switchyard",
    name: "Switchyard",
    kicker: "Rail scheduling · Multi-agent pathfinding",
    status: { kind: "built", label: "Live demo" },
    summary: "Two trains can each take the shortest route and still collide. I built an interactive planner that finds when to wait and when to take a detour to minimise total travel time.",
    highlights: [
      "Compare independent BFS routes with joint A* and Conflict-Based Search (CBS) on an editable 17-station network.",
      "Run searches in worker threads and save schedules for replay with a local Node.js API and SQLite.",
    ],
    stack: ["JavaScript", "Node.js", "SQLite", "Web Workers", "GitHub Actions"],
    repo: "https://github.com/harshnmishra01/switchyard",
    evidence: { label: "Try the live planner", url: "https://harshnmishra01.github.io/switchyard/" },
    study: {
      title: "Why a two-tick detour wins",
      paragraphs: [
        "In Central crossing, the three shortest routes add up to 14 train-ticks. At tick 3, two trains reach station D together. Sending one around the loop avoids the collision and brings the total to 16.",
        "CBS tries each train in turn as the one that must avoid the conflict. It replans only that train’s route and considers the lowest-cost schedule first.",
        "I checked joint A* against an independent solver on 432 small problems, then compared CBS with joint A* on 144 more.",
      ],
      link: { label: "Explore the solver tests", url: "https://github.com/harshnmishra01/switchyard/tree/main/test" },
    },
    spec: [
      { k: "scenario", v: "Six-train exchange" },
      { k: "solo BFS", v: "24 train-ticks · collision" },
      { k: "CBS", v: "29 train-ticks · conflict-free" },
      { k: "last arrival", v: "Tick 8" },
      { k: "objective", v: "Minimise the sum of arrival times" },
    ],
  },
  {
    slug: "fintrack",
    study: {
      title: "How 51 queries became one",
      paragraphs: [
        "The recent activity feed displays each record’s category and creator. The original query joined the category, but reading the creator’s name triggered another lookup for each record.",
        "Fetching both relations with select_related lets the serializer read those names from the same query. On SQLite, 1, 10 and 50 synthetic records took 2, 11 and 51 queries respectively before the change. Each took one query afterwards.",
        "This benchmark counts database calls during retrieval and serialization. It excludes authentication and makes no claim about production response times.",
      ],
      link: { label: "Benchmark and regression tests", url: "https://github.com/harshnmishra01/zorvyn/pull/1" },
    },
    name: "FinTrack API",
    kicker: "Financial reporting · Django REST Framework",
    status: { kind: "built", label: "Take-home assignment" },
    summary: "I built a finance dashboard API that separates record management from reporting and gives viewers, analysts and administrators different permissions.",
    highlights: [
      "Group records by week or month and transaction type in the Django ORM to calculate totals and counts.",
      "Use JWT authentication with refresh-token blacklisting on logout, filtered queries and soft deletion.",
    ],
    stack: ["Python", "Django REST Framework", "JWT", "django-filter", "drf-spectacular"],
    repo: "https://github.com/harshnmishra01/zorvyn",
    evidence: { label: "Reporting code", url: "https://github.com/harshnmishra01/zorvyn/blob/main/dashboard/services.py" },
    spec: [
      { k: "source", v: "Financial records" },
      { k: "bucket", v: "TruncWeek(date)" },
      { k: "group by", v: "week, type" },
      { k: "aggregate", v: "Sum(amount), Count(id)" },
      { k: "return", v: "week_start, type, total, count" },
    ],
  },
  {
    slug: "funding-agent",
    study: {
      title: "How a funding notice gets ranked",
      paragraphs: [
        "The same scheme can appear on several portals with slightly different titles. Ranking each page independently would give the team duplicate leads.",
        "I use a keyword filter before model extraction to reduce unnecessary calls. The trade-off is that a notice with unfamiliar wording can be missed. A fallback provider helps with availability, while Pydantic checks the output structure.",
        "A correctly formatted record can still describe an ineligible scheme. Explicit eligibility rules check the extracted facts. RapidFuzz suggests similar entries and merge rules decide which to combine before scoring.",
        "The team gets a ranked sheet and an email report. Keeping the score separate from the model means the same structured inputs and rules produce the same ranking score.",
      ],
    },
    name: "Funding-Research Agent",
    kicker: "Data procurement · LLM extraction",
    year: "2026",
    status: { kind: "production", label: "In daily production" },
    summary:
      "S2 needs a single list of funding opportunities from government and industry sites. I built and run the daily pipeline that delivers ranked records to a shared Google Sheet.",
    highlights: [
      "A keyword filter limits model calls to relevant pages. Gemini extracts fields, with Groq as a fallback.",
      "Pydantic checks the record structure. Separate rules check eligibility and assign a deterministic score so the model does not decide the ranking.",
      "The pipeline archives expired schemes and sends an HTML report.",
    ],
    stack: ["Python", "Gemini", "Groq", "Pydantic", "RapidFuzz", "SQLite", "Google Sheets API", "GCP", "systemd"],
    repoNote: "Company project at S2, code is private",
    demoNote: "Runs on a private VM",
    spec: [
      { k: "schedule", v: "daily · systemd timer · GCP VM" },
      { k: "sources", v: "~60 portals · pool of ~2,100 queries" },
      { k: "limits", v: "robots.txt · per-host rate limits" },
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
    status: { kind: "open-source", label: "Open source" },
    evidence: { label: "CI runs", url: "https://github.com/harshnmishra01/GitHub-PR-Review-MCP-Server/actions" },
    summary: "I built seven tools that give an MCP client a line-numbered view of a pull request. The client’s model reviews the code. The server checks proposed comments against the diff.",
    highlights: [
      "Page large diffs within a token budget and reject stale cursors when the pull request changes.",
      "Default to a dry run and pin the review to the head commit to reduce misplaced comments.",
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
      { k: "ci", v: "Node 20 and 22" },
    ],
  },
  {
    slug: "job-search-agent",
    study: {
      title: "When two job feeds list the same role",
      paragraphs: [
        "Two boards can assign different IDs to the same opening. I combine source identifiers, canonical application URLs and similarity checks to reconcile listings from multiple feeds.",
        "An opening can also disappear between runs. The discovery stage checks application links and drops dead ones. The indexed count describes the collection, not a guarantee that every job is still open.",
        "Discovery runs daily. The separate matching and document generation stage remains inactive, so there are no live matching results to report.",
      ],
    },
    name: "AI Job Search Agent",
    kicker: "Multi-source ingestion · FastAPI",
    year: "2026",
    status: { kind: "partial", label: "Discovery in daily production" },
    summary:
      "A daily ingestion service combines five job feeds with careers pages discovered through funding news. It has indexed about 3,700 jobs across 486 companies.",
    highlights: [
      "Match listings by source ID, canonical application URL and similarity, then check whether the application link is still live.",
      "Discovery runs on GCP. Claude matching, application documents and the per-user dashboard are built but inactive.",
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
];

export const moreProjects = [
  {
    name: "Flodo Task Manager",
    tests: "https://github.com/harshnmishra01/Flodo-AI-Assignment/pull/13",
    text: "Flutter and Django take-home project with one optional blocker per task. The linked API review covers cycles, blocked completion and reopening tasks in 13 tests.",
    stack: ["Django REST Framework", "SQLite", "Flutter"],
    repo: "https://github.com/harshnmishra01/Flodo-AI-Assignment",
  },
  {
    name: "Daily Status Mails",
    text: "I automated daily status emails for my team at S2. A scheduled script formats updates from a shared Google Sheet and emails the report.",
    stack: ["Google Apps Script", "Google Sheets"],
    repo: "https://github.com/harshnmishra01/automate_statusMails",
  },
];

export const achievements = [
  {
    figure: "2025",
    title: "IIIT Bhubaneswar",
    text: "B.Tech in Computer Science and Engineering · CGPA 7.67",
  },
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
];
