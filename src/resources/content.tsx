import type {
  About,
  BackToTop,
  Blog,
  Footer,
  Gallery,
  Home,
  Newsletter,
  Person,
  Search,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import Link from "next/link";

const person: Person = {
  firstName: "Sri",
  lastName: "Subramanian",
  name: "Sri Subramanian",
  role: "Senior Software Engineer / Software Architect",
  avatar: "/images/avatar.png",
  email: "",
  location: "America/New_York",
  languages: [],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: "Newsletter",
  description: "Not offered.",
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "Résumé",
    icon: "document",
    link: "/resume/Srikanth_Subramanian_Resume.pdf",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/sriksubramanian",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/nycsri",
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal",
  localTime: false,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/api/og/generate?title=Sri%20Subramanian",
  label: "Home",
  title: `${person.name} — ${person.role}`,
  description:
    "Senior software engineer and architect with 16+ years in financial services at Goldman Sachs and JPMorgan Chase: distributed systems, event-driven architecture and platform modernization.",
  headline: "Senior Software Engineer & Architect",
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">ChainSight</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/chainsight",
  },
  subline: (
    <>
      I'm {person.firstName}, a software engineer and architect with 16+ years of financial services
      experience at Goldman Sachs and JPMorgan Chase. I build distributed systems, event-driven
      architecture and high-throughput microservices, and independent projects in LLM applications,
      multi-agent orchestration and generative AI workflows.
    </>
  ),
  contact: {
    title: "Get in touch",
    description: "Download my résumé, or find me on LinkedIn and GitHub.",
    links: ["Résumé", "LinkedIn", "GitHub"],
  },
  featuredPosts: {
    title: "Astrastride Labs",
    linkLabel: "All Labs notes",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `${person.name}, ${person.role} based in Livingston, NJ`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: false,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <span>
        Senior Software Engineer and Architect based in Livingston, NJ, with 16+ years of financial
        services experience at Goldman Sachs and JPMorgan Chase. Hands-on technical leader
        specializing in distributed systems, event-driven architecture, high-throughput
        microservices, low-latency processing, and platform modernization. Established engineering
        standards, mentored engineers, and improved production reliability for trading and portfolio
        platforms. Experienced in Java, Scala, Python, Spring Boot, and Apache Kafka, with
        independent projects in LLM applications, multi-agent orchestration, and generative AI
        workflows. Two of them are written up in Astrastride Labs:{" "}
        <Link href="/labs/framelody">FrameLody</Link> and{" "}
        <Link href="/labs/repo-aegis">RepoAegis</Link>.
      </span>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Arccogni",
        timeframe: "November 2026 - Present",
        role: "Principal Software Engineer",
        achievements: [
          <span key="rtt">
            Building <Link href="/work/realtime-ai-translator">Realtime AI Translator</Link>, a
            Chrome extension paired with a local engine that transcribes tab audio with
            faster-whisper and streams translation through Ollama, so any browser tab plays in the
            listener's language.
          </span>,
          <span key="ltx">
            Designed and built{" "}
            <Link href="/work/ltx-music-video-builder">LTX Music Video Builder</Link>, a local
            generative pipeline that turns a prompt or inspiration link into an original song and
            short film using LTX video models in ComfyUI, an Ollama planner and reviewer, and human
            review at every stage.
          </span>,
          <span key="cmd">
            Built <Link href="/work/command-ai">Command-AI</Link>, a multimodal orchestration
            service that routes text, audio, video and vision requests to agents and streams
            progress back to the UI.
          </span>,
        ],
        images: [],
      },
      {
        company: "Goldman Sachs",
        timeframe: "November 2015 - October 2026",
        role: "Senior Software Engineer",
        achievements: [
          "Led architectural modernization of a proprietary portfolio and lending platform into domain-aligned microservices, improving fault isolation and unifying fragmented systems.",
          "Engineered a high-throughput trade ingestion service in Java and Python, parallelizing validation and enrichment through low-latency service communication to reduce tail latency by approximately 30% under peak load.",
          "Provided technical leadership across system design, code reviews, release management, and SDLC governance; mentored engineers and established test-driven development (TDD) and contract testing as department standards.",
          "Engineered event-driven microservices using Java, Scala, Spring Boot, Kafka, MongoDB, and Angular for Private Credit trading, portfolio management, valuation, and reporting.",
          "Developed near-real-time Kafka streaming pipelines with schema validation and deduplication to enforce data quality and meet audit requirements.",
          "Developed a consolidated trading and portfolio monitoring platform integrating positions, valuations, P&L, holdings, and investment activity across multiple sources for portfolio managers.",
          "Improved production reliability through observability tooling, distributed tracing, and metrics, reducing mean time to resolution (MTTR) for production incidents.",
          "Designed resilient REST APIs and integrations for real-time and batch data exchange across trading and enterprise platforms.",
          "Standardized CI/CD and containerization using Kubernetes, Docker, and Terraform with strict auditability for regulatory frameworks.",
        ],
        images: [],
      },
      {
        company: "JPMorgan Chase",
        timeframe: "August 2010 - October 2015",
        role: "Software Engineer",
        achievements: [
          "Took end-to-end technical ownership of a widely used middle- and back-office application, driving enhancements, production support, and modernization.",
          "Developed Java and Spring backend services, high-performance REST APIs, and stream-processing components for risk management and regulatory reporting platforms.",
          "Designed database schemas and indexes and optimized SQL across PostgreSQL and SQL Server for latency-sensitive trading and reporting workflows.",
          "Built automated unit, integration, and end-to-end tests with JUnit, Mockito, Jest, Cucumber, and Cypress; contributed to Jenkins CI/CD automation.",
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      { name: "Mississippi State University", description: "Master of Science (MS)" },
      { name: "Bharathidasan University", description: "Bachelor of Science (BS)" },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Architecture & Leadership",
        tags: [
          "Distributed Systems",
          "Event-Driven Architecture",
          "System Design",
          "Microservices",
          "Scalability",
          "High Availability",
          "Fault Tolerance",
          "Performance Optimization",
          "Platform Modernization",
          "Mentoring",
          "SDLC Governance",
        ].map((name) => ({ name })),
      },
      {
        title: "Languages & Backend",
        tags: [
          "Java",
          "Scala",
          "Python",
          "TypeScript",
          "JavaScript",
          "SQL",
          "Spring Boot",
          "Spring MVC/JDBC/ORM",
          "Hibernate",
          "JPA",
          "REST APIs",
        ].map((name) => ({ name })),
      },
      {
        title: "Messaging & Streaming",
        tags: [
          "Apache Kafka",
          "Consumer Groups",
          "Partitioning",
          "Event Ordering",
          "Retry Patterns",
          "Dead-Letter Queues (DLQ)",
          "Asynchronous Processing",
        ].map((name) => ({ name })),
      },
      {
        title: "Data & Frontend",
        tags: [
          "MongoDB",
          "Oracle",
          "SQL Server",
          "PostgreSQL",
          "MySQL",
          "Snowflake",
          "Sybase",
          "Angular",
          "AngularJS",
          "HTML5",
          "CSS3",
          "jQuery",
          "Responsive Web Design",
        ].map((name) => ({ name })),
      },
      {
        title: "Platform & Security",
        tags: [
          "Kubernetes",
          "Docker",
          "Terraform",
          "Jenkins",
          "Maven",
          "Git",
          "CI/CD",
          "Observability",
          "OAuth 2.0",
          "JWT",
          "Authentication",
          "Authorization",
          "Enterprise API Integration",
          "Salesforce REST",
        ].map((name) => ({ name })),
      },
      {
        title: "Testing",
        tags: [
          "TDD",
          "Contract Testing",
          "JUnit",
          "Mockito",
          "Jest",
          "Cucumber",
          "Cypress",
          "End-to-End Testing",
        ].map((name) => ({ name })),
      },
      {
        title: "Financial Technology",
        tags: [
          "Trading Systems",
          "Portfolio Management",
          "Private Credit",
          "Valuation",
          "P&L",
          "Regulatory Reporting",
          "CCAR",
        ].map((name) => ({ name })),
      },
      {
        title: "Applied AI",
        description: "From independent projects.",
        tags: [
          "LangGraph",
          "Multi-agent orchestration",
          "Ollama",
          "ComfyUI",
          "QLoRA",
          "Unsloth",
        ].map((name) => ({ name })),
      },
    ],
  },
};

const blog: Blog = {
  path: "/labs",
  label: "Labs",
  title: "Astrastride Labs — Research & Development Studio",
  description:
    "Astrastride Labs is a research studio exploring high-performance distributed systems, microservices, Kafka-based event streaming, LangGraph, agentic AI, and quantitative backtesting.",
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Work – ${person.name}`,
  description: `Selected projects by ${person.name}: options analytics, Windows tooling, local AI pipelines and developer tooling.`,
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: "Not used.",
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
