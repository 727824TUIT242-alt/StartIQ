/**
 * mvpAgent.js
 * Agent 5 — MVP Features, Tech Stack & Development Roadmap.
 * Runs in PARALLEL after ideaAgent.
 *
 * Input:  context + ideaAgent output
 * Output: { mvpFeatures, techStack, roadmap, growthStrategy }
 */

const { callGemini } = require("../config/gemini");

const buildPrompt = ({ skills, budget, idea }) => `
You are a senior full-stack architect and product manager who has shipped 20+ MVPs from zero to launch.
You know exactly what to build, what to skip, and what kills early-stage startups.

Startup to plan:
- Name: ${idea.startupName}
- Pitch: ${idea.oneLinerPitch}
- Problem: ${idea.problemStatement}
- Solution: ${idea.solution}
- Industry: ${idea.industry}
- Founder Skills: ${skills}
- Founder Budget: ${budget}

Your job: design the leanest possible MVP that proves the core value proposition, with a realistic tech stack
matched to the founder's skills and budget, and a week-by-week roadmap to first paying customer.

Rules:
- Only include features that directly prove the core value prop. Cut everything else.
- Tech stack must match the founder's skills — don't recommend Rust to a Python dev.
- Roadmap must be week-level granular for the first 8 weeks.
- Growth strategy must be channel-specific with concrete first actions.
- Respond ONLY with valid JSON — no markdown, no code fences.

{
  "mvpFeatures": [
    {
      "feature":     "string — specific feature name",
      "description": "string — what it does and why it's essential for the MVP",
      "priority":    "must-have | nice-to-have | post-launch",
      "buildTime":   "string — e.g. '3 days', '1 week'",
      "complexity":  "Low | Medium | High"
    }
  ],
  "techStack": {
    "frontend":           ["string — e.g. 'Next.js 14 App Router', 'Tailwind CSS', 'shadcn/ui'"],
    "backend":            ["string — e.g. 'Node.js', 'Hono', 'tRPC'"],
    "database":           ["string — e.g. 'PostgreSQL via Supabase (free tier)'"],
    "aiAndML":            ["string — e.g. 'Gemini 1.5 Flash via REST API'"],
    "auth":               ["string — e.g. 'Clerk (free up to 10K MAU)'"],
    "infrastructure":     ["string — e.g. 'Vercel (free tier)', 'Railway ($5/mo)'"],
    "thirdPartyAPIs":     ["string — e.g. 'Stripe', 'Resend for email', 'Cloudflare R2 for storage'"],
    "estimatedMonthlyCost": "string — realistic infra cost at launch e.g. '$0–$15/mo on free tiers'",
    "whyThisStack":         "string — 1-2 sentences explaining why this stack fits this founder and budget"
  },
  "roadmap": [
    {
      "phase":      "string — e.g. 'Phase 1 — Core Build'",
      "weeks":      "string — e.g. 'Week 1–2'",
      "goal":       "string — the single most important outcome of this phase",
      "tasks":      ["string — specific, actionable task"],
      "successMetric": "string — how you know this phase is done e.g. 'User can complete core flow end-to-end'"
    }
  ],
  "growthStrategy": {
    "channels": [
      {
        "channel":     "string — e.g. 'Reddit / niche communities'",
        "tactic":      "string — specific first action, not vague advice",
        "expectedCAC": "string — e.g. '$0 — organic' or '$12 — paid'"
      }
    ],
    "viralLoop":    "string — the exact mechanism that makes users invite other users",
    "launchPlan":   "string — where and how to launch on day 1 (Product Hunt, HN, specific subreddits, etc.)",
    "keyMetrics":   ["string — specific KPI with target e.g. 'Week-1 retention > 35%'"]
  }
}
`;

const run = (context) => callGemini(buildPrompt(context), "MVPAgent");

module.exports = { run };
