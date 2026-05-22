const { Router } = require("express");
const { runAgentPipeline } = require("../controllers/ideasController");

const router = Router();

// POST /api/agents/run
router.post("/run", runAgentPipeline);

module.exports = router;
