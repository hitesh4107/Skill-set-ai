import type { InterviewCategory, InterviewDifficulty, InterviewQuestion } from "../types/interview";

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  "Behavioral",
  "Technical",
  "Coding",
  "Company",
];

export const CATEGORY_LABELS: Record<InterviewCategory, string> = {
  Behavioral: "Behavioral Questions",
  Technical: "Technical Questions",
  Coding: "Coding Questions",
  Company: "Company Specific",
};

export const DIFFICULTIES: InterviewDifficulty[] = ["Easy", "Medium", "Hard"];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "beh-1",
    category: "Behavioral",
    title: "Tell me about yourself.",
    description:
      "The classic opener. Give a 60-second story: your background, a defining project, and why you're excited about this role.",
    difficulty: "Easy",
    tags: ["Openers", "Storytelling"],
    suggestedTime: "1 min",
    answer:
      "Use the Present-Past-Future framework: who you are now (role, focus), the path that got you here (1-2 key projects or pivots), and where you're headed (why this role and team excite you). Keep it under 60 seconds and end with a hook that invites follow-up.",
  },
  {
    id: "beh-2",
    category: "Behavioral",
    title: "Why do you want to work here?",
    description:
      "Show you've researched the company and can connect its mission to your own goals and skills.",
    difficulty: "Easy",
    tags: ["Motivation", "Research"],
    suggestedTime: "1 min",
    answer:
      "Pick three reasons: the company's mission or product, a specific team or technology you admire, and one way your skills map directly to their current problems. Avoid generic answers like 'great culture' — name something you learned from their engineering blog or releases.",
  },
  {
    id: "beh-3",
    category: "Behavioral",
    title: "Describe a time you failed.",
    description:
      "Interviewers want to see ownership, learning, and resilience — not a humble-brag.",
    difficulty: "Medium",
    tags: ["Failure", "Growth Mindset"],
    suggestedTime: "2 min",
    answer:
      "Use STAR (Situation, Task, Action, Result) and be genuinely honest about the mistake. Own the outcome, explain the root cause, then spend the second half on exactly what you changed afterward and how it prevented recurrence. End with the improved result.",
  },
  {
    id: "beh-4",
    category: "Behavioral",
    title: "Tell me about a time you led a team.",
    description:
      "Show leadership through influence, delegation, and outcomes — even without a manager title.",
    difficulty: "Medium",
    tags: ["Leadership", "Teamwork"],
    suggestedTime: "2 min",
    answer:
      "Describe how you aligned a group on a shared goal, assigned work based on strengths, and unblocked teammates. Highlight a specific decision you made under pressure and quantify the result (shipped faster, fewer bugs). Mention how you gave credit to the team.",
  },
  {
    id: "beh-5",
    category: "Behavioral",
    title: "How do you handle tight deadlines?",
    description:
      "Demonstrate prioritization, calm communication, and a bias for shipping.",
    difficulty: "Easy",
    tags: ["Time Management", "Prioritization"],
    suggestedTime: "1.5 min",
    answer:
      "Explain your triage process: break the work into must-have vs nice-to-have, communicate early with stakeholders about scope, and protect focus time. Give a concrete example where you delivered a critical slice on time and negotiated the rest.",
  },
  {
    id: "beh-6",
    category: "Behavioral",
    title: "Describe a conflict with a teammate and how you resolved it.",
    description:
      "Interpersonal skills matter. Show empathy and a path back to collaboration.",
    difficulty: "Medium",
    tags: ["Conflict", "Collaboration"],
    suggestedTime: "2 min",
    answer:
      "Pick a technical or product disagreement, not a personality clash. Explain both viewpoints, the data or tradeoff you brought to the discussion, and how you reached a decision everyone could commit to. Stress that you kept the relationship intact.",
  },

  {
    id: "tech-1",
    category: "Technical",
    title: "What happens when you type a URL and press Enter?",
    description:
      "Classic web fundamentals question that tests breadth across the stack.",
    difficulty: "Easy",
    tags: ["Networking", "HTTP", "Browsers"],
    suggestedTime: "3 min",
    answer:
      "Walk the full chain: DNS resolution → TCP handshake → TLS handshake → HTTP request → server/load balancer routing → application logic and database → response with headers/status → browser parsing HTML/CSS/JS, rendering, and firing asset requests. Mention caching (browser, CDN) early.",
  },
  {
    id: "tech-2",
    category: "Technical",
    title: "Explain the difference between REST and GraphQL.",
    description:
      "Tests API design knowledge and when each approach makes sense.",
    difficulty: "Easy",
    tags: ["APIs", "GraphQL", "REST"],
    suggestedTime: "3 min",
    answer:
      "REST exposes fixed resources via HTTP verbs and endpoints; GraphQL exposes a single endpoint where clients query exactly the fields they need. REST is great for simple, cacheable resources; GraphQL reduces over-fetching and versioning pain but adds complexity and caching challenges.",
  },
  {
    id: "tech-3",
    category: "Technical",
    title: "Explain closures in JavaScript.",
    description:
      "A core JS concept that separates memorizers from real understanding.",
    difficulty: "Medium",
    tags: ["JavaScript", "Closures", "Scope"],
    suggestedTime: "3 min",
    answer:
      "A closure is a function that retains access to variables from its lexical scope even after the outer function has returned. Mention practical uses: data privacy via factories, partial application, and event handlers or React state updaters that capture values. Show a small code example.",
  },
  {
    id: "tech-4",
    category: "Technical",
    title: "What's the difference between SQL and NoSQL databases?",
    description:
      "Tests data modeling judgment and when to pick one over the other.",
    difficulty: "Easy",
    tags: ["Databases", "SQL", "NoSQL"],
    suggestedTime: "3 min",
    answer:
      "SQL databases use a fixed schema, relational integrity, and powerful joins with ACID guarantees — great for transactional, structured data. NoSQL (document, key-value, wide-column, graph) offers flexible schemas and horizontal scaling for high-volume or rapidly evolving data. Match the choice to consistency and scaling needs.",
  },
  {
    id: "tech-5",
    category: "Technical",
    title: "Monolith vs. microservices — how would you choose?",
    description:
      "Architecture tradeoffs and a pragmatic point of view are what's graded.",
    difficulty: "Medium",
    tags: ["Architecture", "Microservices", "Design"],
    suggestedTime: "4 min",
    answer:
      "Start with a modular monolith for speed and simplicity, extracting services only when there's clear scaling, team, or reliability pressure. Microservices win on independent deployability and fault isolation but cost you distributed-systems complexity (networking, data consistency, observability). Name concrete triggers for splitting.",
  },
  {
    id: "tech-6",
    category: "Technical",
    title: "Explain how HTTP caching works.",
    description:
      "Caching is a high-leverage topic for performance-minded engineers.",
    difficulty: "Medium",
    tags: ["HTTP", "Caching", "Performance"],
    suggestedTime: "3 min",
    answer:
      "HTTP caching uses headers: Cache-Control (max-age, s-maxage, immutable) for freshness, ETag/Last-Modified for revalidation, and Expires as a legacy fallback. A browser or CDN can serve cached responses without hitting the origin; 304 responses tell the client to reuse its stored copy. Mention cache keys and invalidation.",
  },
  {
    id: "tech-7",
    category: "Technical",
    title: "What is hoisting in JavaScript?",
    description:
      "A classic trick question that reveals understanding of the execution model.",
    difficulty: "Medium",
    tags: ["JavaScript", "Execution Context"],
    suggestedTime: "2 min",
    answer:
      "Hoisting is the behavior where function declarations and variable declarations are moved to the top of their scope during compilation. var is initialized to undefined; let/const are hoisted but stay in the temporal dead zone until their declaration. Function declarations are fully hoisted, so they can be called before they appear.",
  },

  {
    id: "code-1",
    category: "Coding",
    title: "Two Sum",
    description:
      "Given an array of integers and a target, return indices of the two numbers that add up to the target.",
    difficulty: "Easy",
    tags: ["Array", "Hash Map"],
    suggestedTime: "15 min",
    answer:
      "Use a hash map from value → index. Iterate once; for each number check if target - num exists in the map. If yes, return the pair of indices; otherwise store num. Time O(n), space O(n). This is the optimal answer versus the naive O(n^2) nested loop.",
  },
  {
    id: "code-2",
    category: "Coding",
    title: "Valid Parentheses",
    description:
      "Given a string of brackets, determine if it is balanced with matching, correctly nested pairs.",
    difficulty: "Easy",
    tags: ["Stack", "Strings"],
    suggestedTime: "15 min",
    answer:
      "Use a stack. Push opening brackets; on a closing bracket, pop and verify it matches the corresponding opener. If the stack empties cleanly and never mismatches, it's valid. Time O(n), space O(n). Mention edge cases: lone closers and trailing openers.",
  },
  {
    id: "code-3",
    category: "Coding",
    title: "Reverse a Linked List",
    description:
      "Reverse a singly linked list iteratively, and know the recursive variant.",
    difficulty: "Medium",
    tags: ["Linked List", "Pointers"],
    suggestedTime: "20 min",
    answer:
      "Iterate with three pointers: prev, current, and next. Point current.next backward, then advance. Return prev as the new head. Time O(n), space O(1). The recursive version reverses the tail then rewires the head, using O(n) stack space.",
  },
  {
    id: "code-4",
    category: "Coding",
    title: "Longest Substring Without Repeating Characters",
    description:
      "Find the length of the longest substring that contains no duplicate characters.",
    difficulty: "Medium",
    tags: ["Sliding Window", "Hash Map"],
    suggestedTime: "20 min",
    answer:
      "Use a sliding window with a hash map of the last-seen index per character. Expand the right pointer; if a repeat appears, move the left pointer past the previous occurrence. Track the max window size. Time O(n), space O(min(n, alphabet)).",
  },
  {
    id: "code-5",
    category: "Coding",
    title: "Merge Intervals",
    description:
      "Given a list of intervals, merge all overlapping intervals and return the merged result.",
    difficulty: "Medium",
    tags: ["Sorting", "Intervals"],
    suggestedTime: "25 min",
    answer:
      "Sort by start time. Iterate and either extend the last merged interval's end (if it overlaps) or push a new interval. Overlap condition: interval.start <= currentEnd. Time O(n log n) dominated by sorting, space O(n) for the output.",
  },
  {
    id: "code-6",
    category: "Coding",
    title: "Design a Rate Limiter",
    description:
      "Design an API rate limiter that allows N requests per window per user.",
    difficulty: "Hard",
    tags: ["System Design", "Token Bucket", "Redis"],
    suggestedTime: "30 min",
    answer:
      "Compare sliding window vs token bucket vs fixed window. The token bucket (a Redis counter with expiry and refill) is simple and allows bursts. Store {user_id → tokens} and handle concurrency with atomic Lua scripts. Mention response headers (X-RateLimit-Remaining) and 429 responses with Retry-After.",
  },

  {
    id: "cmp-google-search",
    category: "Company",
    title: "Design a search index like Google.",
    description:
      "Google-style system design: crawlers, inverted index, ranking, and serving under massive scale.",
    difficulty: "Hard",
    companies: ["Google"],
    tags: ["System Design", "Search", "Scale"],
    suggestedTime: "45 min",
    answer:
      "Break it into crawler → indexer → query serving. The crawler discovers and downloads pages with politeness policies; the indexer tokenizes and builds an inverted index (term → postings list) with positions and metadata. Serving uses a sharded index, fast top-K over postings, and a lightweight ranking signal feed. Mention MapReduce/streams for index builds and caching for hot queries.",
  },
  {
    id: "cmp-google-dups",
    category: "Company",
    title: "Find duplicate URLs among 1M documents.",
    description:
      "A practical hashing question Google loves for scale and memory limits.",
    difficulty: "Medium",
    companies: ["Google"],
    tags: ["Hashing", "Heuristics"],
    suggestedTime: "25 min",
    answer:
      "Fingerprint each document with a fast hash (e.g., MD5) over normalized content and compare hashes. For near-duplicates use MinHash on shingles plus LSH to bucket similar documents. Mention memory constraints (disk-backed tables or Bloom filters) when the set exceeds RAM.",
  },
  {
    id: "cmp-amazon-disagree",
    category: "Company",
    title: "Tell me about a time you disagreed with your manager.",
    description:
      "Amazon Leadership Principle 'Have Backbone; Disagree and Commit' in action.",
    difficulty: "Medium",
    companies: ["Amazon"],
    tags: ["Leadership Principles", "Conflict"],
    suggestedTime: "2 min",
    answer:
      "Amazon wants backbone: respectfully challenge with data, then commit fully once a decision is made. Structure: the disagreement, your evidence-based argument, how you escalated or discussed it, and how you aligned afterward and delivered on the chosen path. Never frame it as winning or losing.",
  },
  {
    id: "cmp-amazon-recs",
    category: "Company",
    title: "Design Amazon's product recommendation flow.",
    description:
      "End-to-end system design with personalization and massive catalogs.",
    difficulty: "Hard",
    companies: ["Amazon"],
    tags: ["System Design", "Recommendations"],
    suggestedTime: "45 min",
    answer:
      "Two layers: candidate generation (collaborative filtering, item-item similarity, purchased-together) and ranking (a model scoring candidates per user). Precompute offline top-N lists, serve with a low-latency recommendation service backed by a key-value store, and blend in business rules and real-time signals like cart events.",
  },
  {
    id: "cmp-ms-excel",
    category: "Company",
    title: "Design an API for a collaborative Excel sheet.",
    description:
      "Microsoft-style design question on collaborative editing and conflict resolution.",
    difficulty: "Hard",
    companies: ["Microsoft"],
    tags: ["System Design", "Collaboration", "Realtime"],
    suggestedTime: "45 min",
    answer:
      "Model cells as a data structure with a version. Use Operational Transformation or CRDTs to merge concurrent edits, a WebSocket gateway for real-time sync, and an authoritative store with optimistic updates. Scope the API to ranges and formulas, and mention permissioning and undo history.",
  },
  {
    id: "cmp-netflix-recs",
    category: "Company",
    title: "How would you improve Netflix's recommendations?",
    description:
      "Product + ML hybrid question assessing taste understanding and metrics.",
    difficulty: "Medium",
    companies: ["Netflix"],
    tags: ["Machine Learning", "Product Sense"],
    suggestedTime: "30 min",
    answer:
      "Identify a concrete weakness (e.g., cold start, row-level diversity, or genre saturation), propose a fix using a signal you already have (watch history, session context, profile), and define an offline and online metric (engagement, completion rate) to measure it. Show judgment about tradeoffs between relevance and exploration.",
  },
  {
    id: "cmp-meta-chat",
    category: "Company",
    title: "Design a real-time chat app.",
    description:
      "Meta's favorite: messaging architecture with presence, delivery, and offline support.",
    difficulty: "Hard",
    companies: ["Meta", "Facebook"],
    tags: ["System Design", "Realtime", "WebSockets"],
    suggestedTime: "45 min",
    answer:
      "A WebSocket gateway handles persistent connections; messages flow through a pub/sub broker and are persisted with per-user inboxes (mailbox model) to guarantee delivery and read state. Add presence via heartbeat, push notifications for offline users, and ordering via server-assigned sequence numbers per conversation.",
  },
];

export function getQuestionById(id: string): InterviewQuestion | undefined {
  return INTERVIEW_QUESTIONS.find((question) => question.id === id);
}
