import type { ChatMessage, ChatProvider } from "../../types/chat";

interface MockReply {
  keywords: string[];
  reply: string;
}

const MOCK_REPLIES: MockReply[] = [
  {
    keywords: ["cover letter"],
    reply: `Here's a **cover letter structure** that works for most applications:

## Structure
1. **Hook** — name the role and company in the first line
2. **Relevance** — 2–3 sentences connecting your strongest project to their needs
3. **Proof** — one quantified achievement (metrics speak louder than adjectives)
4. **Close** — a confident call to action

> Rule of thumb: keep it under 300 words. Recruiters scan, they don't read.

### Template

\`\`\`
Dear Hiring Manager,

I'm applying for the Frontend Engineer role at Acme because I've spent the
last two years building fast, accessible React applications.

At my last role I shipped a dashboard that cut onboarding time by 40%.
I'd love to bring that same focus on performance to your team.

I've attached my resume and would welcome a quick conversation.

Best,
Your Name
\`\`\`

Want me to write a full draft? Send me your target role and a project you're proud of.`,
  },
  {
    keywords: ["interview"],
    reply: `The **STAR method** is the gold standard for behavioral interview answers:

- **S**ituation — set the scene (one sentence)
- **T**ask — what you were responsible for
- **A**ction — what *you* specifically did (most of the time)
- **R**esult — outcome, ideally quantified

## Example

> "We were about to miss a client deadline (S). I owned the API integration (T). I broke the work into two-week milestones and automated the test suite, so regressions dropped by half (A). We shipped a week early and the client renewed (R)."

### Quick tips
- Prepare **8–10 stories** that cover leadership, failure, conflict, and initiative
- Practise out loud — recording yourself is uncomfortable and brutally effective
- End every answer by linking back to the role you're interviewing for

Want a list of common behavioral questions to drill with? Just ask.`,
  },
  {
    keywords: ["resume"],
    reply: `Here's how to make your **resume** stand out to both recruiters and ATS parsers:

## 1. Lead with impact
Replace "responsible for" with action verbs + numbers:

\`\`\`
Before:
- Responsible for the company website

After:
- Rebuilt the marketing site in React, improving load time by 55%
  and increasing demo signups by 30%
\`\`\`

## 2. Match keywords
Scan the job description and mirror its exact language for skills, tools, and titles.

## 3. One page for under 10 years' experience
Keep margins sane, use a single-column layout, and save as **PDF**.

> A recruiter spends ~7 seconds on the first scan. Put your best achievement above the fold.

Want me to critique a specific section? Paste it here.`,
  },
  {
    keywords: ["time complexity", "big o", "complexity", "dsa", "leetcode", "coding problem"],
    reply: `Big-O is about **how runtime scales** with input size. Here's the cheat sheet:

| Notation | Name | Example |
| --- | --- | --- |
| O(1) | Constant | Array lookup |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Single loop |
| O(n log n) | Linearithmic | Sort |
| O(n²) | Quadratic | Nested loops |
| O(2ⁿ) | Exponential | Subsets |

### Deriving it

\`\`\`javascript
function findTarget(arr, target) {
  for (let i = 0; i < arr.length; i++) { // O(n)
    if (arr[i] === target) return i;
  }
  return -1;
}
// Total: O(n)
\`\`\`

**The pattern:** count nested loops (each nesting multiplies by n) and drop constants and lower-order terms. Practice by picking a LeetCode problem and *predicting* the complexity before you code.`,
  },
  {
    keywords: ["system design"],
    reply: `A solid **system design** answer follows a repeatable skeleton:

## Framework
1. **Clarify requirements** — scale, read/write ratio, latency, durability
2. **Estimate** — QPS, storage, bandwidth
3. **High-level design** — draw the boxes (client → LB → API → DB)
4. **Dive deep** — the interesting 2–3 components
5. **Address bottlenecks** — caching, queues, sharding, CDN

### The checklist

- [ ] Stateless app tier, horizontally scalable
- [ ] Load balancer + health checks
- [ ] Database read replicas or a cache
- [ ] Message queue for async work
- [ ] Exactly what to cache and its TTL

> "Design X" questions are scored on *reasoning*, not the final diagram. Talk through tradeoffs out loud.

Practice with classics: URL shortener, chat app, news feed, rate limiter.`,
  },
  {
    keywords: ["javascript", "react", "frontend", "js"],
    reply: `Here's a **React** debugging pattern I recommend:

## 1. Check what's re-rendering

\`\`\`jsx
import { memo } from "react";

const ExpensiveList = memo(function ExpensiveList({ items }) {
  return items.map((item) => <li key={item.id}>{item.name}</li>);
});
\`\`\`

## 2. Common gotchas

- **Stale closures** — use functional state updates: \`setCount(c => c + 1)\`
- **Effects running twice in dev** — that's StrictMode; make effects idempotent
- **Unnecessary renders** — memo the component *and* keep props referentially stable

> If a component renders when you think it shouldn't, ask: "is my parent re-rendering with a new object/array/function reference?"

Paste a snippet and I'll point out what to look at first.`,
  },
  {
    keywords: ["database", "sql", "nosql", "query"],
    reply: `Choosing **SQL vs NoSQL** comes down to structure and scale:

## SQL
- Fixed schema, strong relationships
- Transactions with **ACID** guarantees
- Great for finance, orders, analytics joins

\`\`\`sql
SELECT u.name, COUNT(o.id) AS orders
FROM users u
JOIN orders o ON o.user_id = u.id
GROUP BY u.name
ORDER BY orders DESC;
\`\`\`

## NoSQL
- Flexible schema, horizontal scaling
- Document / key-value / wide-column models
- Great for high-volume, rapidly evolving data

> Ask: "How certain am I about the shape of my data, and how much will I scale?" If both answers are high-confidence *and* huge — that's when NoSQL shines.

Need help picking for a specific project? Tell me what you're building.`,
  },
  {
    keywords: ["salary", "negotiation", "offer", "ctc"],
    reply: `Negotiation starts **before** the offer. Here's the playbook:

## Do
- Research ranges (Glassdoor, levels.fyi, LinkedIn)
- Make the other side say a number first
- Anchor with data: "based on X and Y, I'm targeting ₹Z"
- Ask for time — never accept on the spot

## Avoid
- Underselling because of nerves — silence is okay
- Lying about competing offers
- Negotiating only base salary — consider stocks, bonus, and perks

> The worst they can say is "no", and "no" rarely costs you the offer. The best time to negotiate is when they've already chosen you.

Practise your script out loud until it sounds boring — that's how you know you're ready.`,
  },
  {
    keywords: ["project idea", "project", "portfolio", "build"],
    reply: `A portfolio project that gets you hired does **one thing exceptionally well** and shows off a skill you can't list on a resume:

## Ideas by focus
- **Full stack:** a real-time collaborative task board (WebSockets + auth + optimistic UI)
- **Data:** a dashboard that ingests an API and surfaces insights with charts
- **DevOps:** your own CI/CD pipeline that auto-deploys the above to the cloud

## Make it visible
- README with a screenshot, live link, and architecture diagram
- Clean commit history (recruiters do look)
- One "wow" feature per project, not five half-done ones

> A small, deployed project beats a big, broken one. Deploy on day one, feature after.

Want a full project spec with milestones? Tell me your stack and skill level.`,
  },
  {
    keywords: ["network", "profiling", "linkedin", "cold email", "referral"],
    reply: `**Networking** is a numbers game, but it rewards specificity:

## Warm outreach template

\`\`\`
Hi {Name},

I found your talk/blog post about {topic} really useful — {specific detail}.
I'm a {role} with {skill}, and I'm exploring {company} because {reason}.
Would you be open to a 15-minute chat about {specific question}?

Thanks,
{Your name}
\`\`\`

## The rules
- Keep it under 4 sentences — no one reads walls of text
- Ask a **specific** question they can answer quickly
- Send 10–15 per week, not 50 in one day
- Always follow up once after ~4 days

> The goal of the first message isn't a job offer. It's a conversation.

Want to practice? Draft your message here and I'll tighten it.`,
  },
];

const FALLBACK_REPLY = `Great question! Here's how I'd approach it:

## A simple framework
1. **Restate** the question in your own words to confirm you understand it
2. **Break it down** into the smallest meaningful pieces
3. **Solve one piece** at a time, then look for patterns

\`\`\`javascript
// A mindset, not code: clarify -> plan -> execute -> review
function approach(problem) {
  const clarified = restate(problem);
  const parts = decompose(clarified);
  return parts.map(solve).join(" ");
}
\`\`\`

> Ask me to rewrite your resume, explain a DSA concept, draft a cover letter, plan a project, or prep for an interview. I can also go deeper on anything here.`;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function matchReply(text: string): string {
  const lower = text.toLowerCase();
  let best: MockReply | null = null;
  let bestScore = 0;
  for (const candidate of MOCK_REPLIES) {
    let score = 0;
    for (const keyword of candidate.keywords) {
      if (lower.includes(keyword)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return best ? best.reply : FALLBACK_REPLY;
}

export class MockChatProvider implements ChatProvider {
  readonly id = "mock";
  readonly label = "Simulated AI";

  async generateReply(messages: ChatMessage[]): Promise<string> {
    await sleep(700 + Math.random() * 600);
    const lastUserMessage =
      [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
    return matchReply(lastUserMessage);
  }
}
