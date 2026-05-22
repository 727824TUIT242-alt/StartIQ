import { Link, useLocation } from "react-router-dom";
import { Zap } from "lucide-react";
import clsx from "clsx";

const NAV_LINKS = [
  { to: "/",          label: "Home"      },
  { to: "/generate",  label: "Generate"  },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 inset-x-0 z-50 h-16">
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-surface-900/70 backdrop-blur-xl border-b border-white/5" />

      <div className="relative max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-500
                          flex items-center justify-center shadow-glow-sm
                          group-hover:shadow-glow-md transition-shadow duration-300">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">StartupAI</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={clsx(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                pathname === to
                  ? "text-white bg-white/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {label}
            </Link>
          ))}

          <Link
            to="/generate"
            className="btn-primary ml-2 py-2 px-4 text-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            Generate
          </Link>
        </div>
      </div>
    </nav>
  );
}
