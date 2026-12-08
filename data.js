/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * All portfolio content, links, section toggles, and SEO metadata live here.
 * Edit this file directly in GitHub's web editor and commit—no build step.
 *
 * Editing tips:
 * - Add an entry: copy-paste the commented template at the bottom of a list.
 * - Hide any optional field: set it to "" (or []) or remove the property.
 *   The UI omits missing fields cleanly without broken links or extra gaps.
 * - Hide a whole section: set its boolean in `sections` to `false`.
 * - Reorder items: move objects up or down inside their array.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  /**
   * 1. SEO & BROWSER TAB METADATA
   * `app.js` updates <title> and <meta> tags dynamically from this object.
   * For social link preview bots that do not execute JS, also mirror any
   * critical title/description changes in `index.html`.
   */
  seo: {
    title: "Bharath Pagadala — Backend Engineer (Java & Node.js)",
    description:
      "Backend engineer with 6 years of experience building high-throughput microservices, telecom billing and subscription platforms, and reliable REST APIs.",
    url: "https://bharathpagadala.is-a.dev/",
    siteName: "Bharath Pagadala",
    author: "Bharath Pagadala",
    ogImage: "", // Optional: e.g. "https://bharathpagadala.is-a.dev/og.png"
  },

  /**
   * 2. SECTION VISIBILITY TOGGLES
   * Flip any section to `false` to hide it immediately.
   */
  sections: {
    impact: true,
    experience: true,
    projects: true,
    stack: true,
    footer: true,
  },

  /**
   * 3. UI CHROME, SECTION HEADINGS & LABELS
   * Customize header handle, section titles/kickers, and button/toast copy.
   */
  ui: {
    headerLabel: "bharathpagadala.is-a.dev",
    showHeaderNav: true,
    headings: {
      impact: {
        kicker: "01", // Optional monospace index/label ("" to hide)
        navLabel: "Impact", // Short link text in top header
        title: "Selected Impact",
        subtitle: "", // Optional short note below heading
      },
      experience: {
        kicker: "02",
        navLabel: "Experience",
        title: "Experience",
        subtitle: "",
      },
      projects: {
        kicker: "03",
        navLabel: "Projects",
        title: "Projects & Open Source",
        subtitle: "",
      },
      stack: {
        kicker: "04",
        navLabel: "Stack",
        title: "Technical Stack",
        subtitle: "",
      },
    },
    labels: {
      emailButton: "Email",
      emailCopiedToast: "Email copied to clipboard",
      emailTodoToast: "Placeholder email copied — update TODO in data.js",
      todoLinkToast: "Placeholder link — update TODO in data.js",
      githubLink: "GitHub",
      linkedinLink: "LinkedIn",
      resumeLink: "Resume",
      projectUrlLink: "Live / Package",
      projectRepoLink: "GitHub",
      experienceUrlLink: "Reference",
      impactUrlLink: "Details",
      themeToggleAria: "Toggle light and dark theme",
      themeLightLabel: "Light",
      themeDarkLabel: "Dark",
      backToTop: "Back to top",
    },
  },

  /**
   * 4. PROFILE / HERO
   * Replace the `TODO:` placeholders below with your actual email and URLs.
   * Set any link (email, github, linkedin, resumeUrl) to "" to hide it cleanly.
   */
  profile: {
    name: "Bharath Pagadala",
    headline: "Backend Engineer (Java & Node.js)",
    subheadline: "Custom Software Engineering Senior Analyst · 6 Years Experience",
    summary:
      "Backend engineer building high-throughput microservices, telecom billing and subscription platforms, and reliable REST APIs. Focused on clean low-level design, component ownership, production performance optimization, and practical system design.",
    status:
      "Based in India · Open to Senior Backend, Module Lead, and Tech Lead roles (Hyderabad, Chennai, Bengaluru, Pune, or remote/hybrid).",
    showStatusDot: true,
    links: {
      email: "TODO: bharath.pagadala@example.com",
      github: "TODO: https://github.com/your-username",
      linkedin: "TODO: https://linkedin.com/in/your-username",
      resumeUrl: "./resume.pdf", // Place resume.pdf in repo root, or set "" to hide
    },
  },

  /**
   * 5. SELECTED IMPACT
   * Fields per entry:
   * - title (required): Headline for the impact highlight
   * - metric (optional): Monospace metric tag ("" to hide)
   * - subtitle (optional): Extra domain/team context ("" to hide)
   * - description (required): Concise summary of work and measurable outcome
   * - tags (optional): Array of short monospace tags ([] to hide)
   * - url (optional): Link to architecture note, post, or PR ("" to hide)
   */
  impact: [
    {
      title: "Pre-Core Enrichment & Microbilling Microservice",
      metric: "-90% latency & DB load",
      subtitle: "",
      description:
        "Designed and built a pre-Core filtering microservice that intercepts insufficient-funds requests upstream, protecting legacy telecom databases and cutting response times by 90%.",
      tags: [],
      url: "",
    },
    {
      title: "Payments & Direct Carrier Billing (DCB) Flows",
      metric: "HLD & Integrations",
      subtitle: "",
      description:
        "Authored High-Level Design flows for asynchronous credit card payments in Direct Carrier Billing and partner-specific inclusive VAT exemption logic (Apple via Boku).",
      tags: [],
      url: "",
    },
    {
      title: "Production Debugging & Revenue Observability",
      metric: "56,000+ audit events",
      subtitle: "",
      description:
        "Isolated legacy production defects impacting self-care transaction history queries (ER_MODIFY transaction type edge cases) and built Kibana Painless scripted analytics to extract and sum revenue figures from JSON audit payloads.",
      tags: [],
      url: "",
    },

    /* ---- TEMPLATE: Copy & uncomment to add a new impact highlight ----
    {
      title: "Initiative or System Name",
      metric: "-40% p99 latency",
      subtitle: "Billing Platform",
      description:
        "One or two concise sentences describing what you built and the measurable outcome.",
      tags: ["Java", "Spring Boot"],
      url: "",
    },
    */
  ],

  /**
   * 6. EXPERIENCE
   * Fields per entry:
   * - role (required): Role title
   * - subtitle (optional): Company, client, or team name ("" to hide)
   * - period (optional): Tenure or date range in monospace ("" to hide)
   * - location (optional): City or remote/hybrid ("" to hide)
   * - summary (optional): Paragraph overview of scope and ownership ("" to hide)
   * - highlights (optional): Array of bullet points ([] to hide)
   * - tags (optional): Array of tech tags ([] to hide)
   * - url (optional): Company or team URL ("" to hide)
   */
  experience: [
    {
      role: "Custom Software Engineering Senior Analyst / Backend Engineer",
      subtitle: "",
      period: "6 Years Experience",
      location: "",
      summary:
        "Developing, owning, and scaling Java and Node.js backend services for Vodacom's Event Rating and subscription management ecosystem—covering low-level design, component ownership, REST API reliability, database tuning, and cross-system integrations.",
      highlights: [],
      tags: [],
      url: "",
    },

    /* ---- TEMPLATE: Copy & uncomment to add a new experience entry ----
    {
      role: "Senior Backend Engineer",
      subtitle: "Company Name",
      period: "2024 – Present",
      location: "Hyderabad · Hybrid",
      summary: "Brief scope of ownership and backend systems maintained.",
      highlights: [
        "Owned low-level design and rollout of core billing microservice.",
        "Reduced database query latency via indexing and upstream validation.",
      ],
      tags: ["Java 21", "Spring Boot", "PostgreSQL"],
      url: "https://example.com",
    },
    */
  ],

  /**
   * 7. PROJECTS & OPEN SOURCE
   * Fields per entry:
   * - name (required): Project or repository name
   * - subtitle (optional): Short label such as "npm package" ("" to hide)
   * - metric (optional): Monospace stat or status tag ("" to hide)
   * - description (required): Concise summary of what it does
   * - tags (optional): Array of topic/tech tags ([] to hide)
   * - url (optional): Live demo, docs, or npm package URL ("" to hide)
   * - repo (optional): GitHub repository URL ("" to hide)
   */
  projects: [
    {
      name: "elu-async-logger",
      subtitle: "npm package",
      metric: "",
      description:
        "Published npm package for lightweight asynchronous logging in Node.js.",
      tags: ["Node.js", "npm"],
      url: "TODO: https://www.npmjs.com/package/elu-async-logger",
      repo: "TODO: https://github.com/your-username/elu-async-logger",
    },
    {
      name: "telegramBot & cric",
      subtitle: "GitHub repositories",
      metric: "",
      description: "Personal backend and automation repositories on GitHub.",
      tags: ["Backend", "Automation"],
      url: "",
      repo: "TODO: https://github.com/your-username?tab=repositories",
    },
    {
      name: "AI Tooling & Backend Experiments",
      subtitle: "R&D",
      metric: "",
      description:
        "Exploring Agentic AI workflows, Retrieval-Augmented Generation (RAG), and Model Context Protocol (MCP) alongside backend engineering tooling.",
      tags: ["Agentic AI", "RAG", "MCP"],
      url: "",
      repo: "",
    },

    /* ---- TEMPLATE: Copy & uncomment to add a new project ----
    {
      name: "project-name",
      subtitle: "CLI Tool",
      metric: "",
      description: "Concise one-sentence summary of what the project solves.",
      tags: ["Java", "REST API"],
      url: "https://example.com",
      repo: "https://github.com/your-username/project-name",
    },
    */
  ],

  /**
   * 8. TECHNICAL STACK
   * Plain grouped lists—no progress bars or percentage ratings.
   * Empty categories or empty item strings are skipped automatically.
   */
  stack: [
    {
      category: "Core Backend",
      items: [
        "Java (11/17/21)",
        "Spring Boot",
        "Node.js",
        "JavaScript",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      category: "Data & Persistence",
      items: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "JPA / Hibernate"],
    },
    {
      category: "Design & Operations",
      items: [
        "Low-Level Design (LLD)",
        "System Design",
        "Kibana",
        "Mermaid.js",
        "Production Debugging",
      ],
    },
    {
      category: "Exploring",
      items: ["Agentic AI", "RAG", "Model Context Protocol (MCP)"],
    },

    /* ---- TEMPLATE: Copy & uncomment to add a new stack category ----
    {
      category: "Infrastructure & Testing",
      items: ["Docker", "JUnit 5", "GitHub Actions"],
    },
    */
  ],

  /**
   * 9. FOOTER
   * Set `text` or `note` to "" to omit either line.
   */
  footer: {
    text: "Bharath Pagadala · Backend Engineering Portfolio",
    note: "Static zero-build site · Edit content via data.js",
    showBackToTop: true,
  },
};
