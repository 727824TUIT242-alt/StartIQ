import { Loader2, Sparkles, ChevronDown } from "lucide-react";
import clsx from "clsx";

const BUDGETS = [
  "< $500 (Bootstrapped)",
  "$500 – $5,000",
  "$5,000 – $20,000",
  "$20,000 – $100,000",
  "$100,000+",
];

const Field = ({ label, hint, children }) => (
  <div className="space-y-1.5">
    <div className="flex items-baseline justify-between">
      <label className="text-sm font-medium text-gray-300">{label}</label>
      {hint && <span className="text-xs text-gray-600">{hint}</span>}
    </div>
    {children}
  </div>
);

export default function IdeaForm({ onSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    onSubmit(Object.fromEntries(fd));
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card glow-border space-y-5 w-full max-w-xl mx-auto">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-white">Tell us about yourself</h2>
        <p className="text-sm text-gray-500">5 AI agents will build your complete startup blueprint.</p>
      </div>

      <Field label="Your Skills" hint="Be specific">
        <textarea
          name="skills"
          className="input resize-none h-20 text-sm"
          placeholder="e.g. Full-stack dev (React, Node), data analysis, copywriting..."
          required
        />
      </Field>

      <Field label="Interests & Passions" hint="What excites you?">
        <textarea
          name="interests"
          className="input resize-none h-20 text-sm"
          placeholder="e.g. AI tools, creator economy, developer productivity, health & fitness..."
          required
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Budget">
          <div className="relative">
            <select name="budget" className="input text-sm appearance-none pr-8" required defaultValue="">
              <option value="" disabled>Select range</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>
        </Field>

        <Field label="Target Audience">
          <input
            name="targetAudience"
            className="input text-sm"
            placeholder="e.g. Solo founders, SMBs..."
            required
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={clsx("btn-primary w-full py-3.5 text-sm", loading && "opacity-60")}
      >
        {loading ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Running 5 AI agents...</>
        ) : (
          <><Sparkles className="w-4 h-4" /> Generate Startup Blueprint</>
        )}
      </button>
    </form>
  );
}
