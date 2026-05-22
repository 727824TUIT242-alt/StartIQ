import { motion } from "framer-motion";
import IdeaCard           from "@/components/IdeaCard";
import RevenueModels      from "@/components/RevenueModels";
import ScoreCard          from "@/components/ScoreCard";
import CompetitorAnalysis from "@/components/CompetitorAnalysis";
import Roadmap            from "@/components/Roadmap";
import BrandNames         from "@/components/BrandNames";
import CopyButton         from "@/components/ui/CopyButton";
import { RotateCcw, Download } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut", delay },
});

const handleExport = (result) => {
  const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `${result.idea?.startupName ?? "startup"}-blueprint.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export default function ResultsDashboard({ result, onReset }) {
  const { idea, market, finance, branding, mvp, _meta } = result;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">

      {/* Top bar */}
      <motion.div {...fadeUp(0)} className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-white">{idea?.startupName}</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Generated in {(_meta?.totalDurationMs / 1000).toFixed(1)}s by 5 AI agents
          </p>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton text={result} className="w-9 h-9" />
          <button
            onClick={() => handleExport(result)}
            className="btn-ghost text-sm py-2"
          >
            <Download className="w-4 h-4" /> Export JSON
          </button>
          <button onClick={onReset} className="btn-primary py-2 px-4 text-sm">
            <RotateCcw className="w-3.5 h-3.5" /> New Idea
          </button>
        </div>
      </motion.div>

      {/* Row 1 — Idea (full width) */}
      <motion.div {...fadeUp(0.05)}>
        <IdeaCard idea={idea} />
      </motion.div>

      {/* Row 2 — Score + Revenue (side by side) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeUp(0.1)}>
          <ScoreCard market={market} idea={idea} />
        </motion.div>
        <motion.div {...fadeUp(0.15)}>
          <RevenueModels finance={finance} />
        </motion.div>
      </div>

      {/* Row 3 — Competitors (full width) */}
      <motion.div {...fadeUp(0.2)}>
        <CompetitorAnalysis market={market} />
      </motion.div>

      {/* Row 4 — Branding + Roadmap (side by side on xl) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div {...fadeUp(0.25)}>
          <BrandNames branding={branding} />
        </motion.div>
        <motion.div {...fadeUp(0.3)}>
          <Roadmap mvp={mvp} />
        </motion.div>
      </div>

      {/* Agent timing debug strip */}
      {_meta?.agents && (
        <motion.div {...fadeUp(0.35)}>
          <div className="glass rounded-xl px-4 py-3 flex flex-wrap gap-4">
            {Object.entries(_meta.agents).map(([name, info]) => (
              <div key={name} className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${info.error ? "bg-red-400" : "bg-emerald-400"}`} />
                <span className="text-xs text-gray-500 capitalize">{name}</span>
                <span className="text-xs text-gray-600">{(info.durationMs / 1000).toFixed(1)}s</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
