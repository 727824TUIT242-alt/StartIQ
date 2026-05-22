/**
 * orchestrator.js
 * Multi-agent pipeline for the Startup Idea Generator.
 *
 * Execution order:
 *
 *   [Input]
 *      │
 *      ▼
 *  ┌─────────────┐
 *  │  IdeaAgent  │  ← runs first, seeds context for all others
 *  └──────┬──────┘
 *         │  idea output
 *         ▼
 *  ┌──────────────────────────────────────────┐
 *  │  MarketAgent  FinanceAgent  BrandingAgent  MVPAgent  │  ← run in parallel
 *  └──────────────────────────────────────────┘
 *         │
 *         ▼
 *     [Merge & return]
 */

const ideaAgent     = require("../agents/ideaAgent");
const marketAgent   = require("../agents/marketAgent");
const financeAgent  = require("../agents/financeAgent");
const brandingAgent = require("../agents/brandingAgent");
const mvpAgent      = require("../agents/mvpAgent");

/**
 * Wraps a single agent run with timing and error isolation.
 * If an agent fails it returns { error } instead of crashing the pipeline.
 *
 * @param {string}   name    — agent label for logging
 * @param {Function} fn      — async agent run function
 * @returns {Promise<{ data: object, durationMs: number } | { error: string, durationMs: number }>}
 */
const runAgent = async (name, fn) => {
  const start = Date.now();
  try {
    const data = await fn();
    const durationMs = Date.now() - start;
    console.log(`  ✓ ${name} completed in ${durationMs}ms`);
    return { data, durationMs };
  } catch (err) {
    const durationMs = Date.now() - start;
    console.error(`  ✗ ${name} failed after ${durationMs}ms:`, err.message);
    return { error: err.message, durationMs };
  }
};

/**
 * Runs the full multi-agent pipeline.
 *
 * @param {{ skills: string, interests: string, budget: string, targetAudience: string }} input
 * @returns {Promise<object>} merged result from all 5 agents
 */
const runPipeline = async (input) => {
  const pipelineStart = Date.now();
  console.log("\n🤖 Multi-agent pipeline started");

  // ── Stage 1: IdeaAgent (sequential — seeds all other agents) ──────────────
  console.log("\n[Stage 1] IdeaAgent running...");
  const ideaResult = await runAgent("IdeaAgent", () => ideaAgent.run(input));

  if (ideaResult.error) {
    const err = new Error(`IdeaAgent failed: ${ideaResult.error}`);
    err.status = 502;
    throw err;
  }

  const idea = ideaResult.data;
  const agentContext = { ...input, idea };

  // ── Stage 2: Sequential with staggered delay to avoid free-tier rate limits ─
  // Free tier allows ~2 RPM — run agents one at a time with a 5s gap
  console.log("\n[Stage 2] Running remaining agents sequentially (free-tier safe)...");

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const marketResult   = await runAgent("MarketAgent",   () => marketAgent.run(agentContext));
  await sleep(5000);
  const financeResult  = await runAgent("FinanceAgent",  () => financeAgent.run(agentContext));
  await sleep(5000);
  const brandingResult = await runAgent("BrandingAgent", () => brandingAgent.run(agentContext));
  await sleep(5000);
  const mvpResult      = await runAgent("MVPAgent",      () => mvpAgent.run(agentContext));

  const totalMs = Date.now() - pipelineStart;
  console.log(`\n✅ Pipeline complete in ${totalMs}ms\n`);

  // ── Merge all agent outputs into one response ──────────────────────────────
  return {
    _meta: {
      totalDurationMs: totalMs,
      agents: {
        idea:     { durationMs: ideaResult.durationMs },
        market:   { durationMs: marketResult.durationMs,   ...(marketResult.error   && { error: marketResult.error   }) },
        finance:  { durationMs: financeResult.durationMs,  ...(financeResult.error  && { error: financeResult.error  }) },
        branding: { durationMs: brandingResult.durationMs, ...(brandingResult.error && { error: brandingResult.error }) },
        mvp:      { durationMs: mvpResult.durationMs,      ...(mvpResult.error      && { error: mvpResult.error      }) },
      },
    },

    // Agent 1 — Core idea
    idea: idea,

    // Agent 2 — Market research (graceful fallback to null on failure)
    market: marketResult.data ?? null,

    // Agent 3 — Finance & revenue
    finance: financeResult.data ?? null,

    // Agent 4 — Branding
    branding: brandingResult.data ?? null,

    // Agent 5 — MVP plan
    mvp: mvpResult.data ?? null,
  };
};

module.exports = { runPipeline };
