import { Swords, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge         from "@/components/ui/Badge";

export default function CompetitorAnalysis({ market }) {
  if (!market?.competitors?.length) return null;

  return (
    <div className="glass-card space-y-5">
      <SectionHeader icon={Swords} title="Competitor Analysis">
        <span className="text-xs text-gray-500">{market.competitors.length} competitors mapped</span>
      </SectionHeader>

      <div className="space-y-3">
        {market.competitors.map((c, i) => (
          <div
            key={i}
            className="rounded-xl p-4 bg-white/3 border border-white/6
                       hover:border-white/10 transition-colors duration-200 space-y-3"
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-white">{c.name}</span>
                {c.website && (
                  <a
                    href={`https://${c.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-brand-400 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              {c.fundingRaised && (
                <Badge variant="gray">{c.fundingRaised}</Badge>
              )}
            </div>

            {/* Weakness / Edge */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg p-2.5 bg-red-500/5 border border-red-500/10">
                <p className="text-xs font-medium text-red-400 mb-1">Their Weakness</p>
                <p className="text-xs text-gray-400">{c.weakness}</p>
              </div>
              <div className="rounded-lg p-2.5 bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-xs font-medium text-emerald-400 mb-1">Our Edge</p>
                <p className="text-xs text-gray-400">{c.ourEdge}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demand signals */}
      {market.demandSignals && (
        <div className="rounded-xl p-4 bg-white/3 border border-white/6 space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Market Demand Signals</p>
          <div className="space-y-1.5">
            {market.demandSignals.searchVolume && (
              <p className="text-xs text-gray-300">🔍 {market.demandSignals.searchVolume}</p>
            )}
            {market.demandSignals.communityEvidence && (
              <p className="text-xs text-gray-300">💬 {market.demandSignals.communityEvidence}</p>
            )}
            {market.demandSignals.jobMarketSignal && (
              <p className="text-xs text-gray-300">💼 {market.demandSignals.jobMarketSignal}</p>
            )}
          </div>
          {market.demandSignals.summary && (
            <p className="text-xs text-brand-300 border-t border-white/5 pt-2">{market.demandSignals.summary}</p>
          )}
        </div>
      )}
    </div>
  );
}
