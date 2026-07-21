import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';

interface ATSScoreProps {
  atsScore: number;
  experienceScore: number;
  educationScore: number;
  communicationScore: number;
  skillMatch: number;
}

export default function ATSScore({
  atsScore,
  experienceScore,
  educationScore,
  communicationScore,
  skillMatch,
}: ATSScoreProps) {
  const subMetrics = [
    {
      name: 'Experience Alignment',
      score: experienceScore,
      max: 10,
      percentage: experienceScore * 10,
      icon: Briefcase,
    },
    {
      name: 'Education Alignment',
      score: educationScore,
      max: 10,
      percentage: educationScore * 10,
      icon: GraduationCap,
    },
    {
      name: 'Communication Quality',
      score: communicationScore,
      max: 10,
      percentage: communicationScore * 10,
      icon: Award,
    },
    {
      name: 'Core Skill Match Rate',
      score: skillMatch,
      max: 100,
      percentage: skillMatch,
      icon: CheckCircle,
    }
  ];

  return (
    <div id="ats-score-card" className="col-span-3 row-span-3 bg-zinc-900 text-white rounded-3xl p-6 flex flex-col justify-between shadow-sm h-full">
      <div>
        <h3 id="ats-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          ATS Score
        </h3>
        <p id="ats-value" className="text-4xl font-extrabold tracking-tight mt-2 text-white">
          {atsScore}%
        </p>
      </div>

      <div id="ats-submetrics-list" className="mt-6 flex flex-col gap-3.5">
        {subMetrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Icon className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{metric.name}</span>
                </div>
                <span className="font-mono text-white font-semibold">
                  {metric.percentage}%
                </span>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  className="h-full rounded-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.percentage}%` }}
                  transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p id="ats-footer-text" className="text-[11px] text-zinc-400 italic mt-5">
        Resume is well-structured for automated scanning systems.
      </p>
    </div>
  );
}

