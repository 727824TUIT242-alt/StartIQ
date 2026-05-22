/**
 * parseJSON.js
 * Shared utility — strips Gemini markdown fences and parses JSON.
 * Every agent uses this so the fallback logic lives in one place.
 */

/**
 * @param {string} raw  — raw text from Gemini response
 * @param {string} agentName — used in error messages
 * @returns {object}
 */
const parseJSON = (raw, agentName = "Agent") => {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/,           "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) {
      const err = new Error(`${agentName} returned a non-JSON response`);
      err.status = 502;
      throw err;
    }
    try {
      return JSON.parse(match[0]);
    } catch {
      const err = new Error(`${agentName} returned malformed JSON`);
      err.status = 502;
      throw err;
    }
  }
};

module.exports = { parseJSON };
