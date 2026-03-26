"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { accounts, formatCurrency } from "@/data/mockData";
import { User, Bell, Shield, Smartphone, Palette, ChevronRight } from "lucide-react";

const settingsSections = [
  {
    title: "Profile",
    icon: <User size={18} />,
    color: "#6366f1",
    items: ["Edit Name & Email", "Change Password", "Profile Picture"],
  },
  {
    title: "Notifications",
    icon: <Bell size={18} />,
    color: "#f59e0b",
    items: ["Spending Alerts", "Goal Milestones", "Weekly Summary"],
  },
  {
    title: "Security",
    icon: <Shield size={18} />,
    color: "#10b981",
    items: ["Two-Factor Auth", "Biometric Lock", "Session Management"],
  },
  {
    title: "Connected Accounts",
    icon: <Smartphone size={18} />,
    color: "#8b5cf6",
    items: accounts.map((a) => `${a.account_name} ···${a.last_4}`),
  },
  {
    title: "Appearance",
    icon: <Palette size={18} />,
    color: "#ec4899",
    items: ["Theme (Dark)", "Currency (INR ₹)", "Language (English)"],
  },
];

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[240px]">
        <TopBar />
        <main className="p-8 bg-dots">
          <div className="mb-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>Settings</h2>
            <p className="text-sm mt-1" style={{ color: "#64748b" }}>Manage your account, preferences, and connected banks.</p>
          </div>

          {/* Profile Banner */}
          <div className="rounded-2xl p-6 mb-6 flex items-center gap-5"
            style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.06))", border: "1px solid rgba(99,102,241,0.2)" }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
              👤
            </div>
            <div>
              <p className="text-lg font-bold" style={{ color: "#f1f5f9" }}>Athar</p>
              <p className="text-sm" style={{ color: "#94a3b8" }}>athar@fintrik.app</p>
              <p className="text-xs mt-1 px-2 py-0.5 rounded-full inline-block"
                style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc" }}>Pro Plan</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs mb-1" style={{ color: "#64748b" }}>Net Worth</p>
              <p className="text-xl font-bold gradient-text">
                {formatCurrency(accounts.reduce((s, a) => s + a.current_balance, 0))}
              </p>
            </div>
          </div>

          {/* Settings Sections */}
          <div className="space-y-4">
            {settingsSections.map((section) => (
              <div key={section.title} className="rounded-2xl overflow-hidden"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-3 px-5 py-3.5"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ color: section.color }}>{section.icon}</span>
                  <span className="text-sm font-semibold" style={{ color: "#c7d2fe" }}>{section.title}</span>
                </div>
                <ul>
                  {section.items.map((item, i) => (
                    <li key={i}>
                      <button className="w-full flex items-center justify-between px-5 py-3 text-sm text-left transition-all duration-150 hover:bg-white/5"
                        style={{ color: "#cbd5e1", borderBottom: i < section.items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                        {item}
                        <ChevronRight size={14} style={{ color: "#64748b" }} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-xs mt-8" style={{ color: "#334155" }}>Fintrik v1.0.0 · Phase 1 Mockup</p>
        </main>
      </div>
    </div>
  );
}
