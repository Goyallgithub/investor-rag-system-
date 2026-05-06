export type FounderStage = "building" | "launched" | "idea";
export type AlertStatus = "upcoming" | "launched" | "watching" | "imminent";

export type Founder = {
  id: string;
  name: string;
  company: string;
  website: string;
  sector: string;
  stage: FounderStage;
  launchDate: string;
  launchDeadline: string | null;
  meetingDate: string;
  daysUntilLaunch: number | null;
  launchReadinessScore: number;
  productStatus: string;
  hasLivePricing: boolean;
  teamSize: string;
  keyFeatures: string[];
  positiveSignals: string[];
  redFlags: string[];
  oneLinerSummary: string;
  notes: string;
  linkedinGrowth: string;
  lastScraped: string;
  alertStatus: AlertStatus;
};

export const FOUNDERS: Founder[] = [
  {
    id: "1",
    name: "Priya Sharma",
    company: "HealthStack AI",
    website: "healthstack.ai",
    sector: "Healthtech",
    stage: "building",
    launchDate: "Q3 2025",
    launchDeadline: "2025-09-01",
    meetingDate: "2025-04-15",
    daysUntilLaunch: 45,
    launchReadinessScore: 6,
    productStatus: "Beta / early access",
    hasLivePricing: false,
    teamSize: "8 people",
    keyFeatures: ["AI diagnosis assist", "EHR integration", "Doctor dashboard"],
    positiveSignals: ["Team grew 2x in 3 months", "Partnership with Apollo Hospital announced"],
    redFlags: ["No pricing page yet", "Landing page still says 'coming soon'"],
    oneLinerSummary: "Building AI-assisted diagnostic tools for Tier 2 clinics in India.",
    notes: "Met at Surge demo day. Founder has 8 years clinical background. Raising $2M seed.",
    linkedinGrowth: "+3 hires this month",
    lastScraped: "2 hours ago",
    alertStatus: "upcoming"
  },
  {
    id: "2",
    name: "Rohan Mehta",
    company: "FinBloom",
    website: "finbloom.in",
    sector: "Fintech",
    stage: "launched",
    launchDate: "Already live",
    launchDeadline: null,
    meetingDate: "2025-03-20",
    daysUntilLaunch: null,
    launchReadinessScore: 9,
    productStatus: "Live product with pricing",
    hasLivePricing: true,
    teamSize: "14 people",
    keyFeatures: ["Micro-investment platform", "SIP automation", "Vernacular UI"],
    positiveSignals: ["10k users in 60 days", "Featured in Economic Times", "₹2Cr ARR"],
    redFlags: ["High CAC", "Single revenue stream"],
    oneLinerSummary: "Making mutual fund investments accessible to first-time investors in Bharat.",
    notes: "Strong traction in Tier 2/3 cities. Partnership with Zerodha in talks.",
    linkedinGrowth: "+5 hires this month",
    lastScraped: "1 day ago",
    alertStatus: "launched"
  },
  {
    id: "3",
    name: "Ananya Krishnan",
    company: "EduPilot",
    website: "edupilot.co",
    sector: "Edtech",
    stage: "idea",
    launchDate: "In 6 months",
    launchDeadline: "2025-11-01",
    meetingDate: "2025-04-28",
    daysUntilLaunch: 180,
    launchReadinessScore: 2,
    productStatus: "Landing page only",
    hasLivePricing: false,
    teamSize: "3 people",
    keyFeatures: ["AI tutor for JEE/NEET", "Personalized study plans", "Doubt resolution"],
    positiveSignals: ["Ex-BYJU'S founding team", "1200 waitlist signups"],
    redFlags: ["No product built yet", "Crowded market", "No technical co-founder"],
    oneLinerSummary: "Personalized AI tutoring for competitive exam students in India.",
    notes: "Very early. Founder has strong BD background but needs a CTO. Watching.",
    linkedinGrowth: "+1 hire this month",
    lastScraped: "3 days ago",
    alertStatus: "watching"
  },
  {
    id: "4",
    name: "Vikram Nair",
    company: "LogiSense",
    website: "logisense.io",
    sector: "B2B SaaS",
    stage: "building",
    launchDate: "Next month",
    launchDeadline: "2025-06-01",
    meetingDate: "2025-04-10",
    daysUntilLaunch: 12,
    launchReadinessScore: 8,
    productStatus: "Beta / early access",
    hasLivePricing: true,
    teamSize: "11 people",
    keyFeatures: ["Supply chain visibility", "Real-time tracking", "Vendor portal"],
    positiveSignals: ["3 enterprise pilots signed", "Pricing page live", "Strong engineering team"],
    redFlags: ["Long sales cycle", "Dependency on single large client"],
    oneLinerSummary: "Real-time supply chain intelligence for mid-market Indian manufacturers.",
    notes: "Most impressive demo of Q1. Pilots with Tata subsidiary and 2 others. Hot deal.",
    linkedinGrowth: "+4 hires this month",
    lastScraped: "5 hours ago",
    alertStatus: "imminent"
  },
  {
    id: "5",
    name: "Neha Agarwal",
    company: "GreenLedger",
    website: "greenledger.earth",
    sector: "Climatetech",
    stage: "building",
    launchDate: "Q4 2025",
    launchDeadline: "2025-12-01",
    meetingDate: "2025-04-22",
    daysUntilLaunch: 210,
    launchReadinessScore: 5,
    productStatus: "Waitlist / coming soon",
    hasLivePricing: false,
    teamSize: "6 people",
    keyFeatures: ["Carbon credit tracking", "ESG reporting automation", "Regulatory compliance"],
    positiveSignals: ["YC W25 batch", "Letter of intent from 2 corporates"],
    redFlags: ["Regulatory uncertainty", "Long enterprise sales cycle ahead"],
    oneLinerSummary: "Automated ESG reporting and carbon credit management for Indian SMEs.",
    notes: "YC backed. Space is heating up. Watching the regulatory landscape.",
    linkedinGrowth: "+2 hires this month",
    lastScraped: "12 hours ago",
    alertStatus: "watching"
  },
  {
    id: "6",
    name: "Arjun Kapoor",
    company: "DeepRoute",
    website: "deeproute.tech",
    sector: "Deep Tech",
    stage: "idea",
    launchDate: "2 years away",
    launchDeadline: "2027-01-01",
    meetingDate: "2025-03-05",
    daysUntilLaunch: 600,
    launchReadinessScore: 1,
    productStatus: "Idea / no product",
    hasLivePricing: false,
    teamSize: "4 people",
    keyFeatures: ["Autonomous last-mile delivery", "Computer vision navigation", "Fleet management"],
    positiveSignals: ["IIT Delhi research background", "DRDO grant received"],
    redFlags: ["Very long timeline", "Regulatory approvals needed", "Hardware dependency"],
    oneLinerSummary: "Autonomous delivery robots for dense urban environments in India.",
    notes: "Technically brilliant team. Too early for our fund. Revisit in 18 months.",
    linkedinGrowth: "No change",
    lastScraped: "1 week ago",
    alertStatus: "watching"
  }
];

export const getFounderById = (id: string): Founder | undefined => FOUNDERS.find((founder) => founder.id === id);

export const getAverageReadiness = (): number =>
  Number((FOUNDERS.reduce((acc, founder) => acc + founder.launchReadinessScore, 0) / FOUNDERS.length).toFixed(1));

export const getLaunchingWithinDays = (days: number): Founder[] =>
  FOUNDERS.filter((founder) => founder.daysUntilLaunch !== null && founder.daysUntilLaunch <= days);

export const getLaunchedFounders = (): Founder[] => FOUNDERS.filter((founder) => founder.stage === "launched");

export const getSectorCounts = (): { sector: string; count: number }[] => {
  const sectorMap = new Map<string, number>();
  FOUNDERS.forEach((founder) => {
    sectorMap.set(founder.sector, (sectorMap.get(founder.sector) ?? 0) + 1);
  });
  return Array.from(sectorMap.entries()).map(([sector, count]) => ({ sector, count }));
};

export const getTimelineData = (): { month: string; count: number }[] => {
  const buckets = [
    { month: "May", count: 0 },
    { month: "Jun", count: 0 },
    { month: "Jul", count: 0 },
    { month: "Aug", count: 0 },
    { month: "Sep", count: 0 },
    { month: "Oct+", count: 0 }
  ];

  FOUNDERS.forEach((founder) => {
    if (founder.daysUntilLaunch === null) return;
    if (founder.daysUntilLaunch <= 31) buckets[1].count += 1;
    else if (founder.daysUntilLaunch <= 62) buckets[2].count += 1;
    else if (founder.daysUntilLaunch <= 93) buckets[3].count += 1;
    else if (founder.daysUntilLaunch <= 124) buckets[4].count += 1;
    else buckets[5].count += 1;
  });

  return buckets;
};

export const getHistoryEntries = (id: string): { date: string; summary: string; scoreChange: string }[] => {
  const historyMap: Record<string, { date: string; summary: string; scoreChange: string }[]> = {
    "1": [
      { date: "2025-02-20", summary: "Clinical pilot conversations initiated in Pune.", scoreChange: "Score: 4 → 5 ↑" },
      { date: "2025-03-18", summary: "EHR integration MVP demoed to two clinics.", scoreChange: "Score: 5 → 6 ↑" },
      { date: "2025-04-30", summary: "Partnership with Apollo Hospital announced.", scoreChange: "Score: 6 → 6 →" }
    ],
    "2": [
      { date: "2025-01-15", summary: "Pricing and onboarding flow launched publicly.", scoreChange: "Score: 7 → 8 ↑" },
      { date: "2025-02-27", summary: "Reached 10k active users in 60 days.", scoreChange: "Score: 8 → 9 ↑" },
      { date: "2025-04-09", summary: "Exploring expansion in Tier 3 geographies.", scoreChange: "Score: 9 → 9 →" }
    ],
    "3": [
      { date: "2025-02-11", summary: "Initial landing page and waitlist published.", scoreChange: "Score: 1 → 2 ↑" },
      { date: "2025-03-25", summary: "Mentorship calls with exam coaching operators.", scoreChange: "Score: 2 → 2 →" },
      { date: "2025-04-26", summary: "Hiring search started for technical co-founder.", scoreChange: "Score: 2 → 2 →" }
    ],
    "4": [
      { date: "2025-01-30", summary: "Vendor portal alpha released to pilot partner.", scoreChange: "Score: 6 → 7 ↑" },
      { date: "2025-03-12", summary: "Signed 3 enterprise pilot contracts.", scoreChange: "Score: 7 → 8 ↑" },
      { date: "2025-04-22", summary: "Pricing page and onboarding docs published.", scoreChange: "Score: 8 → 8 →" }
    ],
    "5": [
      { date: "2025-02-09", summary: "Accepted into YC W25 and roadmap revised.", scoreChange: "Score: 4 → 5 ↑" },
      { date: "2025-03-19", summary: "LOIs received from two manufacturing firms.", scoreChange: "Score: 5 → 5 →" },
      { date: "2025-04-29", summary: "Compliance engine architecture finalized.", scoreChange: "Score: 5 → 5 →" }
    ],
    "6": [
      { date: "2025-01-20", summary: "Received DRDO grant for autonomy research.", scoreChange: "Score: 1 → 1 →" },
      { date: "2025-03-03", summary: "Computer vision simulation benchmarks improved.", scoreChange: "Score: 1 → 1 →" },
      { date: "2025-04-14", summary: "Regulatory advisory meeting scheduled.", scoreChange: "Score: 1 → 1 →" }
    ]
  };

  return historyMap[id] ?? [];
};
