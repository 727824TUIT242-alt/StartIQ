/**
 * marketAgent.js
 * Agent 2 — Market Research.
 * Runs in PARALLEL after ideaAgent.
 *
 * Input:  context + ideaAgent output (startupName, problemStatement, industry)
 * Output: { competitors, marketTrends, demandSignals, viralityScore, difficultyLevel }
 */

const { callGemini } = require("../config/gemini");

const buildPrompt = ({ targetAudience, idea }) => `
You are a senior market research analyst and competitive intelligence expert.

Startup being researched:
- Name: ${idea.startupName}
- Pitch: ${idea.oneLinerPitch}
- Problem: ${idea.problemStatement}
- Industry: ${idea.industry}
- Target Audience: ${targetAudience}
- Market Size: ${idea.targetMarketSize}

Your job: deliver a sharp, data-grounded market analysis for this specific startup.

Rules:
- Name REAL competitors (companies that actually exist).
- Include real funding amounts where known.
- Demand signals must be specific (search trends, Reddit threads, job postings, etc.).
- Respond ONLY with valid JSON — no markdown, no code fences.

{
  "competitors": [
    {
      "name": "string — real company name",
      "website": "string — e.g. competitor.com",
      "fundingRaised": "string — e.g. '$24M Series B' or 'Bootstrapped'",
      "monthlyVisitors": "string — e.g. '~180K/mo' or 'Unknown'",
      "weakness": "string — specific, honest gap or limitation",
      "ourEdge": "string — concrete differentiator beyond 'better UX'"
    }
  ],
  "marketTrends": [
    {
      "trend": "string — specific trend name",
      "impact": "High | Medium | Low",
      "description": "string — how this trend creates or accelerates demand for this startup"
    }
  ],
  "demandSignals": {
    "searchVolume": "string — e.g. '~22K monthly searches for [keyword]'",
    "communityEvidence": "string — e.g. 'r/entrepreneur has 340+ posts about this pain in 2024'",
    "jobMarketSignal": "string — e.g. 'LinkedIn shows 1,200+ open roles requiring [skill], indicating budget exists'",
    "summary": "string — 1-2 sentence overall demand verdict"
  },
  "viralityScore": {
    "score": "number — 1 to 10",
    "rationale": "string — what specifically drives or limits virality for this idea"
  },
  "difficultyLevel": {
    "level": "Easy | Medium | Hard | Very Hard",
    "rationale": "string — key technical, regulatory, or GTM challenges",
    "biggestRisk": "string — the single most likely reason this startup fails"
  }
}
`;

const run = (context) => callGemini(buildPrompt(context), "MarketAgent");

module.exports = { run };
