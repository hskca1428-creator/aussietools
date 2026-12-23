import { cashFlowSources } from "@/data/australia/cash-flow";
import { moneySplitSources } from "@/data/australia/money-split";
import { fifoSources } from "@/data/australia/fifo";
import { flooringSources } from "@/data/australia/flooring";
import { rentingSources } from "@/data/australia/renting";
import { caravanSources } from "@/data/australia/caravan";
import { energySources } from "@/data/australia/energy";
import { employmentSources } from "@/data/australia/employment";
import { australianBusinessData } from "@/data/australia/business";
export const categories = [
  {
    slug: "money",
    title: "Money",
    icon: "wallet",
    description: "Budgets, bills and everyday costs.",
    color: "gold",
  },
  {
    slug: "work",
    title: "Work",
    icon: "briefcase",
    description: "Pay, employment and your next move.",
    color: "blue",
  },
  {
    slug: "business",
    title: "Business & Tradies",
    icon: "hammer",
    description: "Better quotes. Healthier businesses.",
    color: "green",
  },
  {
    slug: "home",
    title: "Home",
    icon: "house",
    description: "Energy, renovations and household life.",
    color: "orange",
  },
  {
    slug: "cars-travel",
    title: "Cars & Travel",
    icon: "car",
    description: "The real cost of getting there.",
    color: "blue",
  },
  {
    slug: "caravan-camping",
    title: "Caravan & Camping",
    icon: "tent",
    description: "Plan your load and your next adventure.",
    color: "green",
  },
] as const;
export type CategorySlug = (typeof categories)[number]["slug"];
export type Tool = {
  slug: string;
  title: string;
  shortTitle: string;
  question: string;
  description: string;
  category: CategorySlug;
  icon: string;
  status: "live" | "planned";
  featured: boolean;
  keywords: string[];
  relatedTools: string[];
  lastUpdated: string;
  sources: readonly { title: string; url: string; note: string }[];
};
export const tools: Tool[] = [
  {
    slug: "trade-toolkit",
    title: "Trade Business Toolkit",
    shortTitle: "Trade toolkit",
    question: "Ready to price, quote and get paid?",
    description:
      "Check job profit, build quotes and invoices, define your scope and draft client emails.",
    category: "business",
    icon: "hammer",
    status: "live",
    featured: true,
    keywords: [
      "quote",
      "invoice",
      "scope",
      "email",
      "gst",
      "hourly",
      "markup",
      "tradie",
    ],
    relatedTools: ["job-profit-calculator"],
    lastUpdated: "2026-10-08",
    sources: australianBusinessData.sources,
  },
  {
    slug: "job-profit-calculator",
    title: "Tradie Job Profit Calculator",
    shortTitle: "Job profit",
    question: "Is this job actually profitable?",
    description:
      "See your real job cost, profit margin and what you should quote.",
    category: "business",
    icon: "hammer",
    status: "live",
    featured: true,
    keywords: ["tradie", "quote", "margin", "profit", "pricing"],
    relatedTools: ["employee-true-cost"],
    // Calculator and tool page revised 8 October 2026. Source check date stays on australianBusinessData.checkedOn.
    lastUpdated: "2026-10-08",
    sources: australianBusinessData.sources,
  },
  {
    slug: "job-comparison",
    title: "Should I Take This Job?",
    shortTitle: "Job comparison",
    question: "Is that new job really worth it?",
    description: "Compare pay, commuting costs and the time you get back.",
    category: "work",
    icon: "briefcase",
    status: "live",
    featured: true,
    keywords: ["salary", "career", "commute"],
    relatedTools: ["fifo-comparison"],
    lastUpdated: "2026-11-15",
    sources: [],
  },
  {
    slug: "employee-true-cost",
    title: "Employee True Cost",
    shortTitle: "Employee cost",
    question: "What does an employee really cost?",
    description:
      "Look beyond salary to the full cost of another pair of hands.",
    category: "business",
    icon: "users",
    status: "live",
    featured: true,
    keywords: ["super", "staff", "salary"],
    relatedTools: ["job-profit-calculator"],
    lastUpdated: "2026-11-20",
    sources: employmentSources,
  },
  {
    slug: "fifo-comparison",
    title: "FIFO Job Comparator",
    shortTitle: "FIFO comparison",
    question: "Which FIFO roster works for you?",
    description: "Compare income with hours worked and days away from home.",
    category: "work",
    icon: "briefcase",
    status: "live",
    featured: true,
    keywords: ["fifo", "roster", "mining"],
    relatedTools: ["job-comparison"],
    lastUpdated: "2026-12-05",
    sources: fifoSources,
  },
  {
    slug: "energy-detective",
    title: "Household Energy Detective",
    shortTitle: "Energy detective",
    question: "Where is your power bill going?",
    description: "Find the biggest electricity costs hiding around your home.",
    category: "home",
    icon: "zap",
    status: "live",
    featured: true,
    keywords: ["electricity", "power", "appliance"],
    relatedTools: ["rent-affordability"],
    lastUpdated: "2026-11-21",
    sources: energySources,
  },
  {
    slug: "rent-affordability",
    title: "Can I Afford This Rent?",
    shortTitle: "Rent affordability",
    question: "Can you comfortably afford this rent?",
    description: "Check what is left after essentials and your savings goal.",
    category: "money",
    icon: "wallet",
    status: "live",
    featured: true,
    keywords: ["rent", "budget", "income"],
    relatedTools: ["energy-detective"],
    lastUpdated: "2026-12-02",
    sources: rentingSources,
  },
  {
    slug: "road-trip-cost",
    title: "Road Trip True Cost",
    shortTitle: "Road trip cost",
    question: "What will this road trip really cost?",
    description: "Add up fuel, accommodation, food and everything in between.",
    category: "cars-travel",
    icon: "car",
    status: "live",
    featured: false,
    keywords: ["fuel", "holiday", "travel"],
    relatedTools: ["caravan-load"],
    lastUpdated: "2026-11-25",
    sources: [],
  },
  {
    slug: "caravan-load",
    title: "Caravan Load Planner",
    shortTitle: "Caravan load",
    question: "Can your caravan carry all that?",
    description: "Plan your packing and see how much payload remains.",
    category: "caravan-camping",
    icon: "tent",
    status: "live",
    featured: true,
    keywords: ["payload", "weight", "towing"],
    relatedTools: ["road-trip-cost"],
    lastUpdated: "2026-11-22",
    sources: caravanSources,
  },
  {
    slug: "renovation-materials",
    title: "Flooring Materials Calculator",
    shortTitle: "Renovation materials",
    question: "How much flooring should you buy?",
    description:
      "Work out materials, waste and costs before you hit the shops.",
    category: "home",
    icon: "ruler",
    status: "live",
    featured: true,
    keywords: ["flooring", "packs", "renovation"],
    relatedTools: ["job-profit-calculator"],
    lastUpdated: "2026-12-03",
    sources: flooringSources,
  },
  {
    slug: "sole-trader-split",
    title: "Sole Trader Money Splitter",
    shortTitle: "Money splitter",
    question: "How much of that payment is yours?",
    description: "Set aside reserves for GST, tax, super and expenses.",
    category: "money",
    icon: "wallet",
    status: "live",
    featured: true,
    keywords: ["tax", "gst", "sole trader"],
    relatedTools: ["job-profit-calculator"],
    lastUpdated: "2026-12-07",
    sources: moneySplitSources,
  },
  {
    slug: "cash-flow-planner",
    title: "Small Business Cash Flow Planner",
    shortTitle: "Cash flow planner",
    question: "Will your cash cover the next 13 weeks?",
    description: "Forecast receipts, payments and cash gaps—and test what happens when customers pay late.",
    category: "business",
    icon: "wallet",
    status: "live",
    featured: true,
    keywords: ["cash flow", "forecast", "13 week", "invoices", "late payment", "business budget"],
    relatedTools: ["sole-trader-split", "job-profit-calculator", "employee-true-cost"],
    lastUpdated: "2026-12-23",
    sources: cashFlowSources,
  },
];
export const toolPath = (tool: Tool) => `/${tool.category}/${tool.slug}`;
