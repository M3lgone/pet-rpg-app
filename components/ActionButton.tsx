"use client";

import { ActionType } from "@/lib/types";
import { ACTIONS } from "@/lib/constants";

interface ActionButtonProps {
  action: ActionType;
  onClick: () => void;
}

export function ActionButton({ action, onClick }: ActionButtonProps) {
  const config = ACTIONS[action];

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-1 p-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-gray-300 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm hover:shadow-md"
    >
      <span className="text-3xl">{config.emoji}</span>
      <span className="text-xs font-medium text-gray-600">{config.label}</span>
    </button>
  );
}
