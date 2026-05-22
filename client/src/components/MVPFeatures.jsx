import { CheckCircle2, Clock } from "lucide-react";

const PRIORITY_STYLES = {
  high:   "bg-red-500/10 text-red-400 border-red-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  low:    "bg-green-500/10 text-green-400 border-green-500/20",
};

export default function MVPFeatures({ features = [] }) {
  return (
    <div className="card space-y-4">
      <h3 className="font-semibold text-lg">MVP Features</h3>
      <ul className="space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-xl">
            <CheckCircle2 className="w-5 h-5 text-brand-400 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-sm">{f.feature}</span>
                <span className={`badge border ${PRIORITY_STYLES[f.priority] || PRIORITY_STYLES.medium}`}>
                  {f.priority}
                </span>
              </div>
              {f.description && <p className="text-xs text-gray-400 mt-1">{f.description}</p>}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 shrink-0">
              <Clock className="w-3 h-3" /> {f.effort}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
