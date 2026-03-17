"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { SideMenu } from "@/components/SideMenu";
import { HabitCard } from "@/components/HabitCard";

export default function DailiesPage() {
  const router = useRouter();
  const { pet, isLoading, hasPet, lastCompletion, completeHabit, getHabitStreak } = usePet();
  const [isAnimating, setIsAnimating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !hasPet) {
      router.replace("/onboarding");
    }
  }, [isLoading, hasPet, router]);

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

  const dailies = pet.habits.filter(h => h.frequency.type === "daily");

  return (
    <>
      <TopHeader pet={pet} onMenuClick={() => setMenuOpen(true)} isAnimating={isAnimating} />
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} pet={pet} />

      <main className="pb-24 pt-2">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <span className="text-xl">📅</span>
              Dailies
            </h2>
            <span className="text-xs text-gray-400">{dailies.length} tareas</span>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
            <p className="text-sm text-blue-700">
              <span className="font-semibold">📅 Dailies</span> son tareas que debes completar cada día. ¡No rompas la racha!
            </p>
          </div>

          <div className="space-y-3">
            {dailies.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                logs={pet.habitLogs}
                streak={getHabitStreak(habit.id)}
                onComplete={() => handleComplete(habit.id)}
              />
            ))}
          </div>

          {dailies.length === 0 && (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">📅</span>
              <h3 className="font-semibold text-gray-700 mb-2">No hay dailies</h3>
              <p className="text-gray-500 text-sm">Las tareas diarias aparecerán aquí</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />

      {lastCompletion && (
        <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          <div className="bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-2xl text-center animate-bounce-in">
            <div className="text-3xl font-bold text-blue-600">+{lastCompletion.xpGained} XP</div>
          </div>
        </div>
      )}
    </>
  );
}