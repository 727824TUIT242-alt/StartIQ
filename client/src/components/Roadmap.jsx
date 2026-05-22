import { Map, CheckCircle2, Clock, Cpu } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CopyButton    from "@/components/ui/CopyButton";
import Badge         from "@/components/ui/Badge";

const PRIORITY_BADGE = {
  "must-have":   "green",
  "nice-to-have": "yellow",
  "post-launch": "gray",
};

const COMPLEXITY_COLOR = {
  Low:    "text-emerald-400",
  Medium: "text-yellow-400",
  High:   "text-red-400",
};

export default function Roadmap({ mvp }) {
  if (!mvp) return null;
  const { mvpFeatures, techStack, roadmap, growthStrategy } = mvp;

  return (
    <div className="glass-card space-y-6">
      <SectionHeader icon={Map} title="MVP Roadmap">
        <CopyButton text={mvp} />
      </SectionHeader>

      {/* MVP Features */}
      {mvpFeatures?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Features</p>
          <div className="space-y-2">
            {mvpFeatures.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/6
                           hover:border-white/10 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-white">{f.feature}</span>
                    <Badge variant={PRIORITY_BADGE[f.priority] ?? "gray"}>{f.priority}</Badge>
                    {f.complexity && (
                      <span className={`text-xs ${COMPLEXITY_COLOR[f.complexity] ?? "text-gray-400"}`}>
                        {f.complexity} complexity
                      </span>
                    )}
                  </div>
                  {f.description && (
                    <p className="text-xs text-gray-400 mt-1">{f.description}</p>
                  )}
                </div>
                {f.buildTime && (
                  <span className="flex items-center gap-1 text-xs text-gray-500 shrink-0">
                    <Clock className="w-3 h-3" />{f.buildTime}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack */}
      {techStack && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3 h-3" /> Tech Stack
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.entries({
              Frontend:       techStack.frontend,
              Backend:        techStack.backend,
              Database:       techStack.database,
              "AI & ML":      techStack.aiAndML,
              Auth:           techStack.auth,
              Infrastructure: techStack.infrastructure,
              "3rd Party":    techStack.thirdPartyAPIs,
            })
              .filter(([, v]) => v?.length)
              .map(([label, items]) => (
                <div key={label} className="rounded-xl p-3 bg-white/3 border border-white/6">
                  <p className="text-xs text-gray-500 mb-1.5">{label}</p>
                  <div className="flex flex-wrap gap-1">
                    {items.map((item, j) => (
                      <span key={j} className="badge-gray text-xs">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          {techStack.estimatedMonthlyCost && (
            <p className="text-xs text-emerald-400">💰 Infra cost: {techStack.estimatedMonthlyCost}</p>
          )}
        </div>
      )}

      {/* Roadmap timeline */}
      {roadmap?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Timeline</p>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/60 via-violet-500/40 to-transparent" />
            <div className="space-y-5">
              {roadmap.map((phase, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[18px] top-1 w-2.5 h-2.5 rounded-full bg-brand-500
                                  ring-2 ring-brand-500/30 ring-offset-1 ring-offset-surface-800" />
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">{phase.phase}</span>
                      <Badge variant="gray">{phase.weeks || phase.duration}</Badge>
                    </div>
                    {phase.goal && (
                      <p className="text-xs text-brand-300">🎯 {phase.goal}</p>
                    )}
                    <ul className="space-y-1">
                      {phase.tasks?.map((t, j) => (
                        <li key={j} className="text-xs text-gray-400 flex items-start gap-1.5">
                          <span className="text-brand-500 mt-0.5">›</span>{t}
                        </li>
                      ))}
                      {phase.milestones?.map((m, j) => (
                        <li key={j} className="text-xs text-gray-400 flex items-start gap-1.5">
                          <span className="text-brand-500 mt-0.5">›</span>{m}
                        </li>
                      ))}
                    </ul>
                    {phase.successMetric && (
                      <p className="text-xs text-emerald-400/80">✓ {phase.successMetric}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
