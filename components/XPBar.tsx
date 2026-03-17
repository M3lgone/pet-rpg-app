"use client";

import { calculateXpProgress } from "@/lib/utils";
import { XP_PER_LEVEL } from "@/lib/constants";

interface XPBarProps {
  xp: number;
  level: number;
  lastXpGained?: number | null;
}

export function XPBar({ xp, level, lastXpGained }: XPBarProps) {
  const progress = calculateXpProgress(xp);
  const percentage = (progress / XP_PER_LEVEL) * 100;

  return (
    <div className="w-full max-w-xs relative">
      {/* Header */}
      <div className="flex justify-between mb-1.5">
        <span className="font-semibold text-gray-800">Nivel {level}</span>
        <span className="text-sm text-gray-500">
          {progress} / {XP_PER_LEVEL} XP
        </span>
      </div>

      {/* Barra */}
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-teal-400 to-green-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* XP ganado flotante */}
      {lastXpGained && (
        <div className="absolute -top-1 right-0 text-green-500 font-bold animate-bounce">
          +{lastXpGained} XP
        </div>
      )}
    </div>
  );
}
