const { callGemini }      = require("../config/gemini");
const { buildIdeaPrompt } = require("../prompts/ideaPrompt");

/**
 * Single-agent Gemini call used by POST /api/generate-startup.
 * @param {{ skills: string, interests: string, budget: string, targetAudience: string }} params
 */
const generateStartupIdea = (params) =>
  callGemini(buildIdeaPrompt(params), "StartupIdeaAgent");

module.exports = { generateStartupIdea };
