const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

// Fail fast — catch missing key before any request is made
if (!process.env.GROQ_API_KEY) {
  console.error("\n❌ GROQ_API_KEY is missing. Add it to server/.env and restart.\n");
  process.exit(1);
}
const express = require("express");
const cors    = require("cors");
const helmet  = require("helmet");
const rateLimit = require("express-rate-limit");

const generateRouter = require("./routes/ideas");
const agentsRouter   = require("./routes/agents");

const app = express();

// ── Security ─────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true,
}));
app.use(express.json({ limit: "10kb" }));

// ── Rate limiters ─────────────────────────────────────
const makeLimiter = (max, message) =>
  rateLimit({
    windowMs: 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders:   false,
    message: { success: false, error: message },
  });

// Single-agent: 10 req/min
app.use("/api/generate-startup", makeLimiter(10, "Too many requests — please wait a minute."));

// Multi-agent pipeline: stricter (5 req/min) — each call makes 5 Gemini requests
app.use("/api/agents", makeLimiter(5, "Pipeline rate limit reached — please wait a minute."));

// ── Routes ───────────────────────────────────────────
app.use("/api/generate-startup", generateRouter); // single-agent (fast)
app.use("/api/agents",           agentsRouter);   // multi-agent pipeline

// ── Health check ─────────────────────────────────────
app.get("/health", (_, res) => res.json({ status: "ok", ts: Date.now() }));

// ── 404 handler ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route ${req.method} ${req.path} not found` });
});

// ── Global error handler ─────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status  = err.status || 500;
  const message = err.message || "Internal server error";
  if (status >= 500) console.error(`[${new Date().toISOString()}] ERROR:`, err.stack);
  res.status(status).json({ success: false, error: message });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server ready on http://localhost:${PORT}`));
