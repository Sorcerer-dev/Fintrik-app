"use client";

import { Bell, Search, User } from "lucide-react";

export default function TopBar() {
  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-8 py-4"
      style={{
        background: "rgba(10, 14, 26, 0.8)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      {/* Welcome */}
      <div>
        <h2
          className="text-lg font-semibold"
          style={{ color: "#f1f5f9" }}
        >
          Welcome back, <span className="gradient-text">Athar</span> 👋
        </h2>
        <p className="text-sm" style={{ color: "#64748b" }}>
          Here&apos;s your financial overview for today
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{
            background: "rgba(26, 31, 53, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          <Search size={16} style={{ color: "#64748b" }} />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent text-sm outline-none w-48"
            style={{ color: "#94a3b8" }}
          />
        </div>

        {/* Notifications */}
        <button
          className="relative p-2.5 rounded-xl transition-all duration-200 cursor-pointer"
          style={{
            background: "rgba(26, 31, 53, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          <Bell size={18} style={{ color: "#94a3b8" }} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "#f43f5e" }}
          />
        </button>

        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
        >
          <User size={18} className="text-white" />
        </div>
      </div>
    </header>
  );
}
