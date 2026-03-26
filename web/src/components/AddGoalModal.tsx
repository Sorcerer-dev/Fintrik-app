"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Target } from "lucide-react";

interface AddGoalModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, target: number) => void;
}

export default function AddGoalModal({ open, onClose, onAdd }: AddGoalModalProps) {
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !target) return;
    onAdd(name.trim(), Number(target));
    setName("");
    setTarget("");
    onClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 100,
            animation: "fade-in-up 0.2s ease-out",
          }}
        />
        <Dialog.Content
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: "420px",
            zIndex: 101,
            background: "#1a1f35",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "20px",
            padding: "28px",
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.5)",
            animation: "fade-in-up 0.3s ease-out",
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div
                className="p-2.5 rounded-xl"
                style={{ background: "rgba(99, 102, 241, 0.15)" }}
              >
                <Target size={20} style={{ color: "#818cf8" }} />
              </div>
              <Dialog.Title
                className="text-lg font-semibold"
                style={{ color: "#f1f5f9" }}
              >
                Add New Goal
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                className="p-1.5 rounded-lg transition-colors cursor-pointer"
                style={{ color: "#64748b" }}
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#94a3b8" }}
              >
                Goal Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., New MacBook Pro"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "rgba(10, 14, 26, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "#f1f5f9",
                }}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor =
                    "rgba(99, 102, 241, 0.4)";
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor =
                    "rgba(255, 255, 255, 0.08)";
                }}
                required
              />
            </div>

            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#94a3b8" }}
              >
                Target Amount (₹)
              </label>
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="e.g., 200000"
                min="1"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "rgba(10, 14, 26, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "#f1f5f9",
                }}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor =
                    "rgba(99, 102, 241, 0.4)";
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor =
                    "rgba(255, 255, 255, 0.08)";
                }}
                required
              />
            </div>

            <div
              className="flex gap-3 pt-2"
              style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}
            >
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  color: "#94a3b8",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff",
                  boxShadow: "0 4px 15px rgba(99, 102, 241, 0.3)",
                }}
              >
                Create Goal
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
