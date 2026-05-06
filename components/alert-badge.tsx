import { AlertStatus } from "@/lib/data";

const alertStyles: Record<AlertStatus, string> = {
  imminent: "bg-red-500/20 text-red-400 border-red-400/30",
  upcoming: "bg-amber-500/20 text-amber-400 border-amber-400/30",
  watching: "bg-zinc-500/20 text-zinc-300 border-zinc-400/30",
  launched: "bg-emerald-500/20 text-emerald-400 border-emerald-400/30"
};

export default function AlertBadge({ status }: { status: AlertStatus }) {
  return (
    <span className={`inline-flex rounded-button border px-2 py-1 text-xs font-medium capitalize ${alertStyles[status]}`}>
      {status}
    </span>
  );
}
