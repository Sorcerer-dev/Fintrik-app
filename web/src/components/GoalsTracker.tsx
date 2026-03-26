"use client";

import { useState } from "react";
import { Target, Plus, Check, Trash2 } from "lucide-react";
import { Goal, goals as initialGoals, formatCurrency } from "@/data/mockData";
import AddGoalModal from "./AddGoalModal";

export default function GoalsTracker() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [modalOpen, setModalOpen] = useState(false);

  const addGoal = (name: string, target: number) => {
    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      goal_name: name,
      target_amount: target,
      current_amount: 0,
      status: "active",
      emoji: "🎯",
      color: "#6366f1",
    };
    setGoals((prev) => [...prev, newGoal]);
  };

  const removeGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <>
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div
              className="p-2 rounded-lg"
              style={{ background: "rgba(16, 185, 129, 0.15)" }}
            >
              <Target size={18} style={{ color: "#34d399" }} />
            </div>
            <h3 className="text-sm font-medium" style={{ color: "#94a3b8" }}>
              Goals
            </h3>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
            }}
          >
            <Plus size={14} />
            Add Goal
          </button>
        </div>

        <div className="space-y-4 stagger-children">
          {goals.map((goal) => {
            const pct = Math.min(
              (goal.current_amount / goal.target_amount) * 100,
              100
            );
            const isComplete = goal.status === "completed";
            return (
              <div
                key={goal.id}
                className="p-3 rounded-xl group transition-all duration-200"
                style={{
                  background: "rgba(26, 31, 53, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.04)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{goal.emoji}</span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "#f1f5f9" }}
                    >
                      {goal.goal_name}
                    </span>
                    {isComplete && (
                      <span
                        className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full"
                        style={{
                          background: "rgba(16, 185, 129, 0.15)",
                          color: "#34d399",
                        }}
                      >
                        <Check size={10} />
                        Done
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => removeGoal(goal.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded cursor-pointer"
                    style={{ color: "#64748b" }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Progress bar */}
                <div
                  className="w-full h-2 rounded-full mb-2 overflow-hidden"
                  style={{ background: "rgba(255, 255, 255, 0.06)" }}
                >
                  <div
                    className="h-full rounded-full animate-fill"
                    style={{
                      width: `${pct}%`,
                      background: isComplete
                        ? "linear-gradient(90deg, #10b981, #06b6d4)"
                        : `linear-gradient(90deg, ${goal.color}, ${goal.color}aa)`,
                      boxShadow: `0 0 8px ${goal.color}40`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#64748b" }}>
                    {formatCurrency(goal.current_amount)} /{" "}
                    {formatCurrency(goal.target_amount)}
                  </span>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: goal.color }}
                  >
                    {pct.toFixed(0)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AddGoalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addGoal}
      />
    </>
  );
}
