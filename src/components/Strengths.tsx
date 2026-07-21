import { Check } from 'lucide-react';

interface StrengthsProps {
  strengths: string[];
}

export default function Strengths({ strengths }: StrengthsProps) {
  return (
    <div id="strengths-card" className="col-span-12 md:col-span-6 bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 h-full flex flex-col justify-between">
      <div>
        <h3 id="strengths-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-3">
          Resume Strengths
        </h3>

        <ul id="strengths-list" className="mt-4 flex flex-col gap-3">
          {strengths.length > 0 ? (
            strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-600 leading-relaxed">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{strength}</span>
              </li>
            ))
          ) : (
            <li className="text-xs text-zinc-400 italic">No major strengths highlighted.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

