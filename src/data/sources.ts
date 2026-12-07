import type { Source } from './types'

export const sources: Source[] = [
  {
    id: 'gfg-2024-nov',
    site: 'GeeksforGeeks',
    title: 'Tracelink Interview Experience | On campus for Internship',
    url: 'https://www.geeksforgeeks.org/interview-experiences/tracelink-interview-experience-on-campus-for-internship/',
    role: 'SDE Intern (on campus)',
    when: 'Updated 1 Nov 2024',
    outcome: 'Not selected (6 others selected)',
    status: 'read',
    summary:
      'OA with 2 coding questions, two technical rounds heavy on OOP and projects, and a 1-hour HR round with a VP that went wrong on long-term commitment.',
    rounds: [
      { name: 'Online Assessment', detail: '2 coding problems: one easy, one medium-hard (Codeforces-style).' },
      {
        name: 'Technical 1',
        detail:
          'Intro → explain the 4 pillars of OOP using your own project → a simple array problem solved greedily → deep dive into a payment-gateway project (implementation + design).',
      },
      { name: 'Technical 2', detail: 'Intro again → inheritance in depth → ACID properties in detail → project follow-ups.' },
      {
        name: 'HR (VP, ~1 hr)',
        detail:
          'Hobbies, views on money and investing, career plans. Saying "I want multiple income streams" clashed with their wish for a long-term hire. Citing a Walmart blockchain case study also landed badly.',
      },
    ],
  },
  {
    id: 'gfg-2024-may',
    site: 'GeeksforGeeks',
    title: 'Tracelink Internship Interview Experience (On Campus)',
    url: 'https://www.geeksforgeeks.org/interview-experiences/tracelink-internship-interview-experience-on-campus/',
    role: 'SDE Intern (on campus)',
    when: 'Updated 20 May 2024',
    status: 'read',
    summary:
      'Google-Form OA (time-complexity MCQs, Fibonacci, graph shortest distance), then SQL + string/array DSA, a string-similarity problem, and a short HR round.',
    rounds: [
      {
        name: 'Online Assessment (60 min)',
        detail:
          '4 MCQs on time complexity of algorithms; code Fibonacci; code shortest distance between two nodes of a graph; "why do you want to join TraceLink?"',
      },
      {
        name: 'Technical 1 (~40 min)',
        detail:
          'Resume/projects (database projects) → 2–3 simple MySQL queries + types of JOINs → reverse a string → all palindromic substrings → max consecutive 1s in an array.',
      },
      {
        name: 'Technical 2 (~35 min)',
        detail:
          'Discuss the OA algorithms → (candidate mentioned chess) explain castling → given two strings, compute a matching percentage; full code written on paper.',
      },
      {
        name: 'HR (~15 min)',
        detail:
          'Intro and family background, how the tech rounds went, plans for MBA/MS, would you leave for a higher salary elsewhere?',
      },
    ],
  },
  {
    id: 'gfg-2024-apr',
    site: 'GeeksforGeeks',
    title: 'Tracelink Interview Experience For Internship (On-Campus)',
    url: 'https://www.geeksforgeeks.org/tracelink-interview-experience-for-internship-on-campus/',
    role: 'SDE Intern (on campus)',
    when: 'Updated 29 Apr 2024',
    outcome: 'Not selected',
    status: 'read',
    summary:
      'One long interview: three resume projects grilled (scalability, teamwork, API integration), abstraction vs encapsulation, dynamic binding, binary vs general tree, and two array coding problems.',
    rounds: [
      {
        name: 'Interview',
        detail:
          'Intro → resume → Visitor Management System (functionality, scalability, solo or team) → Women Safety app (obstacles, leading the team) → GitHub Profile Detector (GitHub API) → abstraction vs encapsulation with real-life analogies → dynamic binding & runtime polymorphism → binary tree vs general tree → move zeros to the left keeping order → find the class topper from a 2D array of student marks.',
      },
    ],
  },
  {
    id: 'lc-2021',
    site: 'LeetCode',
    title: 'TraceLink | Software Engineer | Pune | Nov 2021 | (On campus)',
    url: 'https://leetcode.com/discuss/post/1666430/tracelink-software-engineer-pune-nov-202-rgt9/',
    role: 'Software Engineer (on campus)',
    when: 'Nov 2021',
    location: 'Pune',
    outcome: 'Rejected after technical round',
    status: 'excerpt',
    summary:
      'HackerRank OA: 2 coding (1 medium, 1 hard) + 1 SQL query in 60 min; 27 shortlisted. Technical round was mostly a project deep dive plus exception handling in C++/Java.',
    rounds: [
      {
        name: 'Online Assessment (HackerRank, 60 min)',
        detail: '2 coding questions (1 medium + 1 hard) and 1 SQL query (easy–medium). 27 students shortlisted.',
      },
      {
        name: 'Technical 1',
        detail:
          'Senior SE, moved quickly to the resume. In-depth project discussion, basics of the stack on the resume (Node/JS/React – frontend part skipped here), exception handling in C++/Java.',
      },
    ],
  },
  {
    id: 'lc-2023',
    site: 'LeetCode',
    title: 'Tracelink | Software Engineer I | Pune | Jan 2023 | rejected',
    url: 'https://leetcode.com/discuss/post/3222029/tracelink-software-engineer-i-pune-jan-2-x93x/',
    role: 'Software Engineer I (~1.5 yrs exp)',
    when: 'Jan 2023',
    location: 'Pune',
    outcome: 'Rejected',
    status: 'excerpt',
    summary: 'Two pure-LeetCode technical rounds: Missing Number + Find Minimum in Rotated Sorted Array, then Valid Sudoku.',
    rounds: [
      { name: 'Technical 1', detail: 'LC 268 Missing Number, LC 153 Find Minimum in Rotated Sorted Array.' },
      { name: 'Technical 2', detail: 'LC 36 Valid Sudoku.' },
    ],
  },
  {
    id: 'medium-tarun',
    site: 'Medium',
    title: 'Tracelink On campus Internship Interview Experience',
    url: 'https://medium.com/@tarun696969/tracelink-on-campus-internship-interview-experience-5070bf3650e1',
    role: 'SDE Intern (on campus)',
    when: '2024',
    status: 'excerpt',
    summary:
      'Search excerpts show the same experience as the GfG "On campus for Internship" post: payment-gateway project, OOP pillars, ACID, VP-led HR round.',
  },
  {
    id: 'gd-intern',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer (Internship) interview reviews',
    url: 'https://www.glassdoor.co.uk/Interview/TraceLink-Software-Engineer-Internship-Interview-Questions-EI_IE433432.0,9_KO10,38.htm',
    role: 'Software Engineer (Internship)',
    when: '2023 – Jan 2026',
    location: 'Pune',
    status: 'excerpt',
    summary:
      'Recent internship reviews. Jan 2026 (via university, done in 1 day): R1 technical (OOP, a DSA coding question, SQL queries, DevOps basics), R2 technical + behavioural with a manager, R3 HR. Others: a coding round of 3 DSA questions on a timer; "DSA, Java, project, puzzles"; HR asked "why TraceLink?", long-term goals, company values.',
  },
  {
    id: 'gd-sde-intern',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer Intern interview reviews',
    url: 'https://www.glassdoor.com/Interview/TraceLink-Software-Engineer-Intern-Interview-Questions-EI_IE433432.0,9_KO10,34.htm',
    role: 'SDE Intern',
    when: '2022 – 2026',
    location: 'Pune',
    status: 'excerpt',
    summary:
      'Reported: merge two sorted arrays (merge sort) with code, evaluate a postfix expression with code, reverse a string (Feb 2025, 3 rounds), "DSA is a must – 3 DSA questions plus my project architecture", technical challenges in your project (2022), and in 2026 DSA + Java/dev concepts + situational questions + live coding.',
  },
  {
    id: 'gd-se',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer interview reviews',
    url: 'https://www.glassdoor.co.in/Interview/TraceLink-Software-Engineer-Interview-Questions-EI_IE433432.0,9_KO10,27.htm',
    role: 'Software Engineer',
    when: '2021 – 2026',
    location: 'Pune',
    status: 'excerpt',
    summary:
      'A DSA-focused round with one medium binary-search question and one easy question; other reviews mention OOP + Java-specific questions in detail and writing code in Java.',
  },
  {
    id: 'gd-se1',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer I interview reviews',
    url: 'https://www.glassdoor.co.nz/Interview/TraceLink-Software-Engineer-I-Interview-Questions-EI_IE433432.0,9_KO10,29.htm',
    role: 'Software Engineer I',
    when: '2023 – 2025',
    status: 'excerpt',
    summary:
      'Technical round on resume, internship experience, OOP concepts and one medium DSA question (second round cancelled – role on hold). A 2025 review: a medium LeetCode-style coding problem.',
  },
  {
    id: 'gd-se2',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer II interview review',
    url: 'https://www.glassdoor.com/Interview/TraceLink-Software-Engineer-II-Interview-Questions-EI_IE433432.0,9_KO10,30.htm',
    role: 'Software Engineer II (experienced)',
    when: 'Jul 2020',
    location: 'Pune',
    status: 'excerpt',
    summary:
      'Design round with the technical director: given a requirement, design the system – role of each component, database architecture, challenges – with follow-ups built on your design.',
  },
  {
    id: 'gd-platform',
    site: 'Glassdoor',
    title: 'TraceLink Software Engineer – Platform interview reviews',
    url: 'https://www.glassdoor.co.in/Interview/TraceLink-Software-Engineer-Platform-Interview-Questions-EI_IE433432.0,9_KO10,36.htm',
    role: 'Software Engineer – Platform',
    when: 'Nov 2017',
    location: 'Boston, MA',
    status: 'excerpt',
    summary:
      '45-min online coding test, then 30-min whiteboard rounds. Questions: numeronym of a string ("TRACELINK" → "T7K"), find the unique numeronyms in a list of strings, design a singleton class.',
  },
  {
    id: 'gd-fullstack',
    site: 'Glassdoor',
    title: 'TraceLink Full Stack Developer interview reviews',
    url: 'https://www.glassdoor.ca/Interview/TraceLink-Full-Stack-Developer-Interview-Questions-EI_IE433432.0,9_KO10,30.htm',
    role: 'Full Stack Developer',
    when: 'Jan 2026',
    location: 'Pune',
    status: 'excerpt',
    summary: 'Node.js / React questions (frontend – skipped here) plus DSA and "some puzzles".',
  },
  {
    id: 'gd-all',
    site: 'Glassdoor',
    title: 'TraceLink – all interview questions & reviews',
    url: 'https://www.glassdoor.co.in/Interview/TraceLink-Interview-Questions-E433432.htm',
    role: 'Mixed (SDE, SDET, QA, intern, Java dev)',
    when: '2017 – 2026',
    status: 'excerpt',
    summary:
      'The full TraceLink list (~100 questions). Engineering items seen in excerpts: Missing & Repeating element (LeetCode), all triplets with a target sum (GfG), missing number, SQL for second-highest marks, "What is OOP?", runtime vs compile-time polymorphism, design a notification service (email + SMS, extensible), a DBMS round, Git, whiteboarding, an OA with graph + DP (solve 2 of 3), an IQ/skills test, DevOps + AWS test (SDET), disagreement-with-a-group, "what do you know about TraceLink?".',
  },
  {
    id: 'ab-all',
    site: 'AmbitionBox',
    title: 'TraceLink interview questions (AmbitionBox)',
    url: 'https://www.ambitionbox.com/interviews/tracelink-interview-questions',
    role: 'Mixed',
    when: '2023 – 2026',
    status: 'excerpt',
    summary:
      'Usually 2–3 rounds: coding test, technical, one-on-one. Fresher report: coding test with 3 DSA questions, then HR. Sample questions include a C++ output question and "explain your automation framework" (QA).',
  },
  {
    id: 'ab-intern',
    site: 'AmbitionBox',
    title: 'TraceLink Intern interview questions (AmbitionBox)',
    url: 'https://www.ambitionbox.com/interviews/tracelink-interview-questions/intern',
    role: 'Intern',
    when: '2023 – 2026',
    status: 'excerpt',
    summary: 'Intern-filtered AmbitionBox reviews – coding test with DSA questions followed by technical and HR rounds.',
  },
  {
    id: 'sto',
    site: 'SoftwareTestingo',
    title: 'TraceLink Inc Interview Questions And Answers',
    url: 'https://www.softwaretestingo.com/tracelink-interview-questions/',
    role: 'SDET / QA (4–7 yrs)',
    when: 'Updated Aug 2024',
    location: 'Bangalore',
    status: 'read',
    summary:
      'A 32-question list from an experienced QA/SDET interview: Selenium + core Java (interface vs abstract class, static blocks, execution order, List vs Set, HashMap vs Hashtable, final/finally/finalize, overriding + super).',
  },
  {
    id: 'jci',
    site: 'JustCrackInterview',
    title: 'Tracelink Interview Questions and Answers',
    url: 'https://www.justcrackinterview.com/interviews/tracelink/',
    role: 'Unspecified',
    when: 'Feb 2026',
    status: 'read',
    summary:
      'The page says it is an AI-assisted draft not checked by editors, with no candidate experiences. Six domain-flavoured questions; treat as low confidence.',
  },
  // ───────── TraceLink AI job postings (what they hire for, not interview reports) ─────────
  {
    id: 'job-agentic-ai',
    site: 'Job posting',
    title: 'TraceLink – Agentic AI Engineer (entry level)',
    url: 'https://jobs.volitioncapital.com/companies/tracelink/jobs/71815599-agentic-ai-engineer',
    role: 'Agentic AI Engineer (0–2 yrs, internships count)',
    when: '2026 (now closed)',
    location: 'Pune',
    status: 'read',
    summary:
      'Build agentic/GenAI systems that automate supply-chain workflows, in Python and/or Java. Multi-agent workflows (tool execution, routing, collaboration, orchestration); evaluation datasets, regression testing, behaviour monitoring; RAG pipelines, grounding, retrieval quality; lightweight fine-tuning of small language models and RL-inspired improvement loops. Required: Python/Java, AWS/GCP/Azure, LLMs, agent workflows, tool calling, multi-step reasoning, APIs, basic distributed systems, DSA. Preferred: embedding/hybrid search, reranking, relevance evaluation, SLM fine-tuning, RL for language systems, event-driven systems.',
  },
  {
    id: 'job-ml-validation',
    site: 'Job posting',
    title: 'TraceLink – ML Engineer, Agentic Systems Validation',
    url: 'https://jobs.volitioncapital.com/companies/tracelink/jobs/66129062-ml-engineer-agentic-systems-validation',
    role: 'ML Engineer – Agentic Systems Validation (0–2 yrs)',
    when: '2026 (now closed)',
    location: 'Pune',
    status: 'read',
    summary:
      'An SDET role inside the ML/AI team. End-to-end testing of multi-agent workflows: multi-step execution, tool/API-call correctness, context and state transitions, retry/fallback behaviour. Golden datasets, repeatable evaluation scenarios, CI regression. Must understand why LLM behaviour varies between runs; plan → tool use → observation → iteration loops; testing with golden tests, mocked tools, replayable scenarios and evaluation-based assertions instead of exact string matching. Nice to have: observability (Datadog, Grafana, ELK, OpenTelemetry) and AI safety (prompt injection, data leakage).',
  },
  {
    id: 'job-sdet-ai',
    site: 'Job posting',
    title: 'TraceLink – Software Engineer in Test III, Agentic AI',
    url: 'https://jobs.volitioncapital.com/companies/tracelink/jobs/71815604-software-engineer-in-test-iii-agentic-ai',
    role: 'SDET III – Agentic AI (2–5 yrs)',
    when: '2026 (now closed)',
    location: 'Pune',
    status: 'read',
    summary:
      'Java/TypeScript test automation for the TraceLink platform at millions of transactions a day. AI-specific asks: basic understanding of LLMs and GenAI; testing LLM apps (prompt validation, response evaluation); multi-agent orchestration, tool usage, chaining; AI test scenarios (edge cases, hallucination detection, output consistency); LLM metrics – accuracy, relevance, latency, robustness.',
  },
  {
    id: 'job-senior-ml',
    site: 'Job posting',
    title: 'TraceLink – Senior ML Engineer, GenAI & ML Systems',
    url: 'https://builtin.com/job/senior-applied-scientist-genai-ml-systems/8344263',
    role: 'Senior ML Engineer (6+ yrs)',
    when: '2026 (now closed)',
    location: 'Pune',
    status: 'read',
    summary:
      'Shows where the AI team is heading: multi-agent systems (planning, tool execution, long-term memory, supervision), advanced RAG (hybrid retrieval, reranking, grounding, citations, context-window optimisation), evaluation of non-deterministic AI (simulation-based testing, regression for probabilistic outputs), LLM/SLM fine-tuning, AI observability (agent tracing, prompt and tool auditing), RL/reward modelling, LangGraph/AutoGen/CrewAI/Semantic Kernel, governance in regulated environments.',
  },
  {
    id: 'tl-opus-agents',
    site: 'TraceLink',
    title: 'TraceLink launches OPUS Agents (press release)',
    url: 'https://www.tracelink.com/about/news-room/tracelink-launches-opus-agents-and-creates-new-paradigm-supply-chain-management',
    role: 'Company news',
    when: 'Apr 2026',
    status: 'excerpt',
    summary:
      'OPUS Agents are no-code enterprise AI agents that work across the end-to-end supply network: "governed AI agents" operating alongside human teams as digital teammates. Follows "Agentic Orchestration", unveiled at FutureLink Barcelona in Oct 2025, where a session presented an Intention–Objective–Task–Decision (IOTD) framework for trustworthy agent behaviour.',
  },
]

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>
