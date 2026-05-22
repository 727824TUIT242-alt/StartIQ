import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

const AGENT_ICONS = ["💡", "📊", "💰", "🎨", "🛠️"];

export default function LoadingScreen({ stage, stages }) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const t = setInterval(() => setDots((d) => (d.length >= 3 ? "" : d + ".")), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-10 px-4">

      {/* Central orb */}
      <div className="relative flex items-center justify-center">
        {/* Outer glow rings */}
        <div className="absolute w-40 h-40 rounded-full border border-brand-500/10 animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute w-32 h-32 rounded-full border border-brand-500/20 animate-ping" style={{ animationDuration: "2s" }} />

        {/* Orbiting dots */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-brand-400"
            style={{
              animation: `orbit ${2 + i * 0.7}s linear infinite`,
              animationDelay: `${i * 0.4}s`,
              opacity: 0.6 + i * 0.15,
            }}
          />
        ))}

        {/* Core */}
        <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600
                        flex items-center justify-center shadow-glow-lg animate-float">
          <Zap className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Stage progress */}
      <div className="w-full max-w-sm space-y-4">
        {/* Current stage label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <p className="text-sm text-gray-300 font-medium">
              {AGENT_ICONS[stage]} {stages[stage]?.label}{dots}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Progress bar */}
        <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
            initial={{ width: "0%" }}
            animate={{ width: `${((stage + 1) / stages.length) * 100}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>

        {/* Stage steps */}
        <div className="flex justify-between">
          {stages.map((s, i) => (
            <div key={s.id} className="flex flex-col items-center gap-1">
              <div
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  i < stage  ? "bg-brand-400 shadow-glow-sm" :
                  i === stage ? "bg-brand-500 shadow-glow-md scale-125" :
                  "bg-white/10"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-600 text-center max-w-xs">
        5 AI agents are working in parallel to build your startup blueprint
      </p>
    </div>
  );
}
