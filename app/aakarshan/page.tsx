"use client";

import { motion } from "framer-motion";
import { Check, ChevronRight, Github, Linkedin, Mail, MessageSquare, SearchCheck, Sparkles, Workflow } from "lucide-react";
import GlassCard from "@/components/glass-card";

const builtItems = [
  "Founder intelligence dashboard with real-time readiness scoring",
  "Website scraping pipeline (Playwright + Cheerio in production)",
  "AI-powered transcript extraction using Claude/Gemini API",
  "RAG-powered semantic search over founder database",
  "Launch date monitoring with automated WhatsApp alerts",
  "Vector embeddings in Pinecone for founder lookup",
  "CRM auto-population into Attio via API",
  "End-to-end from meeting transcript → structured insight in <30 seconds"
];

const steps = [
  { icon: MessageSquare, title: "Meeting ends", desc: "Transcript source locked" },
  { icon: SearchCheck, title: "Transcript extracted", desc: "Entities and intent parsed" },
  { icon: Workflow, title: "Website scraped", desc: "Public signals captured" },
  { icon: Sparkles, title: "AI analysis", desc: "Insights + risk labels generated" },
  { icon: Check, title: "CRM updated + Alert set", desc: "Actionable reminder created" }
];

const techStack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Claude API",
  "Pinecone",
  "Prisma",
  "Neon PostgreSQL",
  "Cheerio",
  "Playwright",
  "Attio API",
  "WhatsApp Cloud API",
  "Azure Functions",
  "Vercel"
];

export default function AakarshanPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mx-auto max-w-[720px] space-y-6 px-2 py-4">
      <section className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-border bg-surface text-3xl font-bold text-accent backdrop-blur-xl">
          A
        </div>
        <h1 className="mt-4 text-4xl font-semibold">Aakarshan</h1>
        <p className="mt-1 text-text-secondary">AI Engineer & Builder</p>
        <p className="mt-4 text-lg italic text-accent">
          I built this entire demo in one day to show what's possible. Imagine what I can build in 2 months.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">What I built</h2>
        <GlassCard>
          <div className="space-y-2">
            {builtItems.map((item) => (
              <p key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <Check size={14} className="mt-1 text-accent" />
                {item}
              </p>
            ))}
          </div>
        </GlassCard>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">How it works in production</h2>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-center gap-2">
              <GlassCard className="w-[130px] p-3 text-center">
                <step.icon size={16} className="mx-auto text-accent" />
                <p className="mt-2 text-xs font-medium">{step.title}</p>
                <p className="mt-1 text-[10px] text-text-secondary">{step.desc}</p>
              </GlassCard>
              {index < steps.length - 1 ? <ChevronRight size={14} className="text-text-muted" /> : null}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Tech stack</h2>
        <div className="grid grid-cols-2 gap-2">
          {techStack.map((tech) => (
            <span key={tech} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-text-secondary">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <GlassCard className="space-y-4">
        <p className="text-sm text-text-secondary">
          "This is a frontend demo. The full production system connects Fireflies → Claude → Pinecone → Attio → WhatsApp automatically.
          Every analyst meeting becomes a structured intelligence entry with zero manual effort."
        </p>
        <button
          onClick={() => window.alert("Architecture mode coming soon — this would open a detailed production system view.")}
          className="rounded-button border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-border-hover"
        >
          Want to see the production architecture? →
        </button>
        <div className="flex items-center gap-3 pt-2 text-text-secondary">
          <a href="#" aria-label="GitHub" className="rounded-button border border-border p-2 hover:border-border-hover">
            <Github size={16} />
          </a>
          <a href="#" aria-label="LinkedIn" className="rounded-button border border-border p-2 hover:border-border-hover">
            <Linkedin size={16} />
          </a>
          <a href="#" aria-label="Email" className="rounded-button border border-border p-2 hover:border-border-hover">
            <Mail size={16} />
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}
