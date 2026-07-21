interface SuggestionsProps {
  suggestions: string[];
}

export default function Suggestions({ suggestions }: SuggestionsProps) {
  return (
    <div id="suggestions-card" className="col-span-12 lg:col-span-3 bg-zinc-100 rounded-3xl p-6 h-full flex flex-col justify-between">
      <div>
        <h3 id="suggestions-title" className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">
          Critical Suggestions
        </h3>

        <ul id="suggestions-list" className="space-y-3.5">
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, idx) => {
              const numStr = String(idx + 1).padStart(2, '0');
              return (
                <li key={idx} className="flex gap-3 text-xs items-start">
                  <span className="text-zinc-900 font-bold font-mono text-[11px] shrink-0 mt-0.5">
                    {numStr}
                  </span>
                  <span className="text-zinc-600 leading-relaxed">
                    {suggestion}
                  </span>
                </li>
              );
            })
          ) : (
            <li className="text-xs text-zinc-400 italic">No critical improvements needed. Your profile is optimized.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

