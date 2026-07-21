interface SecondaryScoresProps {
  educationScore: number;
  communicationScore: number;
}

export default function SecondaryScores({
  educationScore,
  communicationScore,
}: SecondaryScoresProps) {
  return (
    <div id="secondary-scores-card" className="col-span-12 lg:col-span-3 bg-white rounded-3xl border border-zinc-200 shadow-sm flex items-center p-6 gap-4 h-full">
      <div className="flex-1">
        <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          Education
        </span>
        <span className="text-2xl font-extrabold text-zinc-950 font-mono mt-1 block">
          {educationScore}/10
        </span>
      </div>
      <div className="w-px h-10 bg-zinc-200" />
      <div className="flex-1">
        <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          Comm. Quality
        </span>
        <span className="text-2xl font-extrabold text-zinc-950 font-mono mt-1 block">
          {communicationScore}/10
        </span>
      </div>
    </div>
  );
}
