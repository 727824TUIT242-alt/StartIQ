const { generateFull } = require("../services/generateService");

const REQUIRED_FIELDS = ["skills", "interests", "budget", "targetAudience"];

const validate = (body) => {
  const missing = REQUIRED_FIELDS.filter((k) => !body[k]?.toString().trim());
  return missing.length
    ? { success: false, error: `Missing required fields: ${missing.join(", ")}` }
    : null;
};

/**
 * POST /api/agents/run
 * Single Gemini call — returns all sections in one request.
 */
const runAgentPipeline = async (req, res, next) => {
  try {
    const validationError = validate(req.body);
    if (validationError) return res.status(400).json(validationError);

    const { skills, interests, budget, targetAudience } = req.body;

    console.log("\n🚀 Generating startup blueprint (1 request)...");
    const start  = Date.now();
    const result = await generateFull({ skills, interests, budget, targetAudience });
    console.log(`✅ Done in ${Date.now() - start}ms`);

    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { runAgentPipeline };
