"use client";

import { Sparkles, AlertTriangle, Lightbulb, Trophy } from "lucide-react";
import { aiInsights } from "@/data/mockData";

const iconMap = {
  warning: <AlertTriangle size={16} style={{ color: "#fbbf24" }} />,
  tip: <Lightbulb size={16} style={{ color: "#06b6d4" }} />,
  achievement: <Trophy size={16} style={{ color: "#34d399" }} />,
};

const bgMap = {
  warning: "rgba(245, 158, 11, 0.08)",
  tip: "rgba(6, 182, 212, 0.08)",
  achievement: "rgba(16, 185, 129, 0.08)",
};

const borderMap = {
  warning: "rgba(245, 158, 11, 0.15)",
  tip: "rgba(6, 182, 212, 0.15)",
  achievement: "rgba(16, 185, 129, 0.15)",
};

export default function AIInsightsPanel() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <div
          className="p-2 rounded-lg"
          style={{ background: "rgba(139, 92, 246, 0.15)" }}
        >
          <Sparkles size={18} style={{ color: "#a78bfa" }} />
        </div>
        <h3 className="text-sm font-medium" style={{ color: "#94a3b8" }}>
          AI Insights
        </h3>
        <span
          className="ml-auto text-[10px] px-2 py-0.5 rounded-full"
          style={{
            background: "rgba(139, 92, 246, 0.15)",
            color: "#a78bfa",
          }}
        >
          Powered by Gemini
        </span>
      </div>

      <div className="space-y-3 stagger-children">
        {aiInsights.map((insight) => (
          <div
            key={insight.id}
            className="flex gap-3 p-3 rounded-xl transition-all duration-200"
            style={{
              background: bgMap[insight.type],
              border: `1px solid ${borderMap[insight.type]}`,
            }}
          >
            <div className="flex-shrink-0 mt-0.5">
              {iconMap[insight.type]}
            </div>
            <div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#e2e8f0" }}
              >
                {insight.message}
              </p>
              <p className="text-[10px] mt-2" style={{ color: "#475569" }}>
                {new Date(insight.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
