"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import NetWorthCard from "@/components/NetWorthCard";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import AnalyzeSpendButton from "@/components/AnalyzeSpendButton";
import SyncAccountsButton from "@/components/SyncAccountsButton";
import { formatCurrency, getNetWorth, accounts } from "@/data/mockData";
import { TrendingUp, ArrowUpRight, ArrowLeftRight, Target } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const netWorth = getNetWorth();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px] transition-all duration-300">
        <TopBar />
        <main className="p-8 bg-dots">

          {/* Action Buttons */}
          <div className="flex gap-3 mb-8 animate-fade-in-up">
            <AnalyzeSpendButton />
            <SyncAccountsButton />
          </div>

          {/* Top Row: Net Worth + Quick Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <NetWorthCard />
            </div>

            {/* Quick Stats Column */}
            <div className="flex flex-col gap-4">
              <QuickStatCard
                label="This Month Spent"
                value={formatCurrency(39645)}
                sub="of ₹60,000 budget"
                icon={<TrendingUp size={18} />}
                color="#f59e0b"
                pct={66}
              />
              <QuickStatCard
                label="Monthly Income"
                value={formatCurrency(75000)}
                sub="Credited Mar 24"
                icon={<ArrowUpRight size={18} />}
                color="#10b981"
                pct={100}
              />
            </div>
          </div>

          {/* AI Insights */}
          <AIInsightsPanel />

          {/* Quick Links Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {[
              { label: "View Transactions", href: "/transactions", icon: <ArrowLeftRight size={20} />, desc: "All debits & credits" },
              { label: "My Goals", href: "/goals", icon: <Target size={20} />, desc: `${accounts.length} accounts tracked` },
              { label: "Investments", href: "/investments", icon: <TrendingUp size={20} />, desc: "₹1,56,200 portfolio" },
              { label: "AI Coach", href: "/coach", icon: <span className="text-xl">✨</span>, desc: "3 new nudges" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-4 rounded-2xl flex flex-col gap-2 group transition-all duration-200 hover:scale-[1.02]"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div style={{ color: "#6366f1" }}>{item.icon}</div>
                <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{item.label}</p>
                <p className="text-xs" style={{ color: "#64748b" }}>{item.desc}</p>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <p className="text-xs" style={{ color: "#475569" }}>
              Fintrik v1.0.0 — Phase 1 Mockup •{" "}
              <span className="gradient-text font-medium">Powered by Multi-LLM Agentic AI</span>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function QuickStatCard({
  label, value, sub, icon, color, pct,
}: {
  label: string; value: string; sub: string; icon: React.ReactNode; color: string; pct: number;
}) {
  return (
    <div
      className="rounded-2xl p-5 flex-1"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>{label}</span>
        <span style={{ color }}>{icon}</span>
      </div>
      <p className="text-xl font-bold mb-1" style={{ color: "#f1f5f9" }}>{value}</p>
      <p className="text-xs mb-3" style={{ color: "#64748b" }}>{sub}</p>
      <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-1 rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
