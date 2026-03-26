"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import TransactionList from "@/components/TransactionList";
import BurnRateGauge from "@/components/BurnRateGauge";

export default function TransactionsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px]">
        <TopBar />
        <main className="p-8 bg-dots">
          <div className="mb-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>Transactions</h2>
            <p className="text-sm mt-1" style={{ color: "#64748b" }}>All your debits, credits, and internal transfers.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TransactionList />
            </div>
            <div>
              <BurnRateGauge />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
