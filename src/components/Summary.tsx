interface SummaryProps {
  summary: string;
}

export default function Summary({ summary }: SummaryProps) {
  return (
    <div id="summary-card" className="col-span-12 lg:col-span-6 bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 h-full flex flex-col justify-between">
      <div>
        <h3 id="summary-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
          AI Executive Summary
        </h3>
        <p id="summary-text" className="text-sm text-zinc-600 leading-relaxed font-sans">
          {summary}
        </p>
      </div>
    </div>
  );
}

