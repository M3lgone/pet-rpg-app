"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { SideMenu } from "@/components/SideMenu";
import { HabitCard } from "@/components/HabitCard";

export default function HabitsPage() {
  const router = useRouter();
  const { pet, isLoading, hasPet, lastCompletion, completeHabit, getHabitStreak } = usePet();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !hasPet) {
      router.replace("/onboarding");
    }
  }, [isLoading, hasPet, router]);

  useEffect(() => {
    if (lastCompletion?.newLevel) {
      setShowLevelUp(true);
    }
  }, [lastCompletion]);

  const handleComplete = (habitId: string) => {
    setIsAnimating(true);
    completeHabit(habitId);
    if (navigator.vibrate) navigator.vibrate(50);
    setTimeout(() => setIsAnimating(false), 500);
  };

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <span className="text-5xl animate-bounce">🐾</span>
      </main>
    );
  }

  if (!pet) return null;

  const displayHabits = pet.habits;

  return (
    <>
      <TopHeader pet={pet} onMenuClick={() => setMenuOpen(true)} isAnimating={isAnimating} />
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} pet={pet} />

      <main className="pb-24 pt-2">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              Hábitos
            </h2>
            <span className="text-xs text-gray-400">{displayHabits.length} hábitos</span>
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-xl p-3 mb-4">
            <p className="text-sm text-violet-700">
              <span className="font-semibold">💡 Hábitos</span> son acciones que puedes hacer varias veces al día. ¡Toca para ganar XP!
            </p>
          </div>

          <div className="space-y-3">
            {displayHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                logs={pet.habitLogs}
                streak={getHabitStreak(habit.id)}
                onComplete={() => handleComplete(habit.id)}
              />
            ))}
          </div>

          {displayHabits.length === 0 && (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">🐾</span>
              <h3 className="font-semibold text-gray-700 mb-2">No hay hábitos</h3>
              <p className="text-gray-500 text-sm">Añade hábitos para tu mascota tocando el botón +</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />

      {lastCompletion && (
        <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          <div className="bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-2xl text-center animate-bounce-in">
            <div className="text-3xl font-bold text-violet-600">+{lastCompletion.xpGained} XP</div>
            {lastCompletion.streakIncreased && (
              <div className="text-sm text-orange-500 font-semibold mt-1">🔥 ¡Racha {lastCompletion.currentStreak}!</div>
            )}
          </div>
        </div>
      )}

      {showLevelUp && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6" onClick={() => setShowLevelUp(false)}>
          <div className="bg-white rounded-3xl p-8 text-center shadow-2xl animate-bounce-in max-w-sm w-full">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">¡Nivel {pet.level}!</h2>
            <p className="text-gray-500 mt-2">{pet.name} ha subido de nivel</p>
            <button onClick={() => setShowLevelUp(false)} className="mt-6 px-6 py-2 bg-violet-500 text-white rounded-xl font-semibold hover:bg-violet-600 transition-colors">¡Genial!</button>
          </div>
        </div>
      )}
    </>
  );
}
