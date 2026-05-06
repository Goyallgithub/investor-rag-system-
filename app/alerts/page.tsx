"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import GlassCard from "@/components/glass-card";
import { FOUNDERS } from "@/lib/data";

type Filter = "all" | "imminent" | "upcoming";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "imminent", label: "Imminent (≤30 days)" },
  { key: "upcoming", label: "Upcoming (30-90 days)" }
];

const statusColor = (days: number) => {
  if (days <= 14) return "bg-red-500";
  if (days <= 30) return "bg-amber-500";
  return "bg-zinc-500";
};

export default function AlertsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const founders = useMemo(() => {
    const withDeadlines = FOUNDERS.filter((founder) => founder.daysUntilLaunch !== null).sort(
      (a, b) => (a.daysUntilLaunch ?? 9999) - (b.daysUntilLaunch ?? 9999)
    );
    if (filter === "imminent") return withDeadlines.filter((founder) => (founder.daysUntilLaunch ?? 999) <= 30);
    if (filter === "upcoming")
      return withDeadlines.filter((founder) => (founder.daysUntilLaunch ?? 0) > 30 && (founder.daysUntilLaunch ?? 999) <= 90);
    return withDeadlines;
  }, [filter]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Launch alerts</h1>
        <p className="text-sm text-text-secondary">Founders approaching their stated launch dates</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {filters.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`rounded-button border px-3 py-2 text-sm transition-colors ${
              filter === tab.key ? "border-accent bg-accent text-black" : "border-border text-text-secondary hover:border-border-hover"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {founders.map((founder) => {
          const days = founder.daysUntilLaunch ?? 0;
          return (
            <GlassCard key={founder.id} className="p-0">
              <div className="flex">
                <div className={`w-1 rounded-l-card ${statusColor(days)}`} />
                <div className="flex-1 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold">{founder.name}</p>
                      <p className="text-sm text-text-secondary">{founder.company}</p>
                      <p className="mt-1 text-sm text-text-muted">Stated launch: {founder.launchDate}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center gap-2 rounded-button px-2 py-1 text-xs font-medium ${
                          days <= 14 ? "bg-red-500/20 text-red-300" : days <= 30 ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {days <= 14 ? <span className="h-2 w-2 animate-pulse-dot rounded-full bg-red-500" /> : null}
                        {days} days remaining
                      </span>
                      <p className="mt-2 text-xs text-text-muted">Last scraped: {founder.lastScraped}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-text-secondary">{founder.oneLinerSummary}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <Link href={`/founders/${founder.id}`} className="rounded-button border border-border px-3 py-2 text-sm hover:border-border-hover">
                      View profile
                    </Link>
                    <button
                      onClick={() => window.alert("In production, this updates the CRM entry in Attio")}
                      className="rounded-button border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                    >
                      Mark as launched
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </motion.div>
  );
}
