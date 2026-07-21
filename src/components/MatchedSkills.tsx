import { CheckCircle2 } from 'lucide-react';

interface MatchedSkillsProps {
  skills: string[];
}

export default function MatchedSkills({ skills }: MatchedSkillsProps) {
  return (
    <div id="matched-skills-card" className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-4.5 w-4.5" />
        </div>
        <h3 id="matched-skills-title" className="font-display text-sm font-semibold tracking-tight text-slate-800">
          Matched Skills ({skills.length})
        </h3>
      </div>

      <div className="mt-4">
        {skills.length > 0 ? (
          <div id="matched-skills-grid" className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 border border-emerald-100 font-mono transition-colors hover:bg-emerald-100"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p id="no-matched-skills" className="text-xs text-slate-400">
            No matching key skills found. Try adding industry-standard keywords.
          </p>
        )}
      </div>
    </div>
  );
}
