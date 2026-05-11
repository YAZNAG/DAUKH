"use client";

import { FileText, Eye, TrendingUp, MessageSquare, Tag } from "lucide-react";

interface DashboardStatsProps {
  totalArticles: number;
  publishedArticles: number;
  totalMessages: number;
  totalCategories: number;
}

const stats = [
  {
    key: "total",
    label: "Total articles",
    icon: FileText,
    color: "from-primary to-primary/80",
    shadowColor: "shadow-primary/20",
    getValue: (p: DashboardStatsProps) => p.totalArticles,
  },
  {
    key: "published",
    label: "Publiés",
    icon: Eye,
    color: "from-emerald-500 to-emerald-600",
    shadowColor: "shadow-emerald-500/20",
    getValue: (p: DashboardStatsProps) => p.publishedArticles,
  },
  {
    key: "drafts",
    label: "Brouillons",
    icon: TrendingUp,
    color: "from-secondary/70 to-secondary/90",
    shadowColor: "shadow-secondary/10",
    getValue: (p: DashboardStatsProps) =>
      p.totalArticles - p.publishedArticles,
  },
  {
    key: "categories",
    label: "Catégories",
    icon: Tag,
    color: "from-indigo-500 to-indigo-600",
    shadowColor: "shadow-indigo-500/20",
    getValue: (p: DashboardStatsProps) => p.totalCategories,
  },
  {
    key: "messages",
    label: "Messages",
    icon: MessageSquare,
    color: "from-primary/60 to-primary/80",
    shadowColor: "shadow-primary/10",
    getValue: (p: DashboardStatsProps) => p.totalMessages,
  },
];

export default function DashboardStats(props: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const value = stat.getValue(props);
        return (
          <div
            key={stat.key}
            className="bg-white rounded-2xl p-5 border border-gray-200/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.shadowColor} group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon size={20} className="text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)]">
              {value}
            </p>
            <p className="text-xs text-gray-400 mt-1 font-medium uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
