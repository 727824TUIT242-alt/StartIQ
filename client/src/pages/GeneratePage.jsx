import { motion, AnimatePresence } from "framer-motion";
import { useGenerator }    from "@/hooks/useGenerator";
import IdeaForm            from "@/components/IdeaForm";
import LoadingScreen       from "@/components/LoadingScreen";
import ResultsDashboard    from "@/components/ResultsDashboard";
import { Sparkles }        from "lucide-react";

export default function GeneratePage() {
  const { status, stage, stages, result, error, generate, reset, isLoading, isSuccess } = useGenerator();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">

        {/* ── Idle: show form ── */}
        {status === "idle" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 badge-brand mb-4">
                <Sparkles className="w-3 h-3" /> AI-Powered
              </div>
              <h1 className="text-3xl font-extrabold text-white mb-2">Generate Your Startup Idea</h1>
              <p className="text-gray-400 text-sm">5 AI agents build your complete startup blueprint in ~20 seconds.</p>
            </div>
            <IdeaForm onSubmit={generate} loading={isLoading} />
          </motion.div>
        )}

        {/* ── Loading: show agent progress ── */}
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoadingScreen stage={stage} stages={stages} />
          </motion.div>
        )}

        {/* ── Error ── */}
        {status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card text-center space-y-4 py-12"
          >
            <p className="text-4xl">⚠️</p>
            <p className="text-white font-semibold">Something went wrong</p>
            <p className="text-sm text-gray-400">{error}</p>
            <button onClick={reset} className="btn-primary mx-auto">Try Again</button>
          </motion.div>
        )}

      </AnimatePresence>

      {/* ── Results: rendered outside AnimatePresence so it doesn't unmount on re-render ── */}
      {isSuccess && result && (
        <motion.div
          key="results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-6xl mx-auto -mx-4 sm:-mx-8 lg:-mx-16 xl:-mx-32"
        >
          <ResultsDashboard result={result} onReset={reset} />
        </motion.div>
      )}
    </div>
  );
}
