const { Router } = require("express");
const { runAgentPipeline } = require("../controllers/ideasController");

const router = Router();

router.post("/", runAgentPipeline);

module.exports = router;
