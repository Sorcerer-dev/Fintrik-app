"use client";

import { Gauge } from "lucide-react";
import { monthlyBudget, currentSpend, formatCurrency } from "@/data/mockData";

export default function BurnRateGauge() {
  const percentage = Math.min((currentSpend / monthlyBudget) * 100, 100);
  const rotation = -90 + (percentage / 100) * 180;

  // Color based on percentage
  const getColor = () => {
    if (percentage < 50) return "#10b981";
    if (percentage < 75) return "#f59e0b";
    return "#f43f5e";
  };

  const getLabel = () => {
    if (percentage < 50) return "On Track";
    if (percentage < 75) return "Watch Out";
    return "Over Budget!";
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div
          className="p-2 rounded-lg"
          style={{ background: "rgba(245, 158, 11, 0.15)" }}
        >
          <Gauge size={18} style={{ color: "#fbbf24" }} />
        </div>
        <h3 className="text-sm font-medium" style={{ color: "#94a3b8" }}>
          Monthly Burn Rate
        </h3>
      </div>

      {/* SVG Gauge */}
      <div className="flex justify-center my-4">
        <svg
          width="200"
          height="120"
          viewBox="0 0 200 120"
          className="animate-fade-in-up"
        >
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Colored arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={getColor()}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(percentage / 100) * 251.2} 251.2`}
            style={{
              filter: `drop-shadow(0 0 6px ${getColor()}50)`,
              transition: "stroke-dasharray 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
          {/* Needle */}
          <g
            style={{
              transform: `rotate(${rotation}deg)`,
              transformOrigin: "100px 100px",
              transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="35"
              stroke={getColor()}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              cx="100"
              cy="100"
              r="6"
              fill="#1a1f35"
              stroke={getColor()}
              strokeWidth="2"
            />
          </g>
          {/* Labels */}
          <text x="18" y="118" fill="#64748b" fontSize="10">
            ₹0
          </text>
          <text x="148" y="118" fill="#64748b" fontSize="10">
            {formatCurrency(monthlyBudget)}
          </text>
        </svg>
      </div>

      {/* Stats */}
      <div className="text-center">
        <p className="text-2xl font-bold" style={{ color: getColor() }}>
          {percentage.toFixed(0)}%
        </p>
        <p className="text-xs font-medium mt-1" style={{ color: getColor() }}>
          {getLabel()}
        </p>
        <div
          className="flex items-center justify-center gap-4 mt-3 pt-3"
          style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}
        >
          <div>
            <p className="text-xs" style={{ color: "#64748b" }}>
              Spent
            </p>
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              {formatCurrency(currentSpend)}
            </p>
          </div>
          <div
            className="w-px h-8"
            style={{ background: "rgba(255, 255, 255, 0.06)" }}
          />
          <div>
            <p className="text-xs" style={{ color: "#64748b" }}>
              Remaining
            </p>
            <p className="text-sm font-semibold" style={{ color: "#34d399" }}>
              {formatCurrency(monthlyBudget - currentSpend)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
