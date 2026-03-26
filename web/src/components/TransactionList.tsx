"use client";

import { transactions, formatCurrency, getAccountName } from "@/data/mockData";
import { ArrowDownLeft, ArrowUpRight, RefreshCw } from "lucide-react";

export default function TransactionList() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-medium" style={{ color: "#94a3b8" }}>
          Recent Transactions
        </h3>
        <button
          className="text-xs px-3 py-1 rounded-lg transition-colors cursor-pointer"
          style={{
            color: "#818cf8",
            background: "rgba(99, 102, 241, 0.1)",
          }}
        >
          View All
        </button>
      </div>

      <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
        {transactions.slice(0, 10).map((txn) => (
          <div
            key={txn.id}
            className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200"
            style={{
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(26, 31, 53, 0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{
                background: txn.is_transfer
                  ? "rgba(139, 92, 246, 0.12)"
                  : txn.type === "credit"
                  ? "rgba(16, 185, 129, 0.12)"
                  : "rgba(244, 63, 94, 0.08)",
              }}
            >
              {txn.icon}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p
                  className="text-sm font-medium truncate"
                  style={{ color: "#f1f5f9" }}
                >
                  {txn.merchant}
                </p>
                {txn.is_transfer && (
                  <span
                    className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0"
                    style={{
                      background: "rgba(139, 92, 246, 0.15)",
                      color: "#a78bfa",
                    }}
                  >
                    <RefreshCw size={8} />
                    Transfer
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs" style={{ color: "#64748b" }}>
                  {txn.category}
                </span>
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ background: "#334155" }}
                />
                <span className="text-xs" style={{ color: "#64748b" }}>
                  {getAccountName(txn.account_id)}
                </span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right flex-shrink-0">
              <div className="flex items-center gap-1">
                {txn.type === "credit" ? (
                  <ArrowDownLeft size={14} style={{ color: "#34d399" }} />
                ) : (
                  <ArrowUpRight size={14} style={{ color: "#f87171" }} />
                )}
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: txn.type === "credit" ? "#34d399" : "#f87171",
                  }}
                >
                  {txn.type === "debit" ? "-" : "+"}
                  {formatCurrency(txn.amount)}
                </span>
              </div>
              <span className="text-[10px]" style={{ color: "#475569" }}>
                {new Date(txn.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
