import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Globe, TrendingUp, Loader2 } from "lucide-react";
import { ideasApi } from "@/api/ideasApi";
import ScoreCard from "@/components/ScoreCard";
import MVPFeatures from "@/components/MVPFeatures";
import RevenueModels from "@/components/RevenueModels";
import CompetitorAnalysis from "@/components/CompetitorAnalysis";
import BrandNames from "@/components/BrandNames";
import Roadmap from "@/components/Roadmap";
import toast from "react-hot-toast";

export default function ResultPage() {
  const { state }    = useLocation();
  const { id }       = useParams();
  const navigate     = useNavigate();
  const [idea, setIdea]     = useState(state?.idea || null);
  const [loading, setLoading] = useState(!idea);

  useEffect(() => {
    if (idea) return;
    ideasApi.getAll()
      .then((ideas) => {
        const found = ideas.find((i) => i.id === id);
        if (found) setIdea(found.idea);
        else { toast.error("Idea not found"); navigate("/dashboard"); }
      })
      .catch(() => navigate("/dashboard"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
    </div>
  );

  if (!idea) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="btn-ghost flex items-center gap-2 mb-6 -ml-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="card bg-gradient-to-br from-brand-900/40 to-gray-900 border-brand-500/20">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">{idea.startupName}</h1>
              <p className="text-brand-400 mt-1 text-lg">{idea.tagline}</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <div className="text-center p-3 bg-gray-800/60 rounded-xl">
                <p className="text-xs text-gray-400">Market Size</p>
                <p className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" /> {idea.targetMarketSize}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Problem</p>
              <p className="text-sm text-gray-300">{idea.problemStatement}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Solution</p>
              <p className="text-sm text-gray-300">{idea.solution}</p>
            </div>
          </div>

          {idea.fundingStrategy && (
            <div className="mt-4 p-3 bg-gray-800/50 rounded-xl">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Funding Strategy</p>
              <p className="text-sm text-gray-300">{idea.fundingStrategy}</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Score + Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <ScoreCard score={idea.startupScore} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <RevenueModels models={idea.revenueModels} />
        </motion.div>
      </div>

      {/* MVP Features */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <MVPFeatures features={idea.mvpFeatures} />
      </motion.div>

      {/* Competitors */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <CompetitorAnalysis competitors={idea.competitors} />
      </motion.div>

      {/* Brand Names */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <BrandNames brands={idea.brandNames} />
      </motion.div>

      {/* Roadmap */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <Roadmap roadmap={idea.roadmap} />
      </motion.div>
    </div>
  );
}
