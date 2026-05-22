import { useEffect, useState } from "react";
import { BarChart2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScoreRing     from "@/components/ui/ScoreRing";

const RING_COLORS = {
  marketPotential: "#6366f1",
  feasibility:     "#8b5cf6",
  innovation:      "#a78bfa",
  founderFit:      "#34d399",
};

const RING_LABELS = {
  marketPotential: "Market",
  feasibility:     "Feasibility",
  innovation:      "Innovation",
  founderFit:      "Founder Fit",
};

export default function ScoreCard({ market, idea }) {
  const [animated, setAnimated] = useState(false);

  // Trigger ring animation after mount
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(t);
  }, []);

  const virality   = market?.viralityScore;
  const difficulty = market?.difficultyLevel;

  const difficultyColor = {
    Easy:      "text-emerald-400",
    Medium:    "text-yellow-400",
    Hard:      "text-orange-400",
    "Very Hard": "text-red-400",
  }[difficulty?.level] ?? "text-gray-400";

  return (
    <div className="glass-card space-y-5">
      <SectionHeader icon={BarChart2} title="Startup Score" />

      {/* Virality + Difficulty */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-4 bg-white/3 border border-white/6 text-center space-y-1">
          <p className="text-xs text-gray-500">Virality Score</p>
          <p className="text-3xl font-extrabold text-brand-300">
            {virality?.score ?? "—"}
            <span className="text-sm text-gray-500">/10</span>
          </p>
          {virality?.rationale && (
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{virality.rationale}</p>
          )}
        </div>
        <div className="rounded-xl p-4 bg-white/3 border border-white/6 text-center space-y-1">
          <p className="text-xs text-gray-500">Difficulty</p>
          <p className={`text-xl font-extrabold ${difficultyColor}`}>{difficulty?.level ?? "—"}</p>
          {difficulty?.biggestRisk && (
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{difficulty.biggestRisk}</p>
          )}
        </div>
      </div>

      {/* Score rings — only render when we have idea data */}
      {idea && (
        <div className="flex items-end justify-around pt-2">
          {Object.entries(RING_LABELS).map(([key, label]) => (
            <ScoreRing
              key={key}
              value={animated ? 75 : 0}   /* placeholder — real scores come from idea agent if added */
              size={72}
              strokeWidth={5}
              color={RING_COLORS[key]}
              label={label}
            />
          ))}
        </div>
      )}

      {/* Difficulty rationale */}
      {difficulty?.rationale && (
        <p className="text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-4">
          {difficulty.rationale}
        </p>
      )}
    </div>
  );
}
