"use client";

import { PetState } from "@/lib/types";
import { PetAvatar } from "./PetAvatar";
import { calculateXpProgress, calculateHealth } from "@/lib/utils";

interface TopHeaderProps {
  pet: PetState;
  onMenuClick: () => void;
  isAnimating?: boolean;
}

export function TopHeader({ pet, onMenuClick, isAnimating }: TopHeaderProps) {
  const xpProgress = calculateXpProgress(pet.xp);
  const xpPercentage = xpProgress;

  const { currentHealth, maxHealth, healthPercentage } = calculateHealth(
    pet.habitLogs,
    pet.habitStreaks
  );

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="relative">
            {pet.photo ? (
              <img src={pet.photo} alt={pet.name} className={`w-14 h-14 rounded-xl object-cover border-2 border-violet-200 transition-transform ${isAnimating ? "scale-110" : ""}`} />
            ) : (
              <div className={`w-14 h-14 transition-transform ${isAnimating ? "scale-110" : ""}`}>
                <PetAvatar type={pet.type} mood={pet.mood} level={pet.level} isAnimating={isAnimating} />
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-400 to-orange-400 text-[10px] font-bold text-white px-1.5 py-0.5 rounded-md shadow">
              {pet.level}
            </div>
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">❤️</span>
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-400 to-rose-500 rounded-full transition-all duration-500" style={{ width: `${healthPercentage}%` }} />
              </div>
              <span className="text-xs text-gray-500 w-12 text-right">{currentHealth}/{maxHealth}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">⭐</span>
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-500" style={{ width: `${xpPercentage}%` }} />
              </div>
              <span className="text-xs text-gray-500 w-12 text-right">{xpProgress}/100</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full">
              <span className="text-sm">🪙</span>
              <span className="text-xs font-semibold text-amber-700">{Math.floor(pet.xp / 10)}</span>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <h1 className="font-bold text-gray-800">{pet.name}</h1>
          <span className="text-xs text-gray-400">
            {pet.mood === "happy" ? "¡Feliz! 😊" : pet.mood === "tired" ? "Cansado 😴" : "Normal 😐"}
          </span>
        </div>
      </div>
    </header>
  );
}