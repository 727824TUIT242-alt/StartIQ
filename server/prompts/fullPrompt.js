/**
 * Single prompt that returns ALL sections in one Gemini call.
 * Replaces the 5-agent pipeline — 1 request instead of 5.
 */
const buildFullPrompt = ({ skills, interests, budget, targetAudience }) => `
You are a world-class startup strategist. Generate a complete startup blueprint for this founder.

Founder Profile:
- Skills: ${skills}
- Interests: ${interests}
- Budget: ${budget}
- Target Audience: ${targetAudience}

Rules:
- Be specific. No generic ideas.
- Match the tech stack to the founder's skills.
- Budget must constrain the recommendations.
- Return ONLY a single valid JSON object. No markdown, no code fences.

{
  "idea": {
    "startupName": "string",
    "oneLinerPitch": "string — max 15 words",
    "problemStatement": "string — 2-3 sentences",
    "solution": "string — 2-3 sentences",
    "industry": "string",
    "targetMarketSize": "string — e.g. TAM $4B | SAM $400M | SOM $8M",
    "ycEvaluation": {
      "wouldYCFundThis": "Yes | Maybe | No",
      "reasoning": "string — 2 sentences"
    }
  },
  "market": {
    "competitors": [
      {
        "name": "string",
        "fundingRaised": "string",
        "weakness": "string",
        "ourEdge": "string"
      }
    ],
    "demandSignals": {
      "searchVolume": "string",
      "communityEvidence": "string",
      "summary": "string"
    },
    "viralityScore": {
      "score": "number 1-10",
      "rationale": "string"
    },
    "difficultyLevel": {
      "level": "Easy | Medium | Hard | Very Hard",
      "rationale": "string",
      "biggestRisk": "string"
    }
  },
  "finance": {
    "revenueModel": {
      "primary": "string",
      "description": "string",
      "pricingTiers": [
        { "tier": "string", "price": "string", "includes": "string" }
      ],
      "estimatedMRR": "string — at 6 months",
      "estimatedARR": "string — at 18 months"
    },
    "unitEconomics": {
      "estimatedCAC": "string",
      "estimatedLTV": "string",
      "ltvToCacRatio": "string",
      "paybackPeriodMonths": "string",
      "grossMarginEstimate": "string"
    },
    "fundingStrategy": {
      "recommendation": "string",
      "milestoneToRaise": "string"
    }
  },
  "branding": {
    "brandNames": [
      { "name": "string", "domain": "string", "reasoning": "string" }
    ],
    "taglines": [
      { "tagline": "string", "tone": "string", "useCase": "string" }
    ],
    "launchCopy": {
      "heroHeadline": "string",
      "heroSubheadline": "string",
      "ctaButton": "string"
    }
  },
  "mvp": {
    "mvpFeatures": [
      {
        "feature": "string",
        "description": "string",
        "priority": "must-have | nice-to-have | post-launch",
        "buildTime": "string",
        "complexity": "Low | Medium | High"
      }
    ],
    "techStack": {
      "frontend": ["string"],
      "backend": ["string"],
      "database": ["string"],
      "infrastructure": ["string"],
      "thirdPartyAPIs": ["string"],
      "estimatedMonthlyCost": "string"
    },
    "roadmap": [
      {
        "phase": "string",
        "weeks": "string",
        "goal": "string",
        "milestones": ["string"]
      }
    ],
    "growthStrategy": {
      "channels": [
        { "channel": "string", "tactic": "string" }
      ],
      "launchPlan": "string",
      "keyMetrics": ["string"]
    }
  }
}
`;

module.exports = { buildFullPrompt };
