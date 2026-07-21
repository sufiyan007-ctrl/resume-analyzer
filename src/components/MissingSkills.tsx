import { AlertCircle } from 'lucide-react';

interface MissingSkillsProps {
  skills: string[];
}

export default function MissingSkills({ skills }: MissingSkillsProps) {
  return (
    <div id="missing-skills-card" className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-amber-600">
          <AlertCircle className="h-4.5 w-4.5" />
        </div>
        <h3 id="missing-skills-title" className="font-display text-sm font-semibold tracking-tight text-slate-800">
          Missing Keywords / Skills ({skills.length})
        </h3>
      </div>

      <div className="mt-4">
        {skills.length > 0 ? (
          <div id="missing-skills-grid" className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-md bg-amber-50/70 px-2.5 py-1 text-xs font-semibold text-amber-900 border border-amber-100 font-mono transition-colors hover:bg-amber-100/70"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p id="no-missing-skills" className="text-xs text-slate-400">
            Excellent! No major missing skills identified against this job description.
          </p>
        )}
      </div>
    </div>
  );
}
