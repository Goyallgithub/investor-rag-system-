"use client";

import { motion } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, TrendingUp } from "lucide-react";
import FounderTable from "@/components/founder-table";
import GlassCard from "@/components/glass-card";
import StatCard from "@/components/stat-card";
import { FOUNDERS, getAverageReadiness, getLaunchedFounders, getLaunchingWithinDays, getSectorCounts, getTimelineData } from "@/lib/data";

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const launchingSoon = getLaunchingWithinDays(30).filter((f) => f.stage !== "launched");
  const launched = getLaunchedFounders();
  const avg = getAverageReadiness();
  const timelineData = getTimelineData();
  const sectorCounts = getSectorCounts();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold text-text-primary">Good morning, Team</h1>
        <p className="mt-1 text-sm text-text-muted">{today}</p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Founders tracked" value={FOUNDERS.length} />
        <StatCard
          label="Launching within 30 days"
          value={launchingSoon.length}
          indicator={<span className="h-2 w-2 animate-pulse-dot rounded-full bg-red-500" />}
        />
        <StatCard label="Already launched" value={launched.length} indicator={<span className="h-2 w-2 rounded-full bg-emerald-500" />} />
        <StatCard label="Avg readiness score" value={avg} icon={<TrendingUp size={16} className="text-text-secondary" />} />
      </section>

      <section className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <FounderTable founders={FOUNDERS} />
        </div>
        <div className="space-y-4 xl:col-span-2">
          <GlassCard>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">Launch timeline</h2>
              <Activity size={16} className="text-text-secondary" />
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timelineData}>
                  <XAxis dataKey="month" stroke="#888888" tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.02)" }}
                    contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px" }}
                  />
                  <Bar dataKey="count" fill="rgba(232,255,71,0.6)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="mb-3 text-sm font-semibold text-text-primary">Sector breakdown</h3>
            <div className="space-y-2">
              {sectorCounts.map((sector) => (
                <div key={sector.sector} className="flex items-center justify-between rounded-button border border-border px-3 py-2">
                  <p className="text-sm text-text-secondary">{sector.sector}</p>
                  <span className="text-sm font-medium text-text-primary">{sector.count}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>
    </motion.div>
  );
}
