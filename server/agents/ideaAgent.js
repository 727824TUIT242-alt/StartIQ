/**
 * ideaAgent.js
 * Agent 1 — Generates the core startup concept.
 * Runs FIRST. Its output becomes the shared context for all other agents.
 *
 * Input:  { skills, interests, budget, targetAudience }
 * Output: { startupName, oneLinerPitch, problemStatement, solution,
 *           industry, targetMarketSize, ycEvaluation }
 */

const { callGemini } = require("../config/gemini");

const buildPrompt = ({ skills, interests, budget, targetAudience }) => `
You are a YC partner evaluating a founder's profile to generate ONE non-generic, fundable startup idea.

Founder Profile:
- Skills: ${skills}
- Interests: ${interests}
- Budget: ${budget}
- Target Audience: ${targetAudience}

Rules:
- No "Uber for X" ideas. No generic SaaS dashboards. No plain e-commerce.
- The idea must exploit the founder's specific skills as an unfair advantage.
- Be concrete. Use real industry names, real pain points, real numbers.
- Respond ONLY with valid JSON — no markdown, no code fences.

{
  "startupName": "string — brandable, not a cliché portmanteau",
  "oneLinerPitch": "string — max 15 words, VC-hook quality",
  "problemStatement": "string — 2-3 sentences: who hurts, how much, why current solutions fail",
  "solution": "string — 2-3 sentences: the core mechanism, what makes it different",
  "industry": "string — e.g. 'FinTech', 'DevTools', 'HealthTech'",
  "targetMarketSize": "string — TAM/SAM/SOM with year e.g. 'TAM $8.4B by 2027 | SAM $600M | SOM $12M'",
  "ycEvaluation": {
    "wouldYCFundThis": "Yes | Maybe | No",
    "reasoning": "string — honest 2-3 sentence YC-style take on market size, timing, and founder fit"
  }
}
`;

const run = (context) => callGemini(buildPrompt(context), "IdeaAgent");

module.exports = { run };
