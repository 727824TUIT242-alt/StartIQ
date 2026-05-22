import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, BarChart2, Map, Sparkles, Users, DollarSign, ArrowRight, Star } from "lucide-react";

const FEATURES = [
  { icon: Sparkles,   label: "Idea Generation",      desc: "YC-quality startup concepts tailored to your skills",  color: "text-brand-400",  bg: "bg-brand-500/10"  },
  { icon: DollarSign, label: "Revenue Modelling",     desc: "Pricing tiers, MRR projections, unit economics",        color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: BarChart2,  label: "Market Research",       desc: "Real competitors, demand signals, virality score",      color: "text-violet-400", bg: "bg-violet-500/10"  },
  { icon: Users,      label: "Competitor Analysis",   desc: "Funding data, weaknesses, and your edge",              color: "text-orange-400", bg: "bg-orange-500/10"  },
  { icon: Map,        label: "MVP Roadmap",            desc: "Week-by-week plan from zero to first paying customer",  color: "text-cyan-400",   bg: "bg-cyan-500/10"    },
  { icon: Zap,        label: "Brand Identity",         desc: "Names, taglines, colors, and landing page copy",       color: "text-pink-400",   bg: "bg-pink-500/10"    },
];

const STATS = [
  { value: "5",    label: "AI Agents"       },
  { value: "12+",  label: "Output Sections" },
  { value: "~20s", label: "Generation Time" },
  { value: "100%", label: "Free to Try"     },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center overflow-hidden">

      {/* Hero */}
      <section className="w-full max-w-5xl mx-auto px-4 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                          bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm">
            <Star className="w-3.5 h-3.5 fill-brand-400 text-brand-400" />
            Powered by 5 specialized Gemini AI agents
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
            <span className="text-white">Turn your skills into</span>
            <br />
            <span className="gradient-text">a funded startup</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Describe your skills and interests. Get a complete startup blueprint —
            idea, revenue model, competitor analysis, brand identity, and MVP roadmap
            in under 30 seconds.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2">
            <Link to="/generate" className="btn-primary px-8 py-3.5 text-base">
              <Sparkles className="w-4 h-4" />
              Generate My Startup
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center justify-center gap-8 sm:gap-12 mt-16 flex-wrap"
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-extrabold gradient-text">{value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features grid */}
      <section className="w-full max-w-5xl mx-auto px-4 pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, label, desc, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
              className="glass-hover rounded-2xl p-5 space-y-3"
            >
              <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-4.5 h-4.5 ${color}`} />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{label}</p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
