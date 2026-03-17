"use client";

interface StreakBadgeProps {
  streak: number;
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  if (streak < 1) return null;

  const isHot = streak >= 3;

  return (
    <div
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
        isHot
          ? "bg-gradient-to-r from-rose-500 to-orange-400 text-white animate-pulse"
          : "bg-gray-100 text-gray-700"
      }`}
    >
      <span>{isHot ? "🔥" : "✨"}</span>
      <span>{streak} días</span>
    </div>
  );
}
