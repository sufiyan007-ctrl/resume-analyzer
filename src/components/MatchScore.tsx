import { motion } from 'motion/react';

interface MatchScoreProps {
  score: number;
}

export default function MatchScore({ score }: MatchScoreProps) {
  // Normalize score to percentage for circular stroke
  const percentage = Math.min(Math.max(score * 10, 0), 100);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine score colors (low, medium, high)
  const getScoreColor = (val: number) => {
    if (val < 5) return { text: 'text-zinc-900', ring: 'stroke-red-500', bg: 'bg-red-50 text-red-700' };
    if (val < 8) return { text: 'text-zinc-900', ring: 'stroke-amber-500', bg: 'bg-amber-50 text-amber-700' };
    return { text: 'text-zinc-900', ring: 'stroke-zinc-900', bg: 'bg-zinc-100 text-zinc-600' };
  };

  const colors = getScoreColor(score);

  return (
    <div id="match-score-card" className="col-span-3 row-span-3 bg-white rounded-3xl border border-zinc-200 shadow-sm flex flex-col items-center justify-center p-6 text-center h-full">
      <span id="match-score-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">
        Overall Match
      </span>

      <div className="relative flex items-center justify-center my-2">
        {/* Circular Gauge */}
        <svg className="w-36 h-36 transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r={radius}
            className="stroke-zinc-100 fill-none"
            strokeWidth="10"
          />
          <motion.circle
            cx="72"
            cy="72"
            r={radius}
            className={`fill-none ${colors.ring}`}
            strokeWidth="10"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>

        {/* Floating text inside gauge */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-zinc-900">
            {score.toFixed(1)}
          </span>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">out of 10</span>
        </div>
      </div>

      <div className="mt-4">
        <span id="match-score-badge" className={`rounded-full px-4 py-1 text-xs font-semibold ${colors.bg}`}>
          {score >= 8 ? 'High Potential' : score >= 5 ? 'Moderate Fit' : 'Low Alignment'}
        </span>
      </div>
    </div>
  );
}

