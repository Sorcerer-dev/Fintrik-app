"use client";

import { useState } from "react";
import { Brain, Loader2 } from "lucide-react";

const mockInsights = [
  "🔍 You spent 42% more on food delivery this month compared to last. Switching to 2 home-cooked meals per week could save ₹3,200/month.",
  "📊 Your SBI Credit Card utilization is at 67%. Keeping it below 30% improves your credit score. Consider paying ₹15,000 extra this cycle.",
  "💡 You have ₹3,200 idle in Paytm Wallet. Moving it to Zerodha could earn ~8% annual returns.",
  "🏷️ Detected 4 subscription services totaling ₹1,847/month. Netflix usage dropped 60% — consider pausing it.",
];

export default function AnalyzeSpendButton() {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);

  const handleClick = () => {
    setLoading(true);
    setInsight(null);
    setTimeout(() => {
      setLoading(false);
      setInsight(mockInsights[Math.floor(Math.random() * mockInsights.length)]);
    }, 2000);
  };

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer"
        style={{
          background: loading
            ? "rgba(99, 102, 241, 0.2)"
            : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          boxShadow: loading
            ? "none"
            : "0 4px 15px rgba(99, 102, 241, 0.3)",
        }}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Brain size={16} />
        )}
        {loading ? "Analyzing..." : "Analyze My Spend"}
      </button>

      {insight && (
        <div
          className="mt-3 p-4 rounded-xl text-sm leading-relaxed animate-fade-in-up"
          style={{
            background: "rgba(99, 102, 241, 0.08)",
            border: "1px solid rgba(99, 102, 241, 0.2)",
            color: "#e2e8f0",
          }}
        >
          {insight}
        </div>
      )}
    </div>
  );
}
