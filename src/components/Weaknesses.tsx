import { AlertTriangle } from 'lucide-react';

interface WeaknessesProps {
  weaknesses: string[];
}

export default function Weaknesses({ weaknesses }: WeaknessesProps) {
  return (
    <div id="weaknesses-card" className="col-span-12 md:col-span-6 bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 h-full flex flex-col justify-between">
      <div>
        <h3 id="weaknesses-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-3">
          Areas of Improvement
        </h3>

        <ul id="weaknesses-list" className="mt-4 flex flex-col gap-3">
          {weaknesses.length > 0 ? (
            weaknesses.map((weakness, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-600 leading-relaxed">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <AlertTriangle className="h-3 w-3" />
                </span>
                <span>{weakness}</span>
              </li>
            ))
          ) : (
            <li className="text-xs text-zinc-400 italic">No major structural weaknesses highlighted.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

