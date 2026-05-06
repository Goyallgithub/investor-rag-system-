"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Clock3, TrendingUp, CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import AlertBadge from "@/components/alert-badge";
import GlassCard from "@/components/glass-card";
import ReadinessBar from "@/components/readiness-bar";
import StageBadge from "@/components/stage-badge";
import { getFounderById, getHistoryEntries } from "@/lib/data";

const sectorColors: Record<string, string> = {
  Healthtech: "bg-teal-500/20 text-teal-300 border-teal-400/30",
  Fintech: "bg-blue-500/20 text-blue-300 border-blue-400/30",
  Edtech: "bg-purple-500/20 text-purple-300 border-purple-400/30",
  "B2B SaaS": "bg-orange-500/20 text-orange-300 border-orange-400/30",
  Climatetech: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
  "Deep Tech": "bg-slate-500/20 text-slate-300 border-slate-400/30"
};

const getRecommendation = (stage: string, alertStatus: string): string => {
  if (stage === "launched") return "Schedule follow-up call. Strong traction signals.";
  if (stage === "building" && alertStatus === "imminent") return "High priority. Book call this week.";
  if (stage === "building") return "Monitor closely. Re-scrape in 2 weeks.";
  return "Watch list. Revisit in 3 months.";
};

const tabs = ["AI Analysis", "Website snapshot", "History"] as const;
type Tab = (typeof tabs)[number];

export default function FounderDetailPage() {
  const params = useParams<{ id: string }>();
  const founder = getFounderById(params.id);
  const [activeTab, setActiveTab] = useState<Tab>("AI Analysis");

  const history = useMemo(() => (founder ? getHistoryEntries(founder.id) : []), [founder]);

  if (!founder) {
    return (
      <div className="rounded-card border border-border bg-surface p-6 text-text-secondary">
        Founder not found.
      </div>
    );
  }

  const initials = founder.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const sectorStyle = sectorColors[founder.sector] ?? "bg-zinc-600/20 text-zinc-300 border-zinc-400/30";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <Link href="/" className="inline-flex text-sm text-text-secondary transition-colors hover:text-text-primary">
        ← All founders
      </Link>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="space-y-4 xl:col-span-2">
          <GlassCard className="space-y-4">
            <div className={`flex h-16 w-16 items-center justify-center rounded-full border text-xl font-semibold ${sectorStyle}`}>{initials}</div>
            <div>
              <h1 className="text-2xl font-semibold">{founder.name}</h1>
              <p className="text-sm text-text-secondary">{founder.company}</p>
              <a href={`https://${founder.website}`} target="_blank" rel="noreferrer" className="text-sm text-accent">
                {founder.website}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-button border px-2 py-1 text-xs ${sectorStyle}`}>{founder.sector}</span>
              <StageBadge stage={founder.stage} />
              <AlertBadge status={founder.alertStatus} />
            </div>

            <div className="border-t border-border pt-3">
              <div className="space-y-2 text-sm text-text-secondary">
                <p>Meeting date: {founder.meetingDate}</p>
                <p className="flex items-center gap-2">
                  <Clock3 size={14} />
                  Last scraped: {founder.lastScraped}
                </p>
                <p>Team size: {founder.teamSize}</p>
                <p className="flex items-center gap-2">
                  <TrendingUp size={14} />
                  LinkedIn growth: {founder.linkedinGrowth}
                </p>
                <p>Launch deadline: {founder.launchDeadline ?? "N/A"}</p>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-sm text-text-secondary">Launch readiness</p>
              <p className={`mt-1 text-4xl font-bold ${founder.launchReadinessScore <= 3 ? "text-red-400" : founder.launchReadinessScore <= 6 ? "text-amber-400" : "text-emerald-400"}`}>
                {founder.launchReadinessScore}
              </p>
              <p className="mb-3 text-xs text-text-muted">out of 10</p>
              <div className="h-3">
                <ReadinessBar score={founder.launchReadinessScore} showLabel={false} />
              </div>
              <p className="mt-3 text-sm text-text-secondary">{founder.oneLinerSummary}</p>
            </div>
          </GlassCard>
        </div>

        <div className="xl:col-span-3">
          <GlassCard>
            <div className="mb-4 flex gap-2 border-b border-border pb-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-button px-3 py-1.5 text-sm transition-colors ${
                    activeTab === tab ? "bg-accent text-black" : "bg-white/5 text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "AI Analysis" ? (
              <div className="space-y-4">
                <span className="inline-flex rounded-button border border-border px-2 py-1 text-xs text-text-secondary">{founder.productStatus}</span>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-emerald-400">Positive signals</h3>
                    <div className="space-y-2">
                      {founder.positiveSignals.map((signal) => (
                        <p key={signal} className="flex items-start gap-2 text-sm text-text-secondary">
                          <CheckCircle2 size={15} className="mt-0.5 text-emerald-400" />
                          {signal}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-red-400">Red flags</h3>
                    <div className="space-y-2">
                      {founder.redFlags.map((flag) => (
                        <p key={flag} className="flex items-start gap-2 text-sm text-text-secondary">
                          <XCircle size={15} className="mt-0.5 text-red-400" />
                          {flag}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold">Key features</h3>
                  <div className="flex flex-wrap gap-2">
                    {founder.keyFeatures.map((feature) => (
                      <span key={feature} className="rounded-button border border-border px-2 py-1 text-xs text-text-secondary">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-button border border-border bg-white/5 p-3 text-sm italic text-text-secondary">"{founder.notes}"</div>

                <div className="rounded-button border border-border border-l-4 border-l-accent bg-accent/5 p-3 text-sm text-text-primary">
                  Recommended action: {getRecommendation(founder.stage, founder.alertStatus)}
                </div>
              </div>
            ) : null}

            {activeTab === "Website snapshot" ? (
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-button border border-border p-3 text-sm text-text-secondary">
                    Product status
                    <p className="mt-1 text-text-primary">{founder.productStatus}</p>
                  </div>
                  <div className="rounded-button border border-border p-3 text-sm text-text-secondary">
                    Live pricing
                    <p className={`mt-1 ${founder.hasLivePricing ? "text-emerald-400" : "text-red-400"}`}>
                      {founder.hasLivePricing ? "Yes" : "No"}
                    </p>
                  </div>
                  <div className="rounded-button border border-border p-3 text-sm text-text-secondary">
                    Team size
                    <p className="mt-1 text-text-primary">{founder.teamSize}</p>
                  </div>
                </div>

                <textarea
                  readOnly
                  className="min-h-36 w-full rounded-input border border-border bg-black/30 p-3 text-sm text-text-secondary"
                  value={`<title>${founder.company} — Smarter Diagnostics</title>\n<meta name='description' content='AI-powered platform for modern teams'>\n<h1>Built for Indian Operators</h1>\n<h2>Join the waitlist</h2>`}
                />

                <div className="flex items-center justify-between">
                  <p className="text-xs text-text-muted">Last scraped: {founder.lastScraped}</p>
                  <button
                    onClick={() => window.alert("In the full version, this triggers the scraper pipeline")}
                    className="rounded-button border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                  >
                    Re-scrape
                  </button>
                </div>
              </div>
            ) : null}

            {activeTab === "History" ? (
              <div className="space-y-3">
                {history.map((item) => (
                  <div key={item.date} className="rounded-button border border-border p-3">
                    <span className="rounded-button border border-border px-2 py-1 text-xs text-text-secondary">{item.date}</span>
                    <p className="mt-2 text-sm text-text-secondary">{item.summary}</p>
                    <p className="mt-1 text-sm text-accent">{item.scoreChange}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}
