import { Lightbulb, TrendingUp, Globe } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CopyButton    from "@/components/ui/CopyButton";
import Badge         from "@/components/ui/Badge";

export default function IdeaCard({ idea }) {
  if (!idea) return null;

  return (
    <div className="glass-card glow-border space-y-5">
      <SectionHeader icon={Lightbulb} title="Startup Concept">
        <CopyButton text={idea} />
      </SectionHeader>

      {/* Name + pitch */}
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold gradient-text">{idea.startupName}</h2>
        <p className="text-gray-300 text-sm leading-relaxed italic">&ldquo;{idea.oneLinerPitch}&rdquo;</p>
      </div>

      <div className="divider" />

      {/* Problem / Solution */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Problem</p>
          <p className="text-sm text-gray-300 leading-relaxed">{idea.problemStatement}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Solution</p>
          <p className="text-sm text-gray-300 leading-relaxed">{idea.solution}</p>
        </div>
      </div>

      <div className="divider" />

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-3">
        {idea.industry && (
          <Badge variant="brand">{idea.industry}</Badge>
        )}
        {idea.targetMarketSize && (
          <span className="flex items-center gap-1.5 text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3" />{idea.targetMarketSize}
          </span>
        )}
      </div>

      {/* YC Evaluation */}
      {idea.ycEvaluation && (
        <div className="rounded-xl p-4 bg-white/3 border border-white/6 space-y-1.5">
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">YC Evaluation</span>
            <Badge variant={idea.ycEvaluation.wouldYCFundThis === "Yes" ? "green" : idea.ycEvaluation.wouldYCFundThis === "Maybe" ? "yellow" : "red"}>
              {idea.ycEvaluation.wouldYCFundThis}
            </Badge>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">{idea.ycEvaluation.reasoning}</p>
        </div>
      )}
    </div>
  );
}
