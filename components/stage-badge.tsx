import { FounderStage } from "@/lib/data";

const stageStyles: Record<FounderStage, string> = {
  launched: "bg-emerald-500/20 text-emerald-400 border-emerald-400/30",
  building: "bg-amber-500/20 text-amber-400 border-amber-400/30",
  idea: "bg-zinc-500/20 text-zinc-300 border-zinc-400/30"
};

export default function StageBadge({ stage }: { stage: FounderStage }) {
  return (
    <span className={`inline-flex rounded-button border px-2 py-1 text-xs font-medium capitalize ${stageStyles[stage]}`}>
      {stage}
    </span>
  );
}
