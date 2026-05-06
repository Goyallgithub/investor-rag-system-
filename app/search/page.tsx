"use client";

import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FounderCard from "@/components/founder-card";
import { FOUNDERS, Founder } from "@/lib/data";

type QueryKind = "fintech" | "quarter" | "highest" | "followup" | "default";

const chips = [
  "Who is building in fintech?",
  "Founders launching this quarter",
  "Highest readiness scores",
  "Who needs follow-up?"
];

const normalizeQuery = (query: string): QueryKind => {
  const q = query.toLowerCase();
  if (q.includes("fintech")) return "fintech";
  if (q.includes("launching this quarter")) return "quarter";
  if (q.includes("highest readiness")) return "highest";
  if (q.includes("follow-up") || q.includes("follow up")) return "followup";
  return "default";
};

const filterFounders = (kind: QueryKind): Founder[] => {
  if (kind === "fintech") return FOUNDERS.filter((founder) => founder.sector.toLowerCase() === "fintech");
  if (kind === "quarter") return FOUNDERS.filter((founder) => founder.daysUntilLaunch !== null && founder.daysUntilLaunch < 90);
  if (kind === "highest") return [...FOUNDERS].sort((a, b) => b.launchReadinessScore - a.launchReadinessScore);
  if (kind === "followup") return FOUNDERS.filter((founder) => founder.stage === "building");
  return FOUNDERS;
};

const reasonText = (founder: Founder, kind: QueryKind): string => {
  if (kind === "fintech") return `Matches: fintech sector — ${founder.company} is a live fintech product with ₹2Cr ARR.`;
  if (kind === "quarter") return `Matches: launching this quarter — expected timeline is ${founder.launchDate}.`;
  if (kind === "highest") return `Matches: highest readiness — current score is ${founder.launchReadinessScore}/10.`;
  if (kind === "followup") return `Matches: follow-up needed — ${founder.stage} stage founder with active product momentum.`;
  return `General match — ${founder.oneLinerSummary}`;
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeKind, setActiveKind] = useState<QueryKind>("default");
  const [hasSearched, setHasSearched] = useState(false);

  const results = useMemo(() => filterFounders(activeKind), [activeKind]);

  const runSearch = (value: string) => {
    setQuery(value);
    setActiveKind(normalizeQuery(value));
    setHasSearched(true);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(query);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
      <h1 className="text-2xl font-semibold">Search intelligence</h1>

      <form onSubmit={onSubmit} className="rounded-card border border-border bg-surface p-3 backdrop-blur-xl">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask anything about your founders..."
          className="w-full rounded-input border border-border bg-black/30 px-4 py-4 text-base text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-border-hover"
        />
      </form>

      <div>
        <p className="mb-3 text-sm text-text-secondary">Try these</p>
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              onClick={() => runSearch(chip)}
              className="rounded-button border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {hasSearched ? (
        <div className="space-y-3">
          <p className="text-sm text-text-secondary">{results.length} results</p>
          <AnimatePresence>
            {results.map((founder) => (
              <FounderCard key={`${activeKind}-${founder.id}`} founder={founder} reason={reasonText(founder, activeKind)} />
            ))}
          </AnimatePresence>
        </div>
      ) : null}
    </motion.div>
  );
}
