"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import AnalyzeSpendButton from "@/components/AnalyzeSpendButton";
import { aiInsights } from "@/data/mockData";
import { Sparkles, MessageSquare, Bot } from "lucide-react";

const categories = [
  { label: "Spending Alerts", count: 2, color: "#f43f5e", bg: "rgba(244,63,94,0.1)" },
  { label: "Savings Tips", count: 3, color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  { label: "Goal Milestones", count: 1, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
];

export default function CoachPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px]">
        <TopBar />
        <main className="p-8 bg-dots">

          {/* Header */}
          <div className="flex items-start justify-between mb-8 animate-fade-in-up">
            <div>
              <h2 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>AI Coach</h2>
              <p className="text-sm mt-1" style={{ color: "#64748b" }}>
                Personalised nudges powered by{" "}
                <span className="font-semibold" style={{ color: "#a5b4fc" }}>Gemini 3 Flash</span>.
              </p>
            </div>
            <AnalyzeSpendButton />
          </div>

          {/* Category Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {categories.map((c) => (
              <div key={c.label} className="rounded-2xl p-4 flex items-center gap-3"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: c.bg }}>
                  <Sparkles size={18} style={{ color: c.color }} />
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ color: "#f1f5f9" }}>{c.count}</p>
                  <p className="text-xs" style={{ color: "#64748b" }}>{c.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Insights Panel */}
          <AIInsightsPanel />

          {/* Chat Preview (Phase 2 teaser) */}
          <div className="mt-6 rounded-2xl p-6"
            style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.04))", border: "1px solid rgba(99,102,241,0.15)" }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: "#c7d2fe" }}>Fintrik Chat — Coming Phase 2</p>
                <p className="text-xs" style={{ color: "#64748b" }}>Ask anything about your finances</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { q: "Why did my spending spike this week?" },
                { q: "How long until I hit my Emergency Fund goal?" },
                { q: "Which subscriptions can I cut?" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 px-3 rounded-xl cursor-not-allowed opacity-60"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <MessageSquare size={14} style={{ color: "#6366f1" }} />
                  <span className="text-sm" style={{ color: "#94a3b8" }}>{item.q}</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
