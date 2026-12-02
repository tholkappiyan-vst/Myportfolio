export interface PhilosophyPrinciple {
  index: string;
  title: string;
  summary: string;
  practice: string;
}

export interface TechnicalDomain {
  code: string;
  title: string;
  shortTitle: string;
  focus: string;
  topics: string[];
  engineeringQuestion: string;
  connectedTo: string[];
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  subtitle: string;
  domain: string;
  technologies: string[];
  problemStatement: string;
  engineeringApproach: string;
  architectureOverview: string;
  highlights: string[];
  technicalDecisions: {
    decision: string;
    rationale: string;
  }[];
  diagramNodes: {
    id: string;
    label: string;
    role: string;
  }[];
  diagramEdges: {
    from: string;
    to: string;
    protocol: string;
  }[];
  githubUrl: string;
  githubLabel: string;
  liveUrl?: string;
}

export interface PublicRepository {
  name: string;
  category: 'Backend & Systems' | 'AI & ML' | 'Design & Writing' | 'Web & Utilities';
  language: string;
  summary: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface BlogRepositoryInfo {
  name: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface YouTubeChannelInfo {
  name: string;
  handle: string;
  tagline: string;
  description: string;
  tracks: {
    code: string;
    title: string;
    focus: string;
  }[];
  channelUrl: string;
}

export interface JourneyEntry {
  period: string;
  title: string;
  organization: string;
  context: string;
  focusAreas: string[];
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  focus: string;
  environment: string;
}

export interface AiEraPillar {
  index: string;
  title: string;
  contrastGeneration: string;
  engineeringReality: string;
  description: string;
}

export const PROFILE = {
  name: 'Tholkappiyan',
  roles: [
    'Software Engineer',
    'Backend Developer',
    'Architecture & LLD Enthusiast',
  ],
  email: 'tholkappiyan.vst@gmail.com',
  githubUrl: 'https://github.com/tholkappiyan-vst',
  githubHandle: 'tholkappiyan-vst',
  linkedinUrl: 'https://www.linkedin.com/in/tholkappiyanvesaa/',
  blogUrl: 'https://tholkappiyan-vst.github.io/blogofopensource/',
  resumeUrl: '/assets/aistudio/Tholkappiyan_Resume_18696624.pdf',
  education: "B.Tech Information Technology, St. Joseph's Institute of Technology (2024–2028)",
  currentRole: 'Backend Developer Intern at Sodak EduTech (June 2026–Present)',
};

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    index: '01',
    title: 'Understand Before Implementing',
    summary:
      'I believe understanding the problem, constraints, and trade-offs is more important than immediately writing code.',
    practice:
      'Define invariants, failure modes, concurrency boundaries, and data access patterns on paper before opening an editor.',
  },
  {
    index: '02',
    title: 'Design Before Scaling',
    summary:
      'Good software starts with thoughtful architecture, clear abstractions, maintainability, and separation of concerns.',
    practice:
      'Model explicit boundaries between domain rules, transport layers, and persistence engines so complexity remains localized.',
  },
  {
    index: '03',
    title: 'Fundamentals Over Hype',
    summary:
      'Frameworks and AI tools evolve, but problem-solving, data structures, operating systems, databases, networking, and software design remain essential.',
    practice:
      'Ground every architectural choice in memory semantics, network round-trips, transactional guarantees, and algorithmic complexity.',
  },
];

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    code: 'A',
    title: 'Software Architecture',
    shortTitle: 'Architecture',
    focus:
      'Structuring resilient distributed services around clear failure domains, bounded contexts, and explicit consistency trade-offs.',
    topics: [
      'System Architecture',
      'Design Principles',
      'Scalability',
      'Distributed Systems',
      'Design Trade-offs',
    ],
    engineeringQuestion:
      'How do state transitions, network partitions, and latency budgets interact when load spikes?',
    connectedTo: ['B', 'C', 'E'],
  },
  {
    code: 'B',
    title: 'Low-Level Design',
    shortTitle: 'Low-Level Design',
    focus:
      'Translating domain requirements into clean object models, extensible contracts, and cohesive module boundaries.',
    topics: [
      'SOLID Principles',
      'Design Patterns',
      'UML Diagrams',
      'Object-Oriented Design',
      'Class Relationships',
    ],
    engineeringQuestion:
      'Which abstractions isolate change without introducing speculative indirection?',
    connectedTo: ['A', 'D', 'E'],
  },
  {
    code: 'C',
    title: 'Core Computer Science',
    shortTitle: 'Core CS',
    focus:
      'Understanding what happens beneath the runtime: kernel scheduling, page caches, B-tree storage engines, and TCP transport behavior.',
    topics: [
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Computer Organization',
      'Compiler Design',
    ],
    engineeringQuestion:
      'What is the hardware, syscall, and disk I/O cost of the abstraction we just introduced?',
    connectedTo: ['A', 'D', 'E'],
  },
  {
    code: 'D',
    title: 'Problem Solving',
    shortTitle: 'Problem Solving',
    focus:
      'Modeling ambiguous constraints as formal state spaces, graphs, and recurrence relations with provable bounds.',
    topics: [
      'Data Structures and Algorithms',
      'Dynamic Programming',
      'Graph Algorithms',
      'Competitive Programming',
      'Complexity Analysis',
    ],
    engineeringQuestion:
      'What is the tightest time and space invariant under adversarial input distributions?',
    connectedTo: ['B', 'C'],
  },
  {
    code: 'E',
    title: 'Backend Engineering',
    shortTitle: 'Backend Systems',
    focus:
      'Building concurrent APIs, transactional persistence layers, atomic in-memory coordination, and real-time event pipelines.',
    topics: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'PostgreSQL',
      'Redis',
      'WebSockets',
    ],
    engineeringQuestion:
      'How do we preserve atomicity, authentication integrity, and predictable throughput end-to-end?',
    connectedTo: ['A', 'B', 'C'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'lotstar',
    name: 'Lotstar / BidVault – Real-Time Auction Platform',
    subtitle: 'Atomic concurrency, anti-sniping engine & WebSocket/STOMP bidding',
    domain: 'Distributed State & Concurrency',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'WebSockets', 'JWT', 'React'],
    problemStatement:
      'In live auctions, concurrent bids arriving within milliseconds create classic read-modify-write race conditions. Relying purely on relational database row locks causes contention, stale highest-bid state, and degraded throughput at auction close.',
    engineeringApproach:
      'Separated real-time bidding throughput from durable relational persistence. Hot auction state is coordinated atomically inside Redis via Lua scripting while validated bids drain to Neon PostgreSQL every 5 seconds and live updates broadcast over WebSocket/STOMP.',
    architectureOverview:
      'Clients authenticate via stateless JWT tokens with BCrypt verification and role-based access (Admin, Auctioneer, Bidder). Incoming bids hit Spring Boot and execute an atomic Redis Lua script that validates auction status, minimum increment, and anti-sniping extensions before broadcasting over STOMP and draining asynchronously to PostgreSQL.',
    highlights: [
      'Sub-millisecond Redis Lua scripts for atomic bid verification and leader updates.',
      'Write-behind persistence draining validated bids from Redis to Neon PostgreSQL.',
      'WebSocket / STOMP real-time bid broadcasting with anti-sniping auto-extension.',
      'JWT authentication and role-based authorization across Admin, Auctioneer, and Bidder flows.',
      'Relational entity model separating PersonDetails, Bidder, Auctioneer, AuctionDetails, and BidHistory.',
    ],
    technicalDecisions: [
      {
        decision: 'Redis Lua scripting as write-behind gate',
        rationale:
          'Executes status validation, minimum increment comparison, and highest-bid updates atomically inside Redis, eliminating check-then-act races between parallel Spring Boot threads.',
      },
      {
        decision: 'Hybrid Redis + PostgreSQL persistence split',
        rationale:
          'Absorbs high-frequency bidding spikes without database row locks while preserving PostgreSQL as the auditable system of record for financial settlement.',
      },
      {
        decision: 'Configurable anti-sniping window extension',
        rationale:
          'Monitors incoming bids within the final threshold window and extends auction closing time automatically to ensure fair price discovery.',
      },
    ],
    diagramNodes: [
      { id: 'client', label: 'React + STOMP UI', role: 'JWT + Live Countdown' },
      { id: 'springboot', label: 'Spring Boot Core', role: 'AuthZ & Anti-Sniping' },
      { id: 'redis', label: 'Redis + Lua', role: 'Atomic Bid Validation' },
      { id: 'postgres', label: 'Neon PostgreSQL', role: 'Write-Behind Settlement' },
    ],
    diagramEdges: [
      { from: 'client', to: 'springboot', protocol: 'WS / HTTPS' },
      { from: 'springboot', to: 'redis', protocol: 'EVALSHA (Atomic)' },
      { from: 'redis', to: 'postgres', protocol: '5s Batch Drain' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/auction',
    githubLabel: 'View Repository',
    liveUrl: 'https://auction-coral-five.vercel.app',
  },
  {
    id: 'dead-man-switch',
    name: "Dead-Man's Switch Engine",
    subtitle: 'Automated fail-safe vault monitoring & scheduled payload dispatch',
    domain: 'Backend Scheduling & Reliability',
    technologies: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Thymeleaf', 'Docker'],
    problemStatement:
      'Time-critical fail-safe systems require deterministic state transitions and reliable background monitoring so sensitive recovery payloads are dispatched accurately if an owner misses scheduled check-in windows.',
    engineeringApproach:
      'Built a containerized Spring Boot service backed by Neon PostgreSQL and an asynchronous cron scheduler that tracks vault lifecycle states (ACTIVE, PENDING_PROOF, RELEASED) against elapsed check-in intervals.',
    architectureOverview:
      'Owners configure encrypted or sensitive vault entries, check-in intervals, and beneficiary email targets via Spring Boot and Thymeleaf. An asynchronous scheduler evaluates elapsed time deltas against active vaults, transitions overdue switches through proof verification, and dispatches beneficiary notifications.',
    highlights: [
      'Automated vault initialization with owner check-in intervals and beneficiary targets.',
      'Explicit lifecycle state tracking across ACTIVE, PENDING_PROOF, and RELEASED states.',
      'Asynchronous background cron scheduler detecting missed check-in windows.',
      'Containerized with Docker and deployed to Render with Neon PostgreSQL persistence.',
    ],
    technicalDecisions: [
      {
        decision: 'Explicit state-machine lifecycle in persistence layer',
        rationale:
          'Prevents duplicate beneficiary dispatches by transitioning vaults deterministically through PENDING_PROOF and RELEASED states.',
      },
      {
        decision: 'Dockerized Spring Boot + Neon PostgreSQL deployment',
        rationale:
          'Ensures consistent Java 17 runtime behavior and durable schedule state across container restarts.',
      },
    ],
    diagramNodes: [
      { id: 'owner', label: 'Owner Portal', role: 'Thymeleaf + Check-In' },
      { id: 'scheduler', label: 'Cron Scheduler', role: 'Elapsed Time Monitor' },
      { id: 'vaultdb', label: 'Neon PostgreSQL', role: 'Vault State Machine' },
      { id: 'dispatch', label: 'Alert Dispatcher', role: 'Beneficiary Delivery' },
    ],
    diagramEdges: [
      { from: 'owner', to: 'vaultdb', protocol: 'Check-In Update' },
      { from: 'scheduler', to: 'vaultdb', protocol: 'Delta Poll' },
      { from: 'scheduler', to: 'dispatch', protocol: 'Trigger Release' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/dead-man-switch',
    githubLabel: 'View Repository',
    liveUrl: 'https://dead-man-switch-z7h4.onrender.com',
  },
  {
    id: 'contract-guardian',
    name: 'ContractAI Guardian',
    subtitle: 'Full-stack contract clause extraction, risk scoring & explainable RAG analysis',
    domain: 'Full-Stack Architecture & Applied AI',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'LangChain', 'ChromaDB', 'Docker'],
    problemStatement:
      'Legal contracts contain dense clauses with asymmetric risk terms that non-lawyers struggle to parse, while generic LLM summaries lack clause-level traceability, risk explainability, and grounded document Q&A.',
    engineeringApproach:
      'Architected a decoupled React + TypeScript frontend and async FastAPI backend with SQLAlchemy/PostgreSQL persistence, Tesseract OCR ingestion, ChromaDB vector indexing, and explainable risk scoring.',
    architectureOverview:
      'Uploaded PDF, DOCX, or scanned contracts are parsed and split into structured clauses, scored from 1–10 per clause (0–100 overall), indexed in ChromaDB for RAG Q&A, and surfaced alongside SHAP/LIME risk explanations, side-by-side contract diffs, and negotiation alternatives.',
    highlights: [
      'Full clause extraction and category classification across PDF, DOCX, and scanned images.',
      'Clause-level and contract-level risk scoring with SHAP/LIME explainability.',
      'RAG-powered contract Q&A grounded in ChromaDB document embeddings.',
      'Side-by-side contract diffing and plain-language negotiation suggestions.',
    ],
    technicalDecisions: [
      {
        decision: 'Async FastAPI + SQLAlchemy 2.0 + Alembic migrations',
        rationale:
          'Separates long-running document analysis pipelines from authenticated REST endpoints with clean schema versioning.',
      },
      {
        decision: 'ChromaDB retrieval paired with structured clause persistence',
        rationale:
          'Combines deterministic relational clause lookups with semantic retrieval for grounded contract chat.',
      },
    ],
    diagramNodes: [
      { id: 'spa', label: 'React + TS SPA', role: 'Upload, Diff & XAI UI' },
      { id: 'fastapi', label: 'FastAPI Backend', role: 'JWT Auth & Pipeline API' },
      { id: 'xai', label: 'LangChain + XAI', role: 'Clause Risk & SHAP/LIME' },
      { id: 'stores', label: 'Postgres + ChromaDB', role: 'Relational & Vector Store' },
    ],
    diagramEdges: [
      { from: 'spa', to: 'fastapi', protocol: 'REST /api/v1' },
      { from: 'fastapi', to: 'xai', protocol: 'Analysis Job' },
      { from: 'xai', to: 'stores', protocol: 'Persist & Index' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/ContractGuardian',
    githubLabel: 'View Repository',
    liveUrl: 'https://contract-guardian-flax.vercel.app',
  },
  {
    id: 'judge0-platform',
    name: 'Judge0-Based Online Coding Platform',
    subtitle: 'Sandboxed multi-language execution & automated grading workspace',
    domain: 'Execution Infrastructure & Sandboxing',
    technologies: ['React', 'Tailwind CSS', 'Judge0', 'Docker'],
    problemStatement:
      'Executing untrusted user-submitted code across multiple programming languages introduces security isolation risks, inconsistent compiler environments, and complex test-case evaluation pipelines.',
    engineeringApproach:
      'Built an interactive coding workspace backed by containerized Judge0 execution workers. Submissions are packaged with language identifiers, stdin/expected stdout test suites, and evaluated inside isolated Docker containers.',
    architectureOverview:
      'The React frontend provides an interactive editor, problem viewer, and admin problem management interface. Code submissions dispatch to the Judge0 execution API running on Docker, which schedules isolated sandboxes, captures stdout/stderr/exit status, and returns verdict details per test case.',
    highlights: [
      'Interactive online code editor tailored for structured problem solving.',
      'Multi-language code execution powered by Judge0 workers.',
      'Automated test case evaluation verifying output correctness across edge cases.',
      'Admin-managed coding problems for curating statements and test suites.',
      'Container-based code execution infrastructure isolating untrusted submissions.',
    ],
    technicalDecisions: [
      {
        decision: 'Docker-isolated Judge0 execution engine',
        rationale:
          'Decouples application state from arbitrary code execution, enforcing memory, CPU, and filesystem boundaries via containerization.',
      },
      {
        decision: 'Structured test-case pipeline per submission',
        rationale:
          'Normalizes evaluation across heterogeneous compilers and runtimes through uniform stdin/stdout contract checks.',
      },
      {
        decision: 'Dedicated admin problem authoring workflow',
        rationale:
          'Separates problem curation and hidden test-case management from the learner execution path.',
      },
    ],
    diagramNodes: [
      { id: 'ui', label: 'React Editor UI', role: 'Code Authoring & Admin' },
      { id: 'judge', label: 'Judge0 API', role: 'Queue & Verdict Engine' },
      { id: 'docker', label: 'Docker Sandboxes', role: 'Isolated Runtimes' },
      { id: 'cases', label: 'Test Suite Evaluator', role: 'Stdout & Status Diff' },
    ],
    diagramEdges: [
      { from: 'ui', to: 'judge', protocol: 'Submission Payload' },
      { from: 'judge', to: 'docker', protocol: 'Container Exec' },
      { from: 'docker', to: 'cases', protocol: 'Stream Result' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/Sodak_coding_platform',
    githubLabel: 'View Repository',
  },
  {
    id: 'ticket-booking-assistant',
    name: 'Movie Ticket Assistant – Queued Multi-Agent Service',
    subtitle: 'Idempotent job queue with supervisor delegation and specialist boundaries',
    domain: 'Queue Architecture & Agentic Systems',
    technologies: ['Python', 'SQLite Queue', 'Pytest', 'Worker Architecture'],
    problemStatement:
      'Agent workflows that trigger external side effects like ticket booking or SMS notifications risk double-booking or partial failure if a worker crashes mid-execution.',
    engineeringApproach:
      'Designed an asynchronous queue-and-worker service backed by agent.db where a supervisor delegates read-only showtime lookup to a browse specialist and idempotent transactional booking to a booking specialist.',
    architectureOverview:
      'Customer queries enter a persistent SQLite job queue processed by background workers. The supervisor routes intent between bounded specialist tools while idempotency keys ensure side effects (booking and customer notifications) run at most once per key across worker restarts.',
    highlights: [
      'Persistent job queue decoupling customer requests from worker execution.',
      'Strict role isolation between read-only browse specialist and transactional booking specialist.',
      'Idempotency-key protection preventing duplicate ticket bookings on worker crashes.',
      'Automated test suite under pytest verifying queue and booking invariants.',
    ],
    technicalDecisions: [
      {
        decision: 'Queue-backed worker model over synchronous request execution',
        rationale:
          'Enables crash recovery and decoupled retry semantics without blocking incoming user requests.',
      },
      {
        decision: 'Per-key idempotency guard on side-effect tools',
        rationale:
          'Guarantees book_tickets and notify_customer execute once even if a worker dies mid-run.',
      },
    ],
    diagramNodes: [
      { id: 'queue', label: 'Job Queue (agent.db)', role: 'Durable Task Ledger' },
      { id: 'worker', label: 'Worker + Supervisor', role: 'Intent Orchestration' },
      { id: 'browse', label: 'Browse Specialist', role: 'Movies & Showtimes' },
      { id: 'booking', label: 'Booking Specialist', role: 'Idempotent Side Effects' },
    ],
    diagramEdges: [
      { from: 'queue', to: 'worker', protocol: 'Claim Job' },
      { from: 'worker', to: 'browse', protocol: 'Read-Only Tool' },
      { from: 'worker', to: 'booking', protocol: 'Idempotent Key' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/ticket_booking_assisstent',
    githubLabel: 'View Repository',
  },
  {
    id: 'smile-detection',
    name: 'Smile Detection System',
    subtitle: 'Image classification pipeline using classical statistical learning',
    domain: 'Applied Machine Learning & Classification',
    technologies: ['Python', 'Machine Learning', 'Streamlit', 'Scikit-learn'],
    problemStatement:
      'Building a lightweight, interpretable image classification workflow that accurately separates smiling versus non-smiling facial expressions without requiring heavy deep-learning compute overhead.',
    engineeringApproach:
      'Implemented an end-to-end preprocessing, feature vectorization, and binary classification pipeline in Scikit-learn using Logistic Regression, paired with an interactive Streamlit inference interface.',
    architectureOverview:
      'Input images pass through consistent grayscale resizing and feature flattening before entering a trained Scikit-learn Logistic Regression classifier. Model evaluation validates decision boundaries on held-out splits, and Streamlit exposes real-time image upload and prediction feedback.',
    highlights: [
      'Image-based smile classification with deterministic preprocessing.',
      'Logistic Regression classifier chosen for speed and interpretability.',
      'Structured model training and evaluation workflow in Scikit-learn.',
      'Interactive Streamlit web interface deployed live for testing image predictions.',
    ],
    technicalDecisions: [
      {
        decision: 'Logistic Regression over heavyweight CNN architectures',
        rationale:
          'Provides fast training iteration, transparent probabilistic decision weights, and low inference latency on standard CPU environments.',
      },
      {
        decision: 'Streamlit for rapid evaluation interface',
        rationale:
          'Enables immediate visual verification of preprocessing alignment and edge-case predictions without maintaining separate frontend boilerplate.',
      },
    ],
    diagramNodes: [
      { id: 'input', label: 'Image Input', role: 'Upload via Streamlit' },
      { id: 'prep', label: 'Preprocessing', role: 'Normalize & Vectorize' },
      { id: 'model', label: 'Logistic Regression', role: 'Scikit-learn Classifier' },
      { id: 'output', label: 'Classification Output', role: 'Probability & Label' },
    ],
    diagramEdges: [
      { from: 'input', to: 'prep', protocol: 'Pixel Matrix' },
      { from: 'prep', to: 'model', protocol: 'Feature Vector' },
      { from: 'model', to: 'output', protocol: 'Sigmoid Score' },
    ],
    githubUrl: 'https://github.com/tholkappiyan-vst/SmileorNotSmile_face-_detection',
    githubLabel: 'View Repository',
    liveUrl: 'https://firstml-7cpurhm9churdbxnlr3x6d.streamlit.app/',
  },
];

export const PUBLIC_REPOSITORIES: PublicRepository[] = [
  {
    name: 'auction',
    category: 'Backend & Systems',
    language: 'Java · Spring Boot · Redis',
    summary: 'BidVault / Lotstar real-time auction platform with Redis Lua atomic bidding, WebSocket/STOMP broadcast, and PostgreSQL settlement.',
    githubUrl: 'https://github.com/tholkappiyan-vst/auction',
    liveUrl: 'https://auction-coral-five.vercel.app',
  },
  {
    name: 'dead-man-switch',
    category: 'Backend & Systems',
    language: 'Java 17 · Spring Boot · Docker',
    summary: 'Automated fail-safe vault system with scheduled check-in monitoring and Neon PostgreSQL persistence.',
    githubUrl: 'https://github.com/tholkappiyan-vst/dead-man-switch',
    liveUrl: 'https://dead-man-switch-z7h4.onrender.com',
  },
  {
    name: 'ContractGuardian',
    category: 'AI & ML',
    language: 'Python · FastAPI · TypeScript',
    summary: 'ContractAI Guardian platform for clause extraction, risk scoring, SHAP/LIME explainability, and RAG contract analysis.',
    githubUrl: 'https://github.com/tholkappiyan-vst/ContractGuardian',
    liveUrl: 'https://contract-guardian-flax.vercel.app',
  },
  {
    name: 'ticket_booking_assisstent',
    category: 'Backend & Systems',
    language: 'Python · Queue · Agents',
    summary: 'End-to-end queued agent service with supervisor delegation, specialist isolation, and idempotent side-effect execution.',
    githubUrl: 'https://github.com/tholkappiyan-vst/ticket_booking_assisstent',
  },
  {
    name: 'Sodak_coding_platform',
    category: 'Backend & Systems',
    language: 'React · Judge0 · Docker',
    summary: 'Judge0-based online coding platform supporting multi-language execution, automated test cases, and admin problem curation.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Sodak_coding_platform',
  },
  {
    name: 'SmileorNotSmile_face-_detection',
    category: 'AI & ML',
    language: 'Python · Scikit-learn · Streamlit',
    summary: 'Predictive image classification web app using Logistic Regression to detect smiling vs. non-smiling expressions.',
    githubUrl: 'https://github.com/tholkappiyan-vst/SmileorNotSmile_face-_detection',
    liveUrl: 'https://firstml-7cpurhm9churdbxnlr3x6d.streamlit.app/',
  },
  {
    name: 'Tenfinity',
    category: 'AI & ML',
    language: 'JavaScript · React · Docker',
    summary: 'Full-stack multi-service workspace combining React 19 frontend, backend API, compiler tooling, and containerized deployment.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Tenfinity',
  },
  {
    name: 'coding_platform',
    category: 'AI & ML',
    language: 'Python',
    summary: 'AI code classifier and analyzer repository exploring automated static/semantic code classification.',
    githubUrl: 'https://github.com/tholkappiyan-vst/coding_platform',
  },
  {
    name: 'blogofopensource',
    category: 'Design & Writing',
    language: 'HTML5 · CSS3',
    summary: 'Zero-framework static technical blog publishing software engineering lessons and open-source repository walkthroughs.',
    githubUrl: 'https://github.com/tholkappiyan-vst/blogofopensource',
    liveUrl: 'https://tholkappiyan-vst.github.io/blogofopensource/',
  },
  {
    name: 'Tourist',
    category: 'AI & ML',
    language: 'Python · Streamlit · Pandas',
    summary: 'Interactive Indian travel destination recommender built with Python, Pandas, and Streamlit over curated places datasets.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Tourist',
  },
  {
    name: 'Weather-',
    category: 'Web & Utilities',
    language: 'JavaScript · HTML5 · REST API',
    summary: 'Real-time weather dashboard integrating external atmospheric REST APIs with an interactive geographical map view.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Weather-',
    liveUrl: 'https://tholkappiyan-vst.github.io/Weather-/',
  },
  {
    name: 'Stone_paper_scissor_game',
    category: 'Web & Utilities',
    language: 'HTML · CSS · JavaScript',
    summary: 'Lightweight interactive browser-based Rock Paper Scissors implementation.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Stone_paper_scissor_game',
  },
  {
    name: 'Calculator-',
    category: 'Web & Utilities',
    language: 'HTML · CSS · JavaScript',
    summary: 'Clean browser-based arithmetic calculator built with core web standards.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Calculator-',
  },
  {
    name: 'Myportfolio',
    category: 'Design & Writing',
    language: 'TypeScript · React',
    summary: 'Engineering portfolio source repository showcasing systems thinking, architecture case studies, and technical writing.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Myportfolio',
  },
  {
    name: 'Myportfolio-',
    category: 'Design & Writing',
    language: 'Web',
    summary: 'Previous portfolio layout iteration exploring personal developer showcase structures.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Myportfolio-',
  },
  {
    name: 'Myport',
    category: 'Design & Writing',
    language: 'HTML',
    summary: 'Early static HTML portfolio experiment.',
    githubUrl: 'https://github.com/tholkappiyan-vst/Myport',
  },
  {
    name: 'tholkappiyan-vst',
    category: 'Design & Writing',
    language: 'Markdown',
    summary: 'GitHub profile configuration highlighting engineering focus, featured systems, and developer goals.',
    githubUrl: 'https://github.com/tholkappiyan-vst/tholkappiyan-vst',
  },
];

export const BLOG_REPOSITORY: BlogRepositoryInfo = {
  name: 'blogofopensource',
  title: 'Blog of Open Source',
  tagline: 'Learn, build, and share open-source knowledge',
  description:
    'A personal technical publication built purely with semantic HTML5 and CSS3—zero JavaScript or external frameworks—where I share practical software engineering lessons gained from building systems, solving problems, and exploring open-source software.',
  stack: ['HTML5', 'CSS3', 'GitHub Pages'],
  githubUrl: 'https://github.com/tholkappiyan-vst/blogofopensource',
  liveUrl: 'https://tholkappiyan-vst.github.io/blogofopensource/',
};

export const YOUTUBE_CHANNEL: YouTubeChannelInfo = {
  name: 'write code read code',
  handle: '@writecodereadcode',
  tagline: 'Teaching Low-Level Design, OOP, and Data Structures & Algorithms',
  description:
    'Video walkthroughs focused on translating engineering fundamentals into clean, readable code—breaking down Low-Level Design, Object-Oriented Programming, and Data Structures & Algorithms step by step.',
  tracks: [
    {
      code: 'LLD',
      title: 'Low-Level Design',
      focus: 'Designing extensible class structures, interfaces, SOLID boundaries, and real-world system modules.',
    },
    {
      code: 'OOP',
      title: 'Object-Oriented Programming',
      focus: 'Core encapsulation, polymorphism, abstraction, composition, and maintainable object modeling.',
    },
    {
      code: 'DSA',
      title: 'Data Structures & Algorithms',
      focus: 'Problem-solving patterns, state modeling, complexity analysis, and algorithmic intuition.',
    },
  ],
  channelUrl: 'https://www.youtube.com/@writecodereadcode',
};

export const ENGINEERING_JOURNEY: JourneyEntry[] = [];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'Tholkappiyan05',
    url: 'https://leetcode.com/u/Tholkappiyan05/',
    focus: 'Data structures, algorithmic patterns, and interview-grade optimization.',
    environment: 'Algorithmic Patterns',
  },
  {
    platform: 'Codeforces',
    handle: 'Tholkappiyan_vst_',
    url: 'https://codeforces.com/profile/Tholkappiyan_vst_',
    focus: 'Timed problem solving, constructive algorithms, and mathematical reasoning.',
    environment: 'Competitive Contests',
  },
  {
    platform: 'AtCoder',
    handle: 'Tholkappiyan',
    url: 'https://atcoder.jp/users/Tholkappiyan',
    focus: 'Clean dynamic programming formulations and rigorous edge-case precision.',
    environment: 'Formal Problem Solving',
  },
  {
    platform: 'GitHub',
    handle: 'tholkappiyan-vst',
    url: 'https://github.com/tholkappiyan-vst',
    focus: 'Backend engineering projects, systems experiments, and open technical writing.',
    environment: 'Source & Systems',
  },
];

export const AI_ERA_PILLARS: AiEraPillar[] = [
  {
    index: '01',
    title: 'Architectural Thinking',
    contrastGeneration: 'Synthesizing isolated snippets on prompt',
    engineeringReality: 'Defining service boundaries, ownership, and failure isolation',
    description:
      'Knowing how components interact over unreliable networks matters far more than typing syntax faster.',
  },
  {
    index: '02',
    title: 'Engineering Judgment',
    contrastGeneration: 'Accepting plausible-looking default libraries',
    engineeringReality: 'Evaluating consistency, latency, cost, and maintainability trade-offs',
    description:
      'Every technical decision borrows against future complexity; judgment determines which debt is worth taking.',
  },
  {
    index: '03',
    title: 'System-Level Problem Solving',
    contrastGeneration: 'Patching local symptoms inside one function',
    engineeringReality: 'Diagnosing race conditions, backpressure, lock contention, and bottlenecks',
    description:
      'Real production failures emerge between layers—at the intersection of queues, caches, threads, and storage.',
  },
  {
    index: '04',
    title: 'Deep Computer Science Fundamentals',
    contrastGeneration: 'Treating runtimes and databases as opaque black boxes',
    engineeringReality: 'Reasoning from OS threads, B-trees, TCP sockets, and algorithmic bounds',
    description:
      'When abstractions leak under scale, only first-principles computer science reveals what is actually happening.',
  },
];
