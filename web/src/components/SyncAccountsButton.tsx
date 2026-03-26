"use client";

import { useState, useEffect } from "react";
import { Smartphone, Check, Wifi } from "lucide-react";

export default function SyncAccountsButton() {
  const [syncing, setSyncing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!syncing) return;
    setDone(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncing(false);
          setDone(true);
          return 100;
        }
        return prev + Math.random() * 12 + 3;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [syncing]);

  const handleClick = () => {
    if (syncing) return;
    setDone(false);
    setSyncing(true);
  };

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={syncing}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer"
        style={{
          background: done
            ? "rgba(16, 185, 129, 0.15)"
            : syncing
            ? "rgba(6, 182, 212, 0.15)"
            : "rgba(26, 31, 53, 0.8)",
          color: done ? "#34d399" : syncing ? "#67e8f9" : "#94a3b8",
          border: `1px solid ${
            done
              ? "rgba(16, 185, 129, 0.3)"
              : syncing
              ? "rgba(6, 182, 212, 0.3)"
              : "rgba(255, 255, 255, 0.08)"
          }`,
        }}
      >
        {done ? (
          <Check size={16} />
        ) : syncing ? (
          <Wifi size={16} className="animate-pulse" />
        ) : (
          <Smartphone size={16} />
        )}
        {done
          ? "Synced!"
          : syncing
          ? "Scanning SMS..."
          : "Sync Accounts"}
      </button>

      {(syncing || done) && (
        <div className="mt-3 animate-fade-in-up">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs" style={{ color: "#64748b" }}>
              {syncing
                ? "Reading bank SMS messages..."
                : "All accounts synced"}
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: done ? "#34d399" : "#67e8f9" }}
            >
              {Math.min(Math.round(progress), 100)}%
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "rgba(255, 255, 255, 0.06)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-200 ease-out"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: done
                  ? "linear-gradient(90deg, #10b981, #06b6d4)"
                  : "linear-gradient(90deg, #06b6d4, #6366f1)",
                boxShadow: `0 0 10px ${done ? "#10b98140" : "#06b6d440"}`,
              }}
            />
          </div>
          {done && (
            <p
              className="text-xs mt-2 animate-fade-in-up"
              style={{ color: "#64748b" }}
            >
              Found 12 new transactions across 3 accounts
            </p>
          )}
        </div>
      )}
    </div>
  );
}
