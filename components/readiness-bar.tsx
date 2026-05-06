type ReadinessBarProps = {
  score: number;
  showLabel?: boolean;
};

const scoreColor = (score: number): string => {
  if (score <= 3) return "bg-red-500";
  if (score <= 6) return "bg-amber-500";
  return "bg-emerald-500";
};

const scoreTextColor = (score: number): string => {
  if (score <= 3) return "text-red-400";
  if (score <= 6) return "text-amber-400";
  return "text-emerald-400";
};

export default function ReadinessBar({ score, showLabel = true }: ReadinessBarProps) {
  return (
    <div className="w-full space-y-2">
      {showLabel ? <div className={`text-sm font-semibold ${scoreTextColor(score)}`}>{score}/10</div> : null}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${scoreColor(score)}`} style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}
