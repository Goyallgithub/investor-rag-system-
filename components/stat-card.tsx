"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import GlassCard from "./glass-card";

type StatCardProps = {
  label: string;
  value: string | number;
  icon?: ReactNode;
  indicator?: ReactNode;
};

export default function StatCard({ label, value, icon, indicator }: StatCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.15 }}>
      <GlassCard className="h-full">
        <div className="flex items-start justify-between">
          <p className="text-sm text-text-secondary">{label}</p>
          {icon}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <p className="text-2xl font-semibold text-text-primary">{value}</p>
          {indicator}
        </div>
      </GlassCard>
    </motion.div>
  );
}
