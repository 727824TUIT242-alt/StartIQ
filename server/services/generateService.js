const { callGemini }      = require("../config/gemini");
const { buildFullPrompt } = require("../prompts/fullPrompt");

/**
 * Single Gemini call that returns all 5 sections at once.
 * Replaces the 5-agent pipeline — saves 4 API requests.
 */
const generateFull = (params) =>
  callGemini(buildFullPrompt(params), "StartupGenerator");

module.exports = { generateFull };
