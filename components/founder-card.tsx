"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Founder } from "@/lib/data";
import GlassCard from "./glass-card";
import StageBadge from "./stage-badge";

type FounderCardProps = {
  founder: Founder;
  reason: string;
};

export default function FounderCard({ founder, reason }: FounderCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
      <GlassCard>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-text-primary">{founder.name}</p>
            <p className="text-sm text-text-secondary">{founder.company}</p>
          </div>
          <StageBadge stage={founder.stage} />
        </div>
        <p className="mt-3 text-sm text-text-secondary">{reason}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-button border border-border px-2 py-1 text-xs text-text-secondary">{founder.sector}</span>
          <span className="rounded-button border border-emerald-400/30 bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400">
            Readiness {founder.launchReadinessScore}/10
          </span>
        </div>
        <Link href={`/founders/${founder.id}`} className="mt-4 inline-flex text-sm font-medium text-accent">
          View profile →
        </Link>
      </GlassCard>
    </motion.div>
  );
}
