import { motion } from 'motion/react';

interface SkillGapAnalysisProps {
  matchedSkills: string[];
  missingSkills: string[];
  skillMatch: number;
}

export default function SkillGapAnalysis({
  matchedSkills,
  missingSkills,
  skillMatch,
}: SkillGapAnalysisProps) {
  // Generate pseudo matrix values for visual alignment design
  const matrixBars = [70, 90, 45, 85, 30, 65, 80, 50];

  return (
    <div id="skill-gap-analysis-card" className="col-span-12 lg:col-span-6 row-span-4 bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
            Skill Gap Analysis
          </h3>
          <span className="text-xs font-bold text-zinc-900 font-mono">
            {skillMatch}% Skill Match
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matched Skills */}
          <section id="matched-skills-section">
            <p className="text-xs font-bold text-emerald-600 mb-3 tracking-wider uppercase">
              Matched Skills ({matchedSkills.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {matchedSkills.length > 0 ? (
                matchedSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[11px] font-semibold rounded-full border border-emerald-100 font-mono"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-xs text-zinc-400">No direct skill matches identified.</span>
              )}
            </div>
          </section>

          {/* Missing Skills */}
          <section id="missing-skills-section">
            <p className="text-xs font-bold text-rose-600 mb-3 tracking-wider uppercase">
              Missing Skills ({missingSkills.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {missingSkills.length > 0 ? (
                missingSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-rose-50 text-rose-700 text-[11px] font-semibold rounded-full border border-rose-100 font-mono"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-xs text-zinc-400">Perfect alignment! No missing core skills.</span>
              )}
            </div>
          </section>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">
          Resume Keyword Density Distribution
        </h4>
        <div className="flex items-end gap-2.5 h-16 pt-2">
          {matrixBars.map((height, idx) => (
            <div key={idx} className="flex-1 bg-zinc-100 h-full rounded-sm relative overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-zinc-900 rounded-t-sm"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.08 }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
