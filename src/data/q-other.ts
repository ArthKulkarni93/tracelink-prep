import type { Question } from './types'
import { link } from './links'

export const otherQuestions: Question[] = [
  // ───────────────────────── DESIGN – REPORTED ─────────────────────────
  {
    id: 'design-notification',
    category: 'design',
    title: 'Design a notification service (email + SMS, extensible)',
    prompt:
      'Design a notification service that sends email and SMS, built so that new notification types (push, WhatsApp…) can be added without changing existing code.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    hot: true,
    practice: [link('AlgoMaster: scalable notification service', 'https://blog.algomaster.io/p/design-a-scalable-notification-service')],
    answer:
      'This is an Open/Closed-principle LLD test. interface NotificationChannel { boolean supports(Type t); void send(Notification n); } with EmailChannel and SmsChannel implementations; a NotificationService takes a List<NotificationChannel> (or a Map<Type, Channel> built by a factory) and dispatches. Adding Push means one new class and zero edits. Add a Notification model (recipient, template, payload), a retry with backoff, and a queue (SQS/Kafka) between the API and the workers for scale. Mention user preferences, rate limiting, idempotency keys and delivery status. Patterns: Strategy + Factory (+ Observer if event-driven).',
  },
  {
    id: 'design-requirement-system',
    category: 'design',
    title: 'Given a requirement, design the system (design round)',
    prompt:
      'The technical director gave a requirement and asked for a full design – the role of each component, the database architecture, and the challenges – with follow-ups built on your answer.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-se2'],
    caveat: 'Reported for an experienced SE II role (2020). Interns usually get a lighter version, such as your project\'s architecture.',
    answer:
      'Use a fixed script: 1) clarify functional and non-functional requirements (scale, latency, consistency); 2) core entities and APIs; 3) high-level boxes: client → LB → stateless services → DB/cache/queue; 4) data model and the SQL vs NoSQL choice; 5) deep-dive one bottleneck (indexing, caching, sharding, async processing); 6) failure modes and trade-offs. Talk through the trade-offs as you go.',
  },
  {
    id: 'design-serialized-api',
    category: 'design',
    title: 'Design a scalable API for tracking serialized products',
    prompt:
      'Design an API that records and queries the journey of individually serialized drug packs through the supply chain (manufacturer → distributor → pharmacy).',
    evidence: 'reported',
    round: 'Technical',
    sources: ['jci'],
    caveat: 'From an AI-drafted page with no candidate attribution. Included because it is exactly TraceLink\'s domain (DSCSA serialization).',
    answer:
      'Entities: Product (GTIN), SerializedItem (GTIN + serial = SGTIN, lot, expiry), Event (commission, aggregate, ship, receive, dispense – modelled on the EPCIS standard), Partner. APIs: POST /events (batch, idempotency key), GET /items/{sgtin}/history (paginated), GET /items?lot=… Store events append-only (event sourcing), partitioned by GTIN or time; index by SGTIN; a read model or cache for the current state. Use async ingestion via a queue, verify partner auth (OAuth2/mTLS), keep audit logs, and validate the event sequence (you cannot ship before commissioning).',
  },

  // ───────────────────────── DESIGN – PREP ─────────────────────────
  ...(
    [
      ['design-prep-patterns', 'Design patterns: Factory, Strategy, Observer, Builder, Singleton', 'One-line intent plus a Java example for each. Strategy/Factory power the notification-service answer; Builder for objects with many optional fields; Observer for events.'],
      ['design-prep-parking', 'LLD: Parking lot', 'Classes: ParkingLot, Level, Spot (size types), Vehicle hierarchy, Ticket, a payment strategy. Focus on responsibilities and extensibility, not the UI.'],
      ['design-prep-rest', 'REST API design principles', 'Resources as nouns, HTTP verbs, proper status codes, pagination (cursor), filtering, versioning (/v1), idempotency for PUT/retries, validation and error format, auth (JWT/OAuth2).'],
      ['design-prep-micro', 'Monolith vs microservices', 'Microservices: independent deploys and scaling and team ownership, at the cost of network calls, distributed transactions (saga) and observability. TraceLink job posts list microservices on AWS – relate it to their platform.'],
      ['design-prep-scaling', 'Scaling basics: load balancer, caching, replication, sharding, queues', 'Horizontal scaling of stateless services behind an LB; Redis cache (cache-aside, TTL, invalidation); read replicas; sharding by key; message queues for async work and back-pressure; CAP trade-off.'],
      ['design-prep-url', 'HLD warm-up: URL shortener', 'Base62 of an ID or hash, a KV store, a 301/302 redirect, a cache for hot links, analytics via async events. A good 15-minute practice design.'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'design',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'Technical',
      sources: ['gd-all', 'gd-se2', 'gd-sde-intern'],
      answer,
      why: 'TraceLink has asked for a notification-service LLD, a singleton, system design, and project architecture. These build that muscle.',
    }),
  ),

  // ───────────────────────── DEVOPS / CLOUD / GIT ─────────────────────────
  {
    id: 'devops-basics',
    category: 'devops',
    title: 'Basics of DevOps (round 1, Jan 2026 internship)',
    prompt: 'The first technical round mixed OOP, a DSA problem, SQL queries and basic DevOps questions.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-intern'],
    hot: true,
    answer:
      'DevOps = culture + automation to ship faster and more reliably. Know: CI (build + test on every push) vs CD (continuous delivery vs deployment); a pipeline (lint → test → build image → push → deploy); Docker (image vs container, Dockerfile layers); container vs VM (shared kernel vs a full OS); Kubernetes basics (pod, deployment, service); IaC (Terraform); monitoring and logs; blue-green and canary releases.',
  },
  {
    id: 'devops-aws',
    category: 'devops',
    title: 'Test on DevOps and AWS',
    prompt: 'A 2023 SDET candidate in Pune got a test on DevOps and AWS, followed by a round of tricky situational questions.',
    evidence: 'reported',
    round: 'OA',
    sources: ['gd-all'],
    caveat: 'Reported for an SDET role; still a signal that cloud basics matter at TraceLink.',
    answer:
      'AWS core: EC2 (VMs), S3 (object storage), RDS (managed SQL), DynamoDB (NoSQL), Lambda (serverless), IAM (users/roles/policies – least privilege), VPC (subnets, security groups), SQS/SNS (queues/pub-sub), CloudWatch (metrics/logs), ELB + Auto Scaling. Know one use case for each.',
  },
  {
    id: 'devops-git',
    category: 'devops',
    title: 'Git questions',
    prompt: 'Git came up among the reported interview topics.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    answer:
      'merge (keeps history, merge commit) vs rebase (linear history; never rebase shared branches). reset (moves HEAD; --soft/--mixed/--hard) vs revert (a new commit that undoes, safe on shared branches). cherry-pick, stash, fetch vs pull, resolving merge conflicts, branching strategy (feature branches + PRs), .gitignore.',
  },
  {
    id: 'devops-prep-docker',
    category: 'devops',
    title: 'Docker: image vs container, Dockerfile, Docker vs VM',
    prompt: 'Docker: image vs container, Dockerfile, Docker vs VM',
    evidence: 'prep',
    round: 'Technical',
    sources: ['gd-intern', 'gd-all'],
    answer:
      'Image = a read-only layered template; container = a running instance of it. Dockerfile: FROM, COPY, RUN, EXPOSE, CMD; layer caching means you order steps from least to most frequently changing. Containers share the host kernel (fast, light); VMs virtualise the hardware with a full guest OS (stronger isolation).',
    why: 'TraceLink job tags include Docker and AWS, and DevOps basics were asked in 2026.',
  },
  {
    id: 'devops-prep-cicd',
    category: 'devops',
    title: 'Explain a CI/CD pipeline you would set up for your project',
    prompt: 'Explain a CI/CD pipeline you would set up for your project',
    evidence: 'prep',
    round: 'Technical',
    sources: ['gd-intern'],
    answer:
      'GitHub Actions on PR: install → lint → unit tests → build. On merge to main: build a Docker image → push to a registry → deploy to staging → smoke tests → manual or automatic promotion to prod. Secrets in the CI vault, rollback by redeploying the previous image tag.',
    why: 'DevOps basics were in round 1 of the Jan 2026 internship interviews.',
  },

  // ───────────────────────── PROJECTS & RESUME ─────────────────────────
  {
    id: 'proj-deep-dive',
    category: 'projects',
    title: 'In-depth project discussion – implementation and design',
    prompt:
      'The interviewer picks a project from your resume and goes deep: how you built it, why you designed it that way, what you would change. One candidate spent most of round 1 on a payment-gateway project.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['lc-2021', 'gfg-2024-nov', 'medium-tarun', 'gd-sde-intern'],
    hot: true,
    answer:
      'For your top 2 projects prepare a 60-second pitch: problem → your role → stack → architecture → the hardest bug → result/metric. Then be ready for: why this DB, the schema, API endpoints, auth, how you would scale to 10× users, what breaks first, and what you would do differently. Projects decided several rejections in these write-ups, so prepare them as seriously as DSA.',
  },
  {
    id: 'proj-architecture',
    category: 'projects',
    title: 'Explain your project\'s architecture',
    prompt: 'Draw and explain the architecture of your project (asked together with 3 DSA questions).',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-sde-intern'],
    hot: true,
    answer:
      'Draw the boxes: client → API/server → DB (+ cache/queue/3rd-party APIs). Explain the request flow for one key feature end to end, where data lives, how auth works, and how you deployed it. Name the trade-offs you made.',
  },
  {
    id: 'proj-scalability-team',
    category: 'projects',
    title: 'Project functionality, scalability, and solo vs team',
    prompt: 'For an internship project: what does it do, how would it scale, and was it individual or team work?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-apr'],
    answer:
      'Be honest about team size and your exact contribution ("I owned the booking API and DB schema"). Scalability: stateless servers behind a load balancer, DB indexes, caching, pagination, async jobs for slow work, read replicas.',
  },
  {
    id: 'proj-obstacles-leadership',
    category: 'projects',
    title: 'Obstacles faced, how you overcame them as team lead, qualities of a good leader',
    prompt:
      'What obstacles came up while building the project? How did you handle them as team leader? What makes a good team leader, and how did you coordinate the team?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-apr'],
    answer:
      'Use STAR with one technical obstacle (an API rate limit, a data bug) and one people obstacle (a missed deadline, unclear ownership). Good-leader traits: clarity of goals, unblocking others, sharing credit, owning failures, listening. Coordination: standups, a task board, code reviews, clear ownership.',
  },
  {
    id: 'proj-api-integration',
    category: 'projects',
    title: 'How did your project use a third-party API? How was the data extracted?',
    prompt: 'For a GitHub Profile Detector project: what role did GitHub play, how did you extract profile data, and how did you integrate the GitHub API?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-apr'],
    answer:
      'Know your API\'s auth (tokens/OAuth), endpoints used, rate limits and how you handled them (caching, backoff), pagination, error handling, and where keys are stored (env vars, not in the repo).',
  },
  {
    id: 'proj-challenges',
    category: 'projects',
    title: 'Technical challenges faced during a project and how you countered them',
    prompt: 'Describe the hardest technical problem in one of your projects and how you solved it.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-sde-intern'],
    answer:
      'Pick a real debugging story: symptom → hypotheses → how you narrowed it down (logs, profiler, minimal repro) → fix → what you changed so it would not happen again. Give numbers if possible (latency 2s → 200ms).',
  },
  {
    id: 'proj-stack-basics',
    category: 'projects',
    title: 'Basics of every technology listed on your resume',
    prompt:
      'Whatever stack is on your resume gets quizzed. One candidate with Node.js projects was asked Node basics (the React/JS part is frontend and skipped here).',
    evidence: 'reported',
    round: 'Technical',
    sources: ['lc-2021', 'gd-fullstack'],
    answer:
      'Remove anything from your resume you cannot explain for 5 minutes. For backend stacks: Node event loop and async/await, Express middleware, Spring Boot DI/annotations, REST, ORM vs raw SQL, JWT auth.',
  },
  {
    id: 'proj-internship',
    category: 'projects',
    title: 'Resume, internship experience, and the impact you had',
    prompt: 'Walk through your resume and your internship experience.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-se1', 'gfg-2024-apr'],
    answer:
      'For each experience: team/product, what you built, the stack, one measurable outcome, and one thing you learned. Keep it under 2 minutes; let them pick what to dig into.',
  },
  {
    id: 'proj-hobby-castling',
    category: 'projects',
    title: 'Anything you mention is fair game (chess → "explain castling")',
    prompt: 'A candidate mentioned chess in the intro and was asked to explain castling.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gfg-2024-may'],
    answer:
      'Castling: the king moves two squares toward a rook and the rook jumps to the square the king crossed. Allowed only if neither has moved, the squares between are empty, and the king is not in check and does not pass through or land on an attacked square. The general lesson: only list hobbies you can talk about in depth.',
  },

  // ───────────────────────── PUZZLES & APTITUDE ─────────────────────────
  {
    id: 'puzzle-reported',
    category: 'puzzles',
    title: 'Puzzles in the technical round',
    prompt:
      'Several reviews list "puzzles" alongside DSA, Java and projects (internship 2023–25, Full Stack Jan 2026, Software Developer). The exact puzzles were not shared, so the classics below are the prep set.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-intern', 'gd-fullstack', 'gd-all'],
    practice: [link('GfG: Puzzles', 'https://www.geeksforgeeks.org/aptitude/puzzles/')],
    answer:
      'Think aloud, state your assumptions, try small cases, and look for binary search or a symmetry trick. Interviewers grade the reasoning process, not just the final number.',
  },
  ...(
    [
      ['puzzle-horses', '25 horses, 5 tracks – find the fastest 3 (no timer)', '7 races. 5 heats → a race of the 5 winners (race 6) → the top-3 candidates are A1, A2, A3, B1, B2, C1 where A is the fastest heat; A1 is the fastest, so race the other 5 (race 7) and take the top 2.'],
      ['puzzle-eggs', '2 eggs, 100 floors – minimum drops in the worst case', '14. Drop from floor 14, then 27 (14+13), 39, … decreasing the step each time so the worst case stays 14; n(n+1)/2 ≥ 100 → n = 14.'],
      ['puzzle-ropes', 'Two ropes each burn in 60 min (unevenly) – measure 45 min', 'Light rope A at both ends and rope B at one end. A finishes at 30 min; then light B\'s other end, and it finishes 15 min later → 45.'],
      ['puzzle-jugs', '3 L and 5 L jugs – measure exactly 4 L', 'Fill 5, pour into 3 (2 left in the 5), empty 3, pour the 2 in, fill 5, top up 3 (needs 1) → 4 left in the 5-litre jug.'],
      ['puzzle-8balls', '8 identical balls, one heavier – find it in 2 weighings', 'Weigh 3 vs 3. If balanced → weigh the remaining 2. If not → take the heavier 3, weigh 1 vs 1; if balanced it is the third.'],
      ['puzzle-bridge', 'Bridge and torch: 1, 2, 5, 10 minutes – cross in minimum time', '17: (1,2) cross 2 → 1 returns 1 → (5,10) cross 10 → 2 returns 2 → (1,2) cross 2.'],
      ['puzzle-100doors', '100 doors toggled by 100 people – which stay open?', 'Door k is toggled once per divisor of k; only perfect squares have an odd number of divisors → doors 1, 4, 9, …, 100 (10 doors).'],
      ['puzzle-poison', '1000 bottles, 1 poisoned, 10 rats, one test – find it', 'Number the bottles 0–999 in binary (10 bits). Rat i drinks from every bottle with bit i set. The dead rats spell out the binary number of the poisoned bottle.'],
      ['puzzle-guards', 'Two doors, two guards (one always lies) – one question', 'Ask either guard: "Which door would the other guard say leads to freedom?" Then take the opposite door.'],
      ['puzzle-coinbags', '10 bags of coins, one bag fake (1.1 g vs 1 g) – one weighing', 'Take i coins from bag i (1+2+…+10 = 55). Excess weight ÷ 0.1 g = the fake bag\'s number.'],
      ['puzzle-switches', '3 switches outside, 3 bulbs inside – one visit', 'Turn on switch 1 for a few minutes, turn it off, turn on switch 2, then enter: on → 2, off but warm → 1, off and cold → 3.'],
      ['puzzle-clock', 'Angle between clock hands at 3:15', 'Hour hand = 3×30 + 15×0.5 = 97.5°, minute hand = 90° → 7.5°. Formula: |30H − 5.5M|.'],
      ['puzzle-hourglass', 'Measure 9 minutes with 4-min and 7-min hourglasses', 'Start both. At 4 flip the 4. At 7 flip the 7 (1 min left in the 4). At 8 the 4 runs out; the 7 has run 1 min → flip it back → it finishes at 9.'],
      ['puzzle-monty', 'Monty Hall – switch or stay?', 'Switch: win probability 2/3 vs 1/3. Your first pick is right 1/3 of the time, and the host\'s reveal pushes the remaining 2/3 onto the other door.'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'puzzles',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'Technical',
      sources: ['gd-intern', 'gd-fullstack'],
      answer,
      why: 'TraceLink reviews mention puzzles without naming them. These are the most commonly asked interview puzzles.',
    }),
  ),

  // ───────────────────────── HR & BEHAVIOURAL – REPORTED ─────────────────────────
  {
    id: 'hr-intro',
    category: 'hr',
    title: 'Tell me about yourself (asked in every round)',
    prompt: 'Self-introduction – asked again at the start of the second technical round and in HR.',
    evidence: 'reported',
    round: 'Any',
    sources: ['gfg-2024-nov', 'gfg-2024-may', 'gfg-2024-apr', 'sto'],
    hot: true,
    answer:
      '60–90 seconds: who you are (college, branch) → what you build (1–2 projects with impact) → what you are strong at (Java/backend/DSA) → why this role at TraceLink. Do not mention hobbies you cannot discuss in depth.',
  },
  {
    id: 'hr-why-tracelink',
    category: 'hr',
    title: 'Why TraceLink? / Why do you want to join us?',
    prompt: 'Asked even as the last question of the OA form, and again in HR.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-may', 'gd-intern'],
    hot: true,
    answer:
      'Mission: TraceLink runs the digital network that tracks medicines from manufacturer to patient (DSCSA serialization, OPUS platform, 290k+ network members), so your code has real patient-safety impact. Product: a multi-enterprise SaaS platform – a hard distributed-systems and data problem. Fit: Java/AWS/microservices stack matches what you want to grow in. Pune is their large engineering centre. End with a long-term intent – they explicitly value it.',
  },
  {
    id: 'hr-long-term-goals',
    category: 'hr',
    title: 'Your long-term career goals / career plans',
    prompt: 'Where do you see your career going? What are your long-term goals?',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-intern', 'gfg-2024-nov'],
    hot: true,
    answer:
      'Frame it around growing inside the company: strong backend engineer → owning services → tech lead / architect in supply-chain SaaS. A real cautionary tale from the write-ups: a candidate said they wanted "multiple income streams", the VP read it as a flight risk, and they were not selected. Signal stability and a wish to convert the internship into a PPO.',
  },
  {
    id: 'hr-company-values',
    category: 'hr',
    title: 'Company values, and how your goals align with them',
    prompt: 'The usual HR questions about the company\'s values, your goals, and how the two align.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-intern'],
    answer:
      'Read the TraceLink careers/culture page before the interview and pick 2 values. Tie each to a concrete story from your projects (e.g. ownership → you took a failing module to completion).',
  },
  {
    id: 'hr-know-tracelink',
    category: 'hr',
    title: 'What do you know about TraceLink?',
    prompt: 'Tell us what TraceLink does.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-all'],
    hot: true,
    answer:
      'Founded 2009, HQ North Reading, MA. The largest digital network for life-sciences supply chains. Started with track-and-trace / serialization for regulations like the US DSCSA. Launched the OPUS platform (2021), a PaaS for multi-enterprise apps across the supply chain. A network of ~290k members; adding AI ("agentic orchestration") in 2025. See the Company tab.',
  },
  {
    id: 'hr-family',
    category: 'hr',
    title: 'Introduction and family background',
    prompt: 'Tell us about yourself and your family background.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-may'],
    answer: 'Brief and positive: family, hometown, what shaped your interest in engineering. 30 seconds.',
  },
  {
    id: 'hr-how-rounds',
    category: 'hr',
    title: 'How did your previous rounds go?',
    prompt: 'The HR asked how the first two technical rounds went.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-may'],
    answer:
      'Honest and constructive: what went well, one thing you would improve and what you already learned from it. Never criticise the interviewer.',
  },
  {
    id: 'hr-higher-studies',
    category: 'hr',
    title: 'Plans for higher studies (MBA / MS)?',
    prompt: 'Do you plan to do an MBA or MS? When?',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-may', 'gd-intern'],
    hot: true,
    answer:
      'This is a retention check. Say your focus for the next several years is building industry experience at the company; any further study would come much later and could be part-time or company-supported. Do not say "MS right after graduation".',
  },
  {
    id: 'hr-higher-salary',
    category: 'hr',
    title: 'Would you leave if another company offered a higher salary?',
    prompt: 'If another organisation offers you more money, will you leave? What would your thought process be?',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-may'],
    hot: true,
    answer:
      'Money is not the only factor: learning, mentorship, product impact and growth path matter more early in a career. You would not leave for a small raise; you value stability and want to grow with one team. Keep it calm and credible.',
  },
  {
    id: 'hr-hobbies',
    category: 'hr',
    title: 'Hobbies',
    prompt: 'What are your hobbies? (Asked by the VP in a 1-hour HR round.)',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-nov'],
    answer: 'Pick 1–2 genuine hobbies you can discuss deeply (they may probe, like the chess → castling question).',
  },
  {
    id: 'hr-finance',
    category: 'hr',
    title: 'Your views on finances and investment habits',
    prompt: 'The VP asked about the candidate\'s views on money and investing.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-nov', 'medium-tarun'],
    answer:
      'Keep it sensible and stable: saving, long-term investing (SIPs/index funds), financial discipline. Avoid sounding like a trader or side-hustler planning to leave – that answer contributed to a rejection.',
  },
  {
    id: 'hr-disagreement',
    category: 'hr',
    title: 'Example of working through a disagreement within a group',
    prompt: 'Tell me about a time you disagreed with your team or group and how it was resolved.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-all'],
    answer:
      'STAR: a technical disagreement (e.g. which DB to use) → you listened, compared options with data or a quick prototype → the team agreed → a good outcome. Show you can disagree and commit.',
  },
  {
    id: 'hr-teamwork-enthusiasm',
    category: 'hr',
    title: 'Teamwork and enthusiasm for technology',
    prompt: 'An entirely behavioural round focused on your ability to work in teams and your enthusiasm about technology.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-all'],
    answer:
      'Have 3 STAR stories ready (team success, conflict, failure). For enthusiasm: something you learned on your own recently, why it excited you, and what you built with it.',
  },
  {
    id: 'hr-situational',
    category: 'hr',
    title: 'Situational questions (managerial round)',
    prompt: 'Recent interns report situational "what would you do if…" questions, often in the manager round.',
    evidence: 'reported',
    round: 'Managerial',
    sources: ['gd-sde-intern', 'gd-intern', 'gd-all'],
    answer:
      'Typical ones: you will miss a deadline; you found a bug in production right before release; a teammate is not contributing; requirements change mid-sprint; you disagree with your manager. Answer pattern: communicate early → assess impact → propose options → act → follow up.',
  },
  {
    id: 'hr-aspirations',
    category: 'hr',
    title: 'Project experience, IT aspirations, and something about the company',
    prompt: 'HR asked about project experience, what you want from a career in IT, and something about the company.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gd-all'],
    answer: 'Connect the three: what you have built → what you want to get great at → why TraceLink is the place to do it.',
  },
  {
    id: 'hr-walmart',
    category: 'hr',
    title: 'Careful with competitor case studies (the Walmart blockchain slip)',
    prompt:
      'A candidate brought up a Walmart blockchain supply-chain case study without knowing TraceLink had a dispute with Walmart. It landed badly with the VP.',
    evidence: 'reported',
    round: 'HR',
    sources: ['gfg-2024-nov', 'medium-tarun'],
    answer:
      'Before HR, read TraceLink\'s recent news and know the landscape (competitors and partners in pharma serialization and traceability). Use TraceLink\'s own products (OPUS, DSCSA solutions) as your examples, not rivals\'.',
  },
  {
    id: 'hr-mission',
    category: 'hr',
    title: 'What motivates you about TraceLink\'s mission in pharma?',
    prompt: 'What draws you to TraceLink\'s mission in the pharmaceutical supply chain?',
    evidence: 'reported',
    round: 'HR',
    sources: ['jci'],
    caveat: 'From an AI-drafted page; still a very plausible question.',
    answer:
      'Counterfeit and diverted drugs harm patients; drug shortages cost lives. TraceLink\'s network makes each pack traceable and supply chains resilient. Engineering work there has a direct line to patient safety.',
  },

  // ───────────────────────── HR – PREP ─────────────────────────
  ...(
    [
      ['hr-prep-strength', 'Strengths and weaknesses', 'Strength with proof (a project). A real but fixable weakness plus what you are doing about it.'],
      ['hr-prep-failure', 'Tell me about a failure', 'Own it, explain what you learned, and show the changed behaviour.'],
      ['hr-prep-deadline', 'Working under a tight deadline', 'Prioritise, cut scope with stakeholders, communicate early, deliver the core.'],
      ['hr-prep-learn', 'Learning a new technology quickly', 'A concrete example: docs → a small prototype → applied in a project, with a timeline.'],
      ['hr-prep-5yrs', 'Where do you see yourself in 5 years?', 'Growing at TraceLink into a strong backend engineer owning services (see long-term goals).'],
      ['hr-prep-hire', 'Why should we hire you?', 'Three points: core skills match (Java/DSA/SQL), proof (projects), attitude (ownership, long-term intent).'],
      ['hr-prep-questions', 'Do you have any questions for us?', 'Always ask 1–2: what interns typically work on in Pune; how the team uses OPUS; what makes an intern convert to full-time.'],
    ] as const
  ).map(
    ([id, title, answer]): Question => ({
      id,
      category: 'hr',
      title,
      prompt: title,
      evidence: 'prep',
      round: 'HR',
      sources: ['gd-all', 'gd-intern'],
      answer,
      why: 'The standard HR set. TraceLink HR rounds are reported as "usual HR questions" plus a strong retention focus.',
    }),
  ),

  // ───────────────────────── SDET / QA (bonus) ─────────────────────────
  {
    id: 'sdet-framework',
    category: 'sdet',
    title: 'Explain your automation framework',
    prompt: 'Which framework do you use (data-driven/hybrid), and how is it structured?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['ab-all', 'sto'],
    answer:
      'Page Object Model + TestNG/JUnit + a data-driven layer (Excel via Apache POI, or JSON) + reporting (Extent/Allure) + CI integration. Explain the folder structure and how a test flows.',
  },
  {
    id: 'sdet-test-plan',
    category: 'sdet',
    title: 'Design a test plan for a shopping website',
    prompt: 'Write the test plan for an e-commerce site.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['gd-all'],
    answer:
      'Scope, functional (search, cart, checkout, payment, orders), negative and boundary cases, API tests, performance (load on sale day), security (auth, injection), compatibility, test data, entry/exit criteria, and risk-based prioritisation.',
  },
  {
    id: 'sdet-selenium',
    category: 'sdet',
    title: 'Selenium: locators, XPath / vs //, waits, dropdowns, mouse hover',
    prompt:
      'Ways to locate elements and the fastest one; absolute (/) vs relative (//) XPath; implicit vs explicit wait; select by value vs visible text; handling hover menus.',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto', 'gd-all'],
    caveat: 'From QA/SDET interviews (2019, 2024).',
    answer:
      'Locators: id (fastest), name, className, tagName, linkText, partialLinkText, cssSelector, xpath. / = absolute from root, // = anywhere. Implicit wait = global polling for findElement; explicit = WebDriverWait until a condition (prefer explicit; do not mix the two). Select class: selectByValue (value attr) vs selectByVisibleText (shown text). Hover: new Actions(driver).moveToElement(el).perform().',
  },
  {
    id: 'sdet-excel',
    category: 'sdet',
    title: 'Data-driven testing: reading a column from Excel',
    prompt: 'Which jar do you use for data-driven tests, and how do you read a particular column from an Excel sheet?',
    evidence: 'reported',
    round: 'Technical',
    sources: ['sto'],
    answer:
      'Apache POI (XSSFWorkbook for .xlsx): workbook.getSheet(name) → iterate the rows → row.getCell(colIndex) → DataFormatter to read as a string. Feed it into a TestNG @DataProvider.',
  },
]

