"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Eye } from "lucide-react";
import { Founder } from "@/lib/data";
import AlertBadge from "./alert-badge";
import GlassCard from "./glass-card";
import ReadinessBar from "./readiness-bar";
import StageBadge from "./stage-badge";

type FounderTableProps = {
  founders: Founder[];
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.05, duration: 0.25 }
  })
};

export default function FounderTable({ founders }: FounderTableProps) {
  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-border bg-white/5 text-text-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">Name / Company</th>
              <th className="px-4 py-3 font-medium">Sector</th>
              <th className="px-4 py-3 font-medium">Stage</th>
              <th className="px-4 py-3 font-medium">Launch</th>
              <th className="px-4 py-3 font-medium">Readiness</th>
              <th className="px-4 py-3 font-medium">Alert</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {founders.map((founder, index) => (
              <motion.tr
                key={founder.id}
                custom={index}
                variants={rowVariants}
                initial="hidden"
                animate="show"
                onClick={() => window.location.assign(`/founders/${founder.id}`)}
                className="cursor-pointer border-b border-border/70 text-text-primary transition-colors hover:bg-white/5"
              >
                <td className="px-4 py-3">
                  <p className="font-medium">{founder.name}</p>
                  <p className="text-xs text-text-secondary">{founder.company}</p>
                </td>
                <td className="px-4 py-3 text-text-secondary">{founder.sector}</td>
                <td className="px-4 py-3">
                  <StageBadge stage={founder.stage} />
                </td>
                <td className="px-4 py-3 text-text-secondary">{founder.launchDate}</td>
                <td className="w-44 px-4 py-3">
                  <ReadinessBar score={founder.launchReadinessScore} />
                </td>
                <td className="px-4 py-3">
                  <AlertBadge status={founder.alertStatus} />
                </td>
                <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/founders/${founder.id}`}
                      className="rounded-button border border-border p-2 text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                    >
                      <Eye size={14} />
                    </Link>
                    <a
                      href={`https://${founder.website}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-button border border-border p-2 text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
