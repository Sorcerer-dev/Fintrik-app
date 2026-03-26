"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import GoalsTracker from "@/components/GoalsTracker";
import { formatCurrency, goals } from "@/data/mockData";
import { Trophy, Target, TrendingUp } from "lucide-react";

export default function GoalsPage() {
  const totalTarget = goals.reduce((s, g) => s + g.target_amount, 0);
  const totalSaved = goals.reduce((s, g) => s + g.current_amount, 0);
  const overallPct = Math.round((totalSaved / totalTarget) * 100);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px]">
        <TopBar />
        <main className="p-8 bg-dots">
          <div className="mb-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>Wealth Goals</h2>
            <p className="text-sm mt-1" style={{ color: "#64748b" }}>Track your savings milestones and stay on course.</p>
          </div>

          {/* Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: "Total Saved", value: formatCurrency(totalSaved), icon: <TrendingUp size={18} />, color: "#10b981" },
              { label: "Total Target", value: formatCurrency(totalTarget), icon: <Target size={18} />, color: "#6366f1" },
              { label: "Overall Progress", value: `${overallPct}%`, icon: <Trophy size={18} />, color: "#f59e0b" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: s.color }}>{s.icon}</span>
                  <span className="text-xs" style={{ color: "#94a3b8" }}>{s.label}</span>
                </div>
                <p className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>{s.value}</p>
              </div>
            ))}
          </div>

          <GoalsTracker />
        </main>
      </div>
    </div>
  );
}
