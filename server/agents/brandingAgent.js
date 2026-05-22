/**
 * brandingAgent.js
 * Agent 4 — Brand Identity.
 * Runs in PARALLEL after ideaAgent.
 *
 * Input:  context + ideaAgent output
 * Output: { brandNames, taglines, brandPersonality, visualIdentity, launchCopy }
 */

const { callGemini } = require("../config/gemini");

const buildPrompt = ({ targetAudience, idea }) => `
You are a world-class brand strategist who has named and positioned products used by millions.
You think like a mix of Paul Rand, Marty Neumeier, and a YC-era growth hacker.

Startup to brand:
- Working Name: ${idea.startupName}
- Pitch: ${idea.oneLinerPitch}
- Problem: ${idea.problemStatement}
- Solution: ${idea.solution}
- Industry: ${idea.industry}
- Target Audience: ${targetAudience}

Your job: create a complete brand identity system for this startup.

Rules:
- Brand names must be short (1-2 syllables preferred), memorable, and not already a major brand.
- Suggest domain extensions beyond .com — .io, .so, .ai, .dev are all valid.
- Taglines must be specific to this product — not generic startup fluff.
- Brand tone must match the target audience's language and expectations.
- Respond ONLY with valid JSON — no markdown, no code fences.

{
  "brandNames": [
    {
      "name": "string — the brand name",
      "domain": "string — e.g. 'useforge.io'",
      "pronunciation": "string — e.g. 'FORJ'",
      "reasoning": "string — why this name works for this specific product and audience"
    }
  ],
  "taglines": [
    {
      "tagline": "string — the tagline",
      "tone": "string — e.g. 'Bold & Direct', 'Witty', 'Empowering'",
      "useCase": "string — e.g. 'Hero section headline', 'Email subject line', 'Paid ad copy'"
    }
  ],
  "brandPersonality": {
    "archetypes": ["string — e.g. 'The Creator', 'The Rebel'"],
    "tone":       "string — 2-3 adjectives e.g. 'Sharp, Direct, Quietly Confident'",
    "voiceDos":   ["string — e.g. 'Use second person — speak directly to the user'"],
    "voiceDonts": ["string — e.g. 'Never use corporate jargon like synergy or leverage'"],
    "comparableBrands": ["string — e.g. 'Linear, Vercel, Raycast — minimal, developer-trusted'"]
  },
  "visualIdentity": {
    "colorPalette": [
      { "role": "string — e.g. 'Primary'", "hex": "string — e.g. '#0F172A'", "rationale": "string" }
    ],
    "fontStyle":    "string — e.g. 'Geometric sans-serif (Inter, Geist) — clean and technical'",
    "logoStyle":    "string — e.g. 'Wordmark with a subtle geometric icon — no gradients'",
    "moodKeywords": ["string — e.g. 'Precision', 'Speed', 'Trust']
  },
  "launchCopy": {
    "heroHeadline":    "string — the H1 for the landing page",
    "heroSubheadline": "string — the supporting paragraph under the H1",
    "ctaButton":       "string — e.g. 'Start Free', 'Get Early Access', 'Try It Now'",
    "productHuntTagline": "string — 60 chars max, for the Product Hunt launch"
  }
}
`;

const run = (context) => callGemini(buildPrompt(context), "BrandingAgent");

module.exports = { run };
