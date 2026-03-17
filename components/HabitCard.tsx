"use client";

import { Habit, HabitLog, HabitStreak } from "@/lib/types";
import { XP_BY_DIFFICULTY, DIFFICULTY_LABELS } from "@/lib/constants";
import { canCompleteHabit, getHabitProgressText } from "@/lib/utils";

interface HabitCardProps {
  habit: Habit;
  logs: HabitLog[];
  streak: HabitStreak | null;
  onComplete: () => void;
}

export function HabitCard({ habit, logs, streak, onComplete }: HabitCardProps) {
  const canComplete = canCompleteHabit(habit.id, habit.frequency, logs);
  const progressText = getHabitProgressText(habit.id, habit.frequency, logs);
  const xp = XP_BY_DIFFICULTY[habit.difficulty];

  const difficultyColor = {
    easy: "bg-green-100 text-green-700 border-green-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    hard: "bg-red-100 text-red-700 border-red-200",
  }[habit.difficulty];

  return (
    <div
      className={`flex items-center gap-3 p-4 bg-white rounded-2xl border-2 transition-all ${
        canComplete
          ? "border-gray-100 hover:border-gray-200 hover:shadow-md"
          : "border-gray-50 opacity-60"
      }`}
    >
      {/* Emoji */}
      <div className="text-3xl">{habit.emoji}</div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-800 truncate">{habit.name}</h3>
          {streak && streak.currentStreak > 0 && (
            <span className="text-xs bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-full">
              🔥 {streak.currentStreak}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500">{progressText}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded border ${difficultyColor}`}>
            {DIFFICULTY_LABELS[habit.difficulty]}
          </span>
        </div>
      </div>

      {/* Botón completar */}
      <button
        onClick={onComplete}
        disabled={!canComplete}
        className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl font-semibold transition-all ${
          canComplete
            ? "bg-gradient-to-br from-violet-500 to-purple-600 text-white hover:scale-105 active:scale-95 shadow-lg shadow-violet-200"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        }`}
      >
        <span className="text-lg">+{xp}</span>
        <span className="text-xs opacity-80">XP</span>
      </button>
    </div>
  );
}