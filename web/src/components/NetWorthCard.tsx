"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Wallet, CreditCard, BarChart3 } from "lucide-react";
import {
  accounts,
  monthlyTrend,
  formatCurrency,
  getNetWorth,
  getTotalAssets,
  getTotalLiabilities,
} from "@/data/mockData";

export default function NetWorthCard() {
  const [animatedValue, setAnimatedValue] = useState(0);
  const netWorth = getNetWorth();
  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();

  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const increment = netWorth / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= netWorth) {
        setAnimatedValue(netWorth);
        clearInterval(timer);
      } else {
        setAnimatedValue(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [netWorth]);

  const accountIcons: Record<string, React.ReactNode> = {
    savings: <Wallet size={16} />,
    credit_card: <CreditCard size={16} />,
    investment: <BarChart3 size={16} />,
    wallet: <Wallet size={16} />,
  };

  return (
    <div className="glass-card p-6 col-span-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className="p-2 rounded-lg"
            style={{ background: "rgba(99, 102, 241, 0.15)" }}
          >
            <TrendingUp size={18} style={{ color: "#818cf8" }} />
          </div>
          <h3 className="text-sm font-medium" style={{ color: "#94a3b8" }}>
            Net Worth
          </h3>
        </div>
        <span
          className="text-xs px-2.5 py-1 rounded-full font-medium"
          style={{
            background: "rgba(16, 185, 129, 0.15)",
            color: "#34d399",
          }}
        >
          +8.2% this month
        </span>
      </div>

      {/* Big number */}
      <div className="mb-1 animate-count">
        <span
          className="text-4xl font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #f1f5f9, #94a3b8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {formatCurrency(animatedValue)}
        </span>
      </div>

      {/* Assets vs Liabilities */}
      <div className="flex gap-6 mb-6">
        <div>
          <span className="text-xs" style={{ color: "#64748b" }}>
            Assets
          </span>
          <p className="text-sm font-semibold" style={{ color: "#34d399" }}>
            {formatCurrency(totalAssets)}
          </p>
        </div>
        <div>
          <span className="text-xs" style={{ color: "#64748b" }}>
            Liabilities
          </span>
          <p className="text-sm font-semibold" style={{ color: "#f87171" }}>
            {formatCurrency(totalLiabilities)}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-40 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyTrend}>
            <defs>
              <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: "#1a1f35",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "12px",
                color: "#f1f5f9",
              }}
              formatter={(value) => [formatCurrency(Number(value)), "Net Worth"]}
            />
            <Area
              type="monotone"
              dataKey="netWorth"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#netWorthGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#6366f1", stroke: "#1a1f35", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Account badges */}
      <div className="mt-4 flex flex-wrap gap-2">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
            style={{
              background: "rgba(26, 31, 53, 0.8)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              color: acc.current_balance >= 0 ? "#94a3b8" : "#f87171",
            }}
          >
            {accountIcons[acc.type]}
            <span className="font-medium">{acc.account_name}</span>
            <span
              className="font-semibold"
              style={{
                color: acc.current_balance >= 0 ? "#34d399" : "#f87171",
              }}
            >
              {acc.current_balance < 0 ? "-" : ""}
              {formatCurrency(acc.current_balance)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
