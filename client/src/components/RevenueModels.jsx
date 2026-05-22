import { DollarSign, TrendingUp, BarChart3 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CopyButton    from "@/components/ui/CopyButton";
import Badge         from "@/components/ui/Badge";

const StatBox = ({ label, value, accent = "text-white" }) => (
  <div className="rounded-xl p-3.5 bg-white/3 border border-white/6 space-y-1">
    <p className="text-xs text-gray-500">{label}</p>
    <p className={`text-sm font-bold ${accent}`}>{value}</p>
  </div>
);

export default function RevenueModels({ finance }) {
  if (!finance) return null;
  const { revenueModel, projections, unitEconomics, fundingStrategy } = finance;

  return (
    <div className="glass-card space-y-5">
      <SectionHeader icon={DollarSign} title="Revenue Model">
        <CopyButton text={finance} />
      </SectionHeader>

      {/* Primary model */}
      {revenueModel && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="green">{revenueModel.primary}</Badge>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">{revenueModel.description}</p>

          {/* Pricing tiers */}
          {revenueModel.pricingTiers?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
              {revenueModel.pricingTiers.map((tier, i) => (
                <div key={i} className="rounded-xl p-3 bg-white/3 border border-white/6 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-300">{tier.tier}</span>
                    <span className="text-xs font-bold text-brand-300">{tier.price}</span>
                  </div>
                  <p className="text-xs text-gray-500">{tier.includes}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="divider" />

      {/* Projections */}
      {projections && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <BarChart3 className="w-3 h-3" /> Revenue Projections
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {projections.month3  && <StatBox label="Month 3 MRR"  value={projections.month3.mrr}   accent="text-brand-300" />}
            {projections.month6  && <StatBox label="Month 6 MRR"  value={projections.month6.mrr}   accent="text-brand-300" />}
            {projections.month12 && <StatBox label="Month 12 MRR" value={projections.month12.mrr}  accent="text-violet-300" />}
            {projections.month18 && <StatBox label="18-mo ARR"    value={projections.month18.arr}  accent="text-emerald-300" />}
          </div>
        </div>
      )}

      {/* Unit economics */}
      {unitEconomics && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3" /> Unit Economics
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <StatBox label="CAC"          value={unitEconomics.estimatedCAC}        />
            <StatBox label="LTV"          value={unitEconomics.estimatedLTV}        accent="text-emerald-300" />
            <StatBox label="LTV:CAC"      value={unitEconomics.ltvToCacRatio}       accent="text-emerald-300" />
            <StatBox label="Payback"      value={unitEconomics.paybackPeriodMonths} />
            <StatBox label="Gross Margin" value={unitEconomics.grossMarginEstimate} accent="text-brand-300" />
          </div>
        </div>
      )}

      {/* Funding */}
      {fundingStrategy && (
        <div className="rounded-xl p-4 bg-white/3 border border-white/6 space-y-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Funding Strategy</p>
          <p className="text-xs text-gray-300 leading-relaxed">{fundingStrategy.recommendation}</p>
          {fundingStrategy.milestoneToRaise && (
            <p className="text-xs text-brand-300 mt-1">🎯 {fundingStrategy.milestoneToRaise}</p>
          )}
        </div>
      )}
    </div>
  );
}
