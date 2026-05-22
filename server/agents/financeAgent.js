/**
 * financeAgent.js
 * Agent 3 — Revenue Model & Monetization Strategy.
 * Runs in PARALLEL after ideaAgent.
 *
 * Input:  context + ideaAgent output
 * Output: { revenueModel, projections, fundingStrategy, unitEconomics }
 */

const { callGemini } = require("../config/gemini");

const buildPrompt = ({ budget, idea }) => `
You are a startup CFO and monetization strategist who has helped 50+ companies go from $0 to Series A.

Startup context:
- Name: ${idea.startupName}
- Pitch: ${idea.oneLinerPitch}
- Problem: ${idea.problemStatement}
- Solution: ${idea.solution}
- Industry: ${idea.industry}
- Founder Budget: ${budget}
- Market Size: ${idea.targetMarketSize}

Your job: design a realistic, specific monetization strategy for this startup.

Rules:
- Pricing must be realistic for the market and audience — not copy-pasted SaaS defaults.
- Projections must account for the founder's budget constraints.
- Unit economics must use real formulas (CAC, LTV, payback period).
- Respond ONLY with valid JSON — no markdown, no code fences.

{
  "revenueModel": {
    "primary": "string — e.g. 'Usage-based SaaS', 'Marketplace 15% commission', 'API licensing per call'",
    "description": "string — explain the core monetization mechanic in 2 sentences",
    "pricingTiers": [
      {
        "tier": "string — e.g. Free / Starter / Pro / Enterprise",
        "price": "string — e.g. '$0/mo', '$29/mo', '$199/mo', 'Custom'",
        "includes": "string — key features or limits at this tier",
        "targetUser": "string — who this tier is designed for"
      }
    ],
    "additionalStreams": [
      {
        "stream": "string — e.g. 'Affiliate partnerships with dev tools'",
        "estimatedContribution": "string — e.g. '10-15% of total revenue by month 12'"
      }
    ]
  },
  "projections": {
    "month3":  { "mrr": "string", "customers": "string", "assumptions": "string" },
    "month6":  { "mrr": "string", "customers": "string", "assumptions": "string" },
    "month12": { "mrr": "string", "customers": "string", "assumptions": "string" },
    "month18": { "arr": "string", "customers": "string", "assumptions": "string" }
  },
  "unitEconomics": {
    "estimatedCAC":           "string — e.g. '$18 via content + $45 via paid'",
    "estimatedLTV":           "string — e.g. '$340 at 12-month avg retention'",
    "ltvToCacRatio":          "string — e.g. '7.5:1 — healthy for SaaS'",
    "paybackPeriodMonths":    "string — e.g. '~2.5 months'",
    "grossMarginEstimate":    "string — e.g. '78% — typical for API-based SaaS'"
  },
  "fundingStrategy": {
    "recommendation": "string — e.g. 'Bootstrap to $8K MRR, then raise $500K pre-seed'",
    "targetInvestors":  "string — e.g. 'Indie.vc, Calm Fund, or domain-specific angels'",
    "milestoneToRaise": "string — e.g. '3 paying customers + $3K MRR proves willingness to pay'",
    "useOfFunds":       "string — e.g. '60% engineering hire, 30% paid acquisition, 10% ops'"
  }
}
`;

const run = (context) => callGemini(buildPrompt(context), "FinanceAgent");

module.exports = { run };
