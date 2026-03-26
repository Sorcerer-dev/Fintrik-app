"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { accounts, formatCurrency } from "@/data/mockData";
import { TrendingUp, BarChart2, PieChart } from "lucide-react";

const investmentAccounts = accounts.filter((a) => a.type === "investment");

export default function InvestmentsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px]">
        <TopBar />
        <main className="p-8 bg-dots">
          <div className="mb-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>Investments</h2>
            <p className="text-sm mt-1" style={{ color: "#64748b" }}>Overview of your portfolio performance.</p>
          </div>

          {/* Portfolio Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {investmentAccounts.map((acc) => (
              <div key={acc.id} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: acc.bank_color + "22" }}>
                    <TrendingUp size={16} style={{ color: acc.bank_color }} />
                  </div>
                  <span className="text-sm font-semibold" style={{ color: "#c7d2fe" }}>{acc.account_name}</span>
                </div>
                <p className="text-2xl font-bold mb-1" style={{ color: "#f1f5f9" }}>{formatCurrency(acc.current_balance)}</p>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>+12.4% YTD</span>
              </div>
            ))}

            {/* Placeholder cards */}
            <ComingSoonCard icon={<BarChart2 size={20} />} label="Stock Holdings" />
            <ComingSoonCard icon={<PieChart size={20} />} label="Mutual Funds" />
            <ComingSoonCard icon={<TrendingUp size={20} />} label="SIP Tracker" />
          </div>

          {/* Coming Soon Banner */}
          <div className="rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.06))", border: "1px solid rgba(99,102,241,0.2)" }}>
            <p className="text-4xl mb-3">📈</p>
            <h3 className="text-lg font-bold mb-2" style={{ color: "#a5b4fc" }}>Full Portfolio Dashboard — Coming in Phase 2</h3>
            <p className="text-sm" style={{ color: "#64748b" }}>
              Live NSE/BSE data, SIP returns, XIRR calculator, and Zerodha integration will be wired up in Phase 2.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function ComingSoonCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="rounded-2xl p-5 flex flex-col items-center justify-center gap-2 min-h-[120px]"
      style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.08)" }}>
      <span style={{ color: "#334155" }}>{icon}</span>
      <p className="text-sm" style={{ color: "#475569" }}>{label}</p>
      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(99,102,241,0.08)", color: "#6366f1" }}>Phase 2</span>
    </div>
  );
}
