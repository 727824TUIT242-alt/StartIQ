import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Loader2, LayoutDashboard } from "lucide-react";
import { ideasApi } from "@/api/ideasApi";
import IdeaCard from "@/components/IdeaCard";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const [ideas, setIdeas]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ideasApi.getAll()
      .then(setIdeas)
      .catch(() => toast.error("Failed to load ideas"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => setIdeas((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-brand-400" /> My Ideas
          </h1>
          <p className="text-sm text-gray-400 mt-1">{ideas.length} idea{ideas.length !== 1 ? "s" : ""} generated</p>
        </div>
        <Link to="/generate" className="btn-primary flex items-center gap-2 py-2.5">
          <Plus className="w-4 h-4" /> New Idea
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
        </div>
      ) : ideas.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="text-gray-400">No ideas yet. Generate your first startup idea!</p>
          <Link to="/generate" className="btn-primary inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Generate Idea
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ideas.map((idea, i) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <IdeaCard idea={idea} onDelete={handleDelete} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
